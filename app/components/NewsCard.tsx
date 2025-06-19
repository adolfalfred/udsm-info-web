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
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg border border-gray-700 hover:border-blue-500 transition-all duration-300 p-6 max-w-2xl mx-auto mb-8 group"
      onClick={onClick}
      onMouseEnter={onHover}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <img
          src={post.user?.image || '/udsm-logo.png'}
          alt="avatar"
          className="w-12 h-12 rounded-full border border-gray-600 object-cover"
        />
        <div>
          <div className="font-bold text-white text-lg">{post.title}</div>
          <div className="text-xs text-gray-400">@{post.user?.name || 'Unknown'} • {formattedTime}</div>
        </div>
      </div>
      {/* Content */}
      <div className="mb-4 text-gray-200 text-base leading-relaxed">{post.content}</div>
      {/* Image */}
      {imageUrl && (
        <div className="overflow-hidden rounded-xl mb-2">
          <img
            src={imageUrl}
            alt="post media"
            className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      {/* Footer (optional) */}
      {/* <div className="flex gap-4 mt-2"> */}
      {/*   Action buttons here */}
      {/* </div> */}
    </div>
  );
};

export default NewsCard;
