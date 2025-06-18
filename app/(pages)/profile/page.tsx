'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

const ProfilePage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] flex flex-col items-center p-8 w-full">
      <div className="w-full max-w-3xl mx-auto">
        {/* Top header */}
        <div className="border-b border-[#23272b] p-4 flex items-center space-x-4 w-full max-w-3xl">
          <button onClick={() => router.back()} className="hover:bg-[#23272b] rounded-full p-2">
            <svg className="h-5 w-5 text-[#1da1f2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h2 className="text-xl font-bold">GHOST</h2>
            <p className="text-sm text-[#1da1f2]">200 posts</p>
          </div>
        </div>

        {/* Banner */}
        <div className="w-full h-48 bg-gradient-to-r from-[#1da1f2]/20 via-[#23272b] to-[#657786]/20 rounded-2xl shadow-lg max-w-3xl mt-4" />

        {/* Profile info */}
        <div className="relative px-4 w-full max-w-3xl">
          {/* Profile picture */}
          <div className="absolute -top-12 left-8 w-24 h-24 bg-[#23272b] rounded-full border-4 border-[#181c20] shadow-lg overflow-hidden">
            <img src='https://www.fcbarcelona.com/photo-resources/2024/10/13/c73a4770-0bf1-452f-9ebd-b0f8c33412a0/19-Lamine-M.jpg?width=1200&height=750' alt='Profile' className='w-full h-full object-cover' />
          </div>

          {/* Edit Profile */}
          <div className="flex justify-end pt-4">
            <button className="border border-[#1da1f2] text-sm px-4 py-1 rounded-full hover:bg-[#1da1f2]/10 transition font-semibold text-[#1da1f2]">
              Edit profile
            </button>
          </div>

          {/* Name and info */}
          <div className="mt-8 pl-32">
            <h1 className="text-2xl font-extrabold">GHOST</h1>
            <p className="text-[#1da1f2] font-mono">@jameskileo12</p>
            <p className="mt-1 text-[#b0b8bf]">Agent47</p>
            <div className="text-[#657786] text-sm mt-1">
              <p>📅 Joined June 2022</p>
            </div>
            <div className="flex space-x-4 mt-2 text-sm text-[#1da1f2]">
              <span><strong>318</strong> Following</span>
              <span><strong>24</strong> Followers</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 border-b border-[#23272b] px-4 mt-10 w-full max-w-3xl">
          {['Posts', 'Replies', 'Highlights', 'Media', 'Likes'].map(tab => (
            <button key={tab} className="text-[#e1e8ed] text-sm py-2 border-b-2 border-transparent hover:border-[#1da1f2] hover:text-[#1da1f2] transition-all font-semibold">
              {tab}
            </button>
          ))}
        </div>

        {/* Post Feed */}
        <div className="p-4 w-full max-w-3xl">
          <div className="border border-[#23272b] rounded-2xl p-6 bg-[#23272b] shadow-lg">
            <p className="text-[#1da1f2] text-xs font-mono">You reposted</p>
            <div className="mt-2">
              <p className="font-bold text-[#e1e8ed]">@iamdamiano22 <span className="text-[#657786] font-normal">· Mar 5</span></p>
              <p className="mt-1 text-[#b0b8bf]">Odds 64+ On BETWINNER</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
