'use client'
import React from 'react';
import NewsCard from '@/app/components/NewsCard';
import { IPosts, Post } from '@/app/(pages)/types';
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from '@tanstack/react-query';

const fetchPosts = async (): Promise<IPosts> => {
  const response = await fetch('/api/post');
  if (!response.ok) throw new Error('Failed to fetch posts');
  return response.json();
};

const NewsPage: React.FC = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    onSuccess: (data) => {
      // Cache each post by its ID for instant detail view
      data.data.forEach((post) => {
        queryClient.setQueryData(['post', post.id], post);
      });
    },
  });

  const posts = data?.data || [];

  // Prefetch post detail on hover
  const handlePrefetch = (id: string) => {
    queryClient.prefetchQuery({
      queryKey: ['post', id],
      queryFn: async () => {
        const response = await fetch(`/api/post/${id}`);
        if (!response.ok) throw new Error('Failed to fetch post');
        return response.json();
      },
      staleTime: 1000 * 60 * 5,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] flex flex-col items-center p-8 w-full">
      <div className="w-full max-w-3xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10 w-full max-w-3xl">
          <div className="flex items-center space-x-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoJ0r334crK4UeI-2GegYUsXuAeQvp2MaygQ&s"
              alt="Avatar"
              className="w-10 h-10 rounded-full border-2 border-[#1da1f2] shadow-lg object-cover"
            />
            <h1 className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-[#1da1f2] to-[#657786] bg-clip-text text-transparent drop-shadow-lg">NEWS</h1>
          </div>
          <svg className="h-8 w-8 text-[#1da1f2] drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h12M6 12h12M6 18h12" />
          </svg>
        </header>

        {/* News List */}
        <div className="flex-1 w-full max-w-3xl px-2 py-2 overflow-auto space-y-6">
          {isLoading ? (
            <div className="text-center text-gray-400">Loading news...</div>
          ) : error ? (
            <div className="text-center text-red-500">{(error as Error).message}</div>
          ) : posts.length === 0 ? (
            <div className="text-center text-gray-400">No news found.</div>
          ) : (
            posts.map((post: Post) => (
              <NewsCard
                key={post.id}
                post={post}
                onClick={() => router.push(`/news/${post.id}`)}
                onHover={() => handlePrefetch(post.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
