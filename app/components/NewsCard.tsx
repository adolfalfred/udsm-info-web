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
      className="bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col gap-2 hover:shadow-2xl transition cursor-pointer"
      onClick={onClick}
      onMouseEnter={onHover}
    >
      <div className="flex items-center gap-3 mb-2">
        <img
          src={post.user?.image || '/udsm-logo.png'}
          alt="avatar"
          className="h-10 w-10 rounded-full object-cover border border-gray-700"
        />
        <div className="flex flex-col">
          <span className="font-bold text-white text-lg">{post.title}</span>
          <span className="text-sm text-gray-400">@{post.user?.name || 'Unknown'} • {formattedTime}</span>
        </div>
      </div>
      {imageUrl && (
        <img
          src={imageUrl}
          alt="post media"
          className="w-full max-h-64 object-cover rounded-lg border border-gray-700 mb-2"
        />
      )}
      <p className="text-gray-300 text-base mt-2">{post.content}</p>
    </div>
  );
};

export default NewsCard;
