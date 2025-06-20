import React from 'react';
import { Post } from '@/app/(pages)/types';

interface NewsCardProps {
  post: Post;
  onClick?: () => void;
  onHover?: () => void;
}

const NewsCard: React.FC<NewsCardProps> = ({ post, onClick, onHover }) => {
  // Format date as relative time or readable string
  const date = new Date(post.createdAt);
  const formattedTime = date.toLocaleString();

  // Get first image from media if available
  const imageUrl = post.media && Object.values(post.media).length > 0
    ? Object.values(post.media)[0].url
    : null;

  return (
    <div
      className="bg-[#23272b] p-6 rounded-2xl shadow-lg border border-[#23272b] hover:border-[#1da1f2] transition-all flex flex-col gap-4"
      onClick={onClick}
      onMouseEnter={onHover}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-[#181c20] border-2 border-[#1da1f2] shadow">
          <img src={post.user?.image || '/udsm-logo.png'} className="w-full h-full object-cover" alt="avatar" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-lg text-[#e1e8ed]">{post.title}</p>
              <p className="text-sm text-[#1da1f2] font-mono">@{post.user?.name || 'Unknown'}</p>
            </div>
            <div className="text-[#657786] flex items-center gap-2">
              <span className="text-sm">{formattedTime}</span>
              <button className="text-lg leading-none hover:text-[#1da1f2] transition">⋯</button>
            </div>
          </div>
          <p className="mt-2 text-base text-[#b0b8bf]">{post.content}</p>
          {imageUrl && (
            <div className="overflow-hidden rounded-xl mt-4">
              <img
                src={imageUrl}
                alt="post media"
                className="w-full aspect-video object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
