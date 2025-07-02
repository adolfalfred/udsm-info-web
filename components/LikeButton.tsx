"use client";

import { Heart } from 'lucide-react';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useQueryClient } from '@tanstack/react-query';
import { IPosts, Post } from '../app/(pages)/types';

interface LikeButtonProps {
  postId: string;
  initialLikeCount: number;
  initiallyLiked: boolean;
}

const LikeButton = ({ postId, initialLikeCount, initiallyLiked }: LikeButtonProps) => {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const queryClient = useQueryClient();
  const [liked, setLiked] = useState(initiallyLiked);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    if (loading || !userId || liked) return;
    setLoading(true);
    setLiked(true);
    setLikeCount((prev) => prev + 1);
    try {
      await fetch(`/api/post/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, userId }),
      });
      // Fetch the updated post and update it in the cache
      const res = await fetch(`/api/post/${postId}`);
      if (res.ok) {
        const updatedPost = await res.json();
        setLikeCount(updatedPost.likes);
        setLiked(true); // Ensure liked is true
        queryClient.setQueryData(['posts'], (old: IPosts) => {
          if (!old || !old.data) return old;
          return {
            ...old,
            data: old.data.map((p: Post) => p.id === postId ? { ...p, ...updatedPost } : p)
          };
        });
        // Update the detail post cache as well
        queryClient.setQueryData(['post', postId], updatedPost);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={e => { e.preventDefault(); e.stopPropagation(); handleLike(); }}
      className={`flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors duration-200 ${loading ? 'opacity-50 pointer-events-none' : ''}`}
      disabled={loading || !userId}
      title={!userId ? 'You must be logged in to like' : ''}
    >
      <Heart className={`w-5 h-5 ${liked ? 'text-red-500 fill-current' : ''}`} />
      <span className="text-sm font-medium">{likeCount}</span>
    </button>
  );
};

export default LikeButton; 