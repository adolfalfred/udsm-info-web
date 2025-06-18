"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Post } from "@/app/(pages)/types";
import Link from "next/link";

const PostDetailPage: React.FC = () => {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/post/${id}`);
        if (!response.ok) throw new Error("Failed to fetch post");
        const data = await response.json();
        setPost(data);
      } catch (err: any) {
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchPost();
  }, [id]);

  if (loading) return <div className="text-center text-gray-400">Loading post...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;
  if (!post) return <div className="text-center text-gray-400">Post not found.</div>;

  const date = new Date(post.createdAt);
  const formattedTime = date.toLocaleString();
  const imageUrl = post.media && Object.values(post.media).length > 0
    ? Object.values(post.media)[0].url
    : null;

  return (
    <div className="max-w-2xl mx-auto bg-gray-900 rounded-2xl shadow-lg p-8 mt-8 text-white">
      <Link href="/news" className="text-blue-400 hover:underline mb-4 inline-block">&larr; Back to News</Link>
      <div className="flex items-center gap-3 mb-4">
        <img
          src={post.user?.image || "/udsm-logo.png"}
          alt="avatar"
          className="h-12 w-12 rounded-full object-cover border border-gray-700"
        />
        <div className="flex flex-col">
          <span className="font-bold text-2xl">{post.title}</span>
          <span className="text-sm text-gray-400">@{post.user?.name || "Unknown"} • {formattedTime}</span>
        </div>
      </div>
      {imageUrl && (
        <img
          src={imageUrl}
          alt="post media"
          className="w-full max-h-96 object-cover rounded-lg border border-gray-700 mb-4"
        />
      )}
      <div className="text-lg text-gray-200 whitespace-pre-line mt-4">{post.content}</div>
    </div>
  );
};

export default PostDetailPage; 