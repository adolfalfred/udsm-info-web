'use client'
import React, { useEffect, useState } from 'react';
import NewsCard from '@/app/components/NewsCard';
import { IPosts, Post } from '@/app/(pages)/types';
import { useRouter } from "next/navigation";

const NewsPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/post');
        if (!response.ok) throw new Error('Failed to fetch posts');
        const data: IPosts = await response.json();
        setPosts(data.data);
      } catch (err: any) {
        setError(err.message || 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <div className="text-center text-gray-400">Loading news...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;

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
          />
        ))
      )}
    </div>
  );
};

export default NewsPage;
