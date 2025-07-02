'use client'
import React, { useRef, useEffect, useMemo } from 'react';
import NewsCard from '@/components/NewsCard';
import { IPosts, Post } from '@/app/(pages)/types';
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { usePostContext } from '@/context/PostContext';
import { ArrowUp } from 'lucide-react';
import { useSession } from 'next-auth/react';

const fetchPosts = async (): Promise<IPosts> => {
  const response = await fetch('/api/post?type=news');
  if (!response.ok) throw new Error('Failed to fetch posts');
  return response.json();
};

const NewsPage: React.FC = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { newPostCount, resetNewPostCount } = usePostContext();
  const pageTopRef = useRef<HTMLDivElement>(null);
  const newestPostRef = useRef<HTMLDivElement>(null);
  const [shouldScrollToNewPost, setShouldScrollToNewPost] = React.useState(false);
  const { data: session, status } = useSession();

  const { data, isLoading, error } = useQuery<IPosts, Error>({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  // Move all hook-dependent logic here, before any early returns
  const posts = useMemo(() => data?.data || [], [data]);
  const sortedPosts = [...posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  useEffect(() => {
    if (data && data.data) {
      data.data.forEach((post: Post) => {
        queryClient.setQueryData(['post', post.id], post);
      });
    }
  }, [data, queryClient]);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.replace('/login');
    }
  }, [session, status, router]);

  useEffect(() => {
    if (shouldScrollToNewPost && posts.length > 0) {
      newestPostRef.current?.scrollIntoView({ behavior: 'smooth' });
      setShouldScrollToNewPost(false);
    }
  }, [posts, shouldScrollToNewPost]);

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

  const handleShowNewPosts = async () => {
    await queryClient.invalidateQueries({ queryKey: ['posts'] });
    resetNewPostCount();
    setShouldScrollToNewPost(true);
  };

  // NOW it's safe to do early returns after all hooks are called
  if (status === 'loading' || !session) {
    return null; // or a loader if you prefer
  }

  return (
    <div ref={pageTopRef} className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] flex flex-col items-center p-8 w-full relative">
      {newPostCount > 0 && (
        <button
          onClick={handleShowNewPosts}
          className="fixed top-24 z-50 bg-blue-500 text-white font-bold py-2 px-4 rounded-full shadow-lg flex items-center space-x-2 animate-bounce"
        >
          <ArrowUp className="w-5 h-5" />
          <span>{newPostCount} new post{newPostCount > 1 ? 's' : ''}</span>
        </button>
      )}
      <div className="w-full max-w-3xl mx-auto">
        {/* News List */}
        <div className="flex-1 w-full max-w-3xl px-2 py-2 overflow-auto space-y-6">
          {isLoading ? (
            <>
              <NewsCard isLoading={true} />
              <NewsCard isLoading={true} />
              <NewsCard isLoading={true} />
            </>
          ) : error ? (
            <div className="text-center text-red-500">{(error as Error).message}</div>
          ) : posts.length === 0 ? (
            <div className="text-center text-gray-400">No news found.</div>
          ) : (
            (sortedPosts as Post[]).map((post: Post, idx: number) => (
              <NewsCard
                key={post.id}
                post={post}
                onClick={() => router.push(`/news/${post.id}`)}
                onHover={() => handlePrefetch(post.id)}
                ref={idx === 0 ? newestPostRef : undefined}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;