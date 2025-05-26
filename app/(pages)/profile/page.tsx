'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

const ProfilePage = () => {
  const router = useRouter();

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Top header */}
      <div className="border-b border-gray-700 p-4 flex items-center space-x-4">
        <button onClick={() => router.back()} className="hover:bg-gray-800 rounded-full p-2">
          <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-bold">GHOST</h2>
          <p className="text-sm text-gray-400">200 posts</p>
        </div>
      </div>

      {/* Banner */}
      <div className="w-full h-48 bg-gray-800" />

      {/* Profile info */}
      <div className="relative px-4">
        {/* Profile picture */}
        <div className="absolute -top-12 left-4 w-24 h-24 bg-gray-700 rounded-full border-4 border-black" />

        {/* Edit Profile */}
        <div className="flex justify-end pt-4">
          <button className="border border-gray-600 text-sm px-4 py-1 rounded-full hover:bg-gray-800 transition">
            Edit profile
          </button>
        </div>

        {/* Name and info */}
        <div className="mt-4">
          <h1 className="text-xl font-bold">GHOST</h1>
          <p className="text-gray-400">@jameskileo12</p>
          <p className="mt-1">Agent47</p>
          <div className="text-gray-500 text-sm mt-1">
            <p>📅 Joined June 2022</p>
          </div>
          <div className="flex space-x-4 mt-2 text-sm text-gray-300">
            <span><strong>318</strong> Following</span>
            <span><strong>24</strong> Followers</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-700 px-4 mt-6">
        {['Posts', 'Replies', 'Highlights', 'Articles', 'Media', 'Likes'].map(tab => (
          <button key={tab} className="text-white text-sm py-2 border-b-2 border-blue-500">
            {tab}
          </button>
        ))}
      </div>

      {/* Post Feed */}
      <div className="p-4">
        <div className="border border-gray-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm">You reposted</p>
          <div className="mt-1">
            <p className="font-bold">@iamdamiano22 <span className="text-gray-400">· Mar 5</span></p>
            <p className="mt-1">Odds 64+ On BETWINNER</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
