"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Post } from "@/app/(pages)/types";
import Link from "next/link";
import { useQuery, useQueryClient } from '@tanstack/react-query';
import ActionsBar from '@/app/components/ActionsBar';
import Image from 'next/image';

const PostDetailPage: React.FC = () => {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const queryClient = useQueryClient();

  const { data: post, isLoading, error, refetch } = useQuery({
    queryKey: ['post', id],
    queryFn: async () => {
      const response = await fetch(`/api/post/${id}`);
      if (!response.ok) throw new Error('Failed to fetch post');
      return response.json();
    },
    enabled: !!id,
    staleTime: 0, // Always refetch on mount
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });

  // Robust avatar logic
  const getAvatarSrc = () => {
    const img = post.user?.image;
    if (img && typeof img === 'string' && img.trim() && img.trim() !== 'null' && img.trim() !== 'undefined') {
      return img;
    }
    return '/udsm-logo.png';
  };

  if (isLoading) return <div className="text-center text-gray-400">Loading post...</div>;
  if (error) return <div className="text-center text-red-500">{(error as Error).message}</div>;
  if (!post) return <div className="text-center text-gray-400">Post not found.</div>;

  const date = new Date(post.createdAt);
  const formattedTime = date.toLocaleString();
  const media = post.media && Object.values(post.media).length > 0 ? Object.values(post.media)[0] : null;
  const isVideo = media && ((media.url && /\.(mp4|webm|ogg)$/i.test(media.url)) || media.duration !== null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] flex flex-col items-center py-10 px-2">
      <div className="w-full max-w-2xl mx-auto">
        <Link href="/news" className="inline-flex items-center gap-2 text-[#1da1f2] hover:bg-[#1a2233] hover:text-white transition px-4 py-2 rounded-full font-semibold mb-6 shadow border border-[#1da1f2]">
          <span className="text-xl">←</span> Back to News
        </Link>
        <div className="bg-[#23272b] rounded-3xl shadow-2xl border border-[#23272b] p-8 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-[#181c20] border-2 border-[#1da1f2] shadow">
              <Image
                src={getAvatarSrc()}
                alt="avatar"
                width={64}
                height={64}
                className="w-full h-full object-cover object-center"
                onError={e => { e.currentTarget.src = '/udsm-logo.png'; }}
              />
            </div>
            <div className="flex-1">
              <h1 className="font-bold text-2xl text-[#e1e8ed] mb-1">{post.title}</h1>
              <div className="text-[#1da1f2] font-mono text-sm">@{post.user?.name || 'Unknown'}</div>
              <div className="text-xs text-[#b0b8c1]">{formattedTime}</div>
            </div>
          </div>
          {media && media.url && (
            <div className="overflow-hidden rounded-2xl aspect-video bg-black border border-[#1da1f2]">
              {isVideo ? (
                <video
                  src={media.url}
                  controls
                  className="w-full h-full object-cover object-center rounded-2xl"
                  poster={media.blur || undefined}
                />
              ) : (
                <Image
                  src={media.url}
                  className="w-full h-full object-cover object-center"
                  alt={post.title}
                  height={media?.height || 1920}
                  width={media?.width || 720}
                  placeholder={media?.blur ? "blur" : "empty"}
                  blurDataURL={media?.blur ? media.blur : undefined}
                />
              )}
            </div>
          )}
          <div className="text-lg text-[#e1e8ed] whitespace-pre-line leading-relaxed">
            {post.content}
          </div>
          <ActionsBar post={post} />
        </div>
      </div>
    </div>
  );
};

export default PostDetailPage; 