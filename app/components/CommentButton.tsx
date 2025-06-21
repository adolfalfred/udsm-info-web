"use client";

import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

const CommentButton = () => {
  const [commentCount, setCommentCount] = useState(Math.floor(Math.random() * 20)); // Random initial count

  return (
    <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200">
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-medium">{commentCount}</span>
    </button>
  );
};

export default CommentButton; 