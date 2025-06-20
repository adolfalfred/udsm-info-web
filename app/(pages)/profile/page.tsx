"use client";

import React from "react";
import { useRouter } from "next/navigation";

const ProfilePage = () => {
  const router = useRouter();
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);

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
            <h2 className="text-xl font-bold">Profile</h2>
            <p className="text-sm text-[#1da1f2]">Profile Settings</p>
          </div>
        </div>

        {/* Banner */}
        <div className="w-full h-48 bg-gradient-to-r from-[#1da1f2]/20 via-[#23272b] to-[#657786]/20 rounded-2xl shadow-lg max-w-3xl mt-4" />

        {/* Profile info */}
        <div className="relative px-4 w-full max-w-3xl">
          {/* Profile picture */}
          <div className="absolute -top-12 left-8 w-24 h-24 bg-[#23272b] rounded-full border-4 border-[#181c20] shadow-lg overflow-hidden">
            <img
              src="https://via.placeholder.com/96" // Replace with actual profile image URL from the picture if available
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Edit Profile */}
          <div className="flex justify-end pt-4">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="border border-[#1da1f2] text-sm px-4 py-1 rounded-full hover:bg-[#1da1f2]/10 transition font-semibold text-[#1da1f2]"
            >
              Edit profile
            </button>
          </div>

          {/* Name and info */}
          <div className="mt-8 pl-32">
            <div className="flex space-x-4">
              <div>
                <label className="block text-sm text-[#657786]">Name</label>
                <input
                  type="text"
                  defaultValue="Mehrab"
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
                />
              </div>
            
            </div>
            <div className="mt-4">
              <label className="block text-sm text-[#657786]">Email</label>
              <div className="flex items-center">
                <input
                  type="email"
                  defaultValue="MehrabbOzorgi.business@gmail.com"
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
                />
                <span className="ml-2 text-green-500">✓</span>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm text-[#657786]">Address</label>
              <input
                type="text"
                defaultValue="33062 Zboncak Isle"
                className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
              />
            </div>
            <div className="mt-4">
              <label className="block text-sm text-[#657786]">Contact Number</label>
              <input
                type="text"
                defaultValue="58077.79"
                className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
              />
            </div>
            <div className="mt-4">
              <label className="block text-sm text-[#657786]">Password</label>
              <div className="flex items-center">
                <input
                  type="password"
                  defaultValue="sbfdbnd65sfdb s"
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
                />
                <span className="ml-2 text-green-500">✓</span>
              </div>
            </div>
          
          </div>
        </div>

        {/* Edit Profile Modal */}
        {isEditModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center">
            <div className="bg-black w-full max-w-md rounded-2xl p-8 shadow-2xl border border-gray-300 relative">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="absolute top-4 right-4 text-2xl font-bold"
                aria-label="Close Modal"
              >
                ×
              </button>
              <h2 className="text-xl font-bold mb-6">Edit Profile</h2>
              <form className="space-y-6">
                <div>
                  <label className="block mb-1">Name</label>
                  <input
                    type="text"
                    defaultValue="Mehrab"
                    className="w-full rounded-lg py-3 px-4 border"
                  />
                </div>
                <div>
                  <label className="block mb-1">Email</label>
                  <input
                    type="email"
                    defaultValue="MehrabbOzorgi.business@gmail.com"
                    className="w-full rounded-lg py-3 px-4 border"
                  />
                </div>
                <div>
                  <label className="block mb-1">Phone</label>
                  <input
                    type="tel"
                    defaultValue="58077.79"
                    className="w-full rounded-lg py-3 px-4 border"
                  />
                </div>
                <div className="flex justify-end gap-2 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;