"use client";

import { MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useQueryClient } from '@tanstack/react-query';
import CommentsDrawer from './CommentsDrawer';
import { IPosts, Post } from '../app/(pages)/types';

interface CommentButtonProps {
  postId: string;
  commentCount: number;
}

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    image: string;
  }
}
const CommentButton = ({ postId, commentCount }: CommentButtonProps) => {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const fetchComments = async () => {
    setFetching(true);
    try {
      const res = await fetch(`/api/post/comment?post=${postId}`);
      const data = await res.json();
      setComments(data.data || []);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (open) {
      fetchComments();
    }
  }, [open, postId, fetchComments]);

  const handleAddComment = async () => {
    if (!newComment.trim() || !userId) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/post/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, userId, content: newComment }),
      });
      if (res.ok) {
        setNewComment('');
        await fetchComments();
        // Fetch the updated post and update it in the cache
        const postRes = await fetch(`/api/post/${postId}`);
        if (postRes.ok) {
          const updatedPost = await postRes.json();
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
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200"
        onClick={e => { e.stopPropagation(); setOpen(true); }}
        disabled={!userId}
        title={!userId ? 'You must be logged in to comment' : ''}
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-sm font-medium">{commentCount}</span>
      </button>
      <CommentsDrawer
        isOpen={open}
        onOpenChange={openVal => {
          setOpen(openVal);
          if (!openVal) {
            window.__drawerJustClosed = true;
          }
        }}
        comments={comments}
        fetching={fetching}
        newComment={newComment}
        setNewComment={setNewComment}
        loading={loading}
        handleAddComment={handleAddComment}
        userId={userId || ""}
      />
    </>
  );
};

export default CommentButton; 