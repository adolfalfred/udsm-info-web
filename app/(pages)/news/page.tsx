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

  if (isLoading) return <div className="text-center text-gray-400">Loading news...</div>;
  if (error) return <div className="text-center text-red-500">{(error as Error).message}</div>;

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
    <div className="space-y-6">
      {posts.length === 0 ? (
        <div className="text-center text-gray-400">No news found.</div>
      ) : (
        posts.map((post) => (
          <NewsCard
            key={post.id}
            post={post}
            onClick={() => router.push(`/news/${post.id}`)}
            onHover={() => handlePrefetch(post.id)}
          />
        ))
      )}
    </div>
  );
};

export default NewsPage;
