"use client";

import { Heart } from 'lucide-react';
import { useState } from 'react';

const LikeButton = () => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 50)); // Random initial count

  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setLiked(!liked);
  };

  return (
    <button
      onClick={handleLike}
      className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors duration-200"
    >
      <Heart className={`w-5 h-5 ${liked ? 'text-red-500 fill-current' : ''}`} />
      <span className="text-sm font-medium">{likeCount}</span>
    </button>
  );
};

export default LikeButton; 