"use client";

import { MessageCircle, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useQueryClient } from '@tanstack/react-query';

interface CommentButtonProps {
  postId: string;
  commentCount: number;
}

const CommentButton = ({ postId, commentCount }: CommentButtonProps) => {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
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
  }, [open, postId]);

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
          queryClient.setQueryData(['posts'], (old: any) => {
            if (!old || !old.data) return old;
            return {
              ...old,
              data: old.data.map((p: any) => p.id === postId ? { ...p, ...updatedPost } : p)
            };
          });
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
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-[#23272b] rounded-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto p-6 relative">
            <button className="absolute top-4 right-4 text-gray-400 hover:text-white" onClick={e => { e.stopPropagation(); setOpen(false); }} type="button"><X /></button>
            <h2 className="text-xl font-bold mb-4 text-white">Comments</h2>
            {fetching ? <div className="text-gray-400">Loading...</div> : (
              <div className="space-y-4 mb-4">
                {comments.length === 0 ? <div className="text-gray-400">No comments yet.</div> : comments.map((c, i) => (
                  <div key={i} className="bg-gray-800 rounded-lg p-3 text-white">
                    <div className="font-semibold">{c.user?.name || 'User'}</div>
                    <div className="text-sm text-gray-300">{c.content}</div>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-2 mt-4">
              <input
                className="flex-1 rounded-lg p-2 bg-gray-900 text-white border border-gray-700"
                placeholder="Add a comment..."
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                disabled={loading || !userId}
              />
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-500"
                onClick={handleAddComment}
                disabled={loading || !newComment.trim() || !userId}
              >
                {loading ? '...' : 'Post'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CommentButton; 