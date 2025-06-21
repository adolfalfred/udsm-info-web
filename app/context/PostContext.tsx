"use client";

import React, { createContext, useState, useContext, ReactNode } from 'react';

interface PostContextType {
  newPostCount: number;
  incrementNewPostCount: () => void;
  resetNewPostCount: () => void;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const usePostContext = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePostContext must be used within a PostProvider');
  }
  return context;
};

export const PostProvider = ({ children }: { children: ReactNode }) => {
  const [newPostCount, setNewPostCount] = useState(0);

  const incrementNewPostCount = () => {
    setNewPostCount(prevCount => prevCount + 1);
  };

  const resetNewPostCount = () => {
    setNewPostCount(0);
  };

  return (
    <PostContext.Provider value={{ newPostCount, incrementNewPostCount, resetNewPostCount }}>
      {children}
    </PostContext.Provider>
  );
}; 