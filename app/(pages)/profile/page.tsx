"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const ProfilePage = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Initial profile data with bio
  const [profileData, setProfileData] = useState({
    name: "Mehrab",
    email: "MehrabbOzorgi.business@gmail.com",
    bio: "Tech enthusiast | Aspiring developer | Lover of coffee",
    address: "33062 Zboncak Isle",
    contactNumber: "58077.79",
    password: "sbfdbnd65sfdb s",
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle save (for now, just closes modal; can be extended for API calls)
  const handleSave = () => {
    setIsModalOpen(false);
    // Add API call or state update logic here if needed
  };

  // Handle cancel
  const handleCancel = () => {
    setIsModalOpen(false);
  };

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
          </div>
        </div>

        {/* Banner */}
        <div className="w-full h-48 bg-gradient-to-r from-[#1da1f2]/20 via-[#23272b] to-[#657786]/20 rounded-2xl shadow-lg max-w-3xl mt-4" />

        {/* Profile info */}
        <div className="relative px-4 w-full max-w-3xl">
          {/* Profile picture */}
          <div className="absolute -top-12 left-8 w-24 h-24 bg-[#23272b] rounded-full border-4 border-[#181c20] shadow-lg overflow-hidden">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXrYTNy1FaaFHrtjzm2S7NwP8gsGlxTle5EEgKsXlirUPIoyVBgcyDF_9mhfK8zcA1D7k&usqp=CAU"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Edit Profile */}
          <div className="flex justify-end pt-4">
            <button
              onClick={() => setIsModalOpen(true)}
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
                  value={profileData.name}
                  readOnly
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm text-[#657786]">Email</label>
              <div className="flex items-center">
                <input
                  type="email"
                  value={profileData.email}
                  readOnly
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
                />
                <span className="ml-2 text-green-500">✓</span>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm text-[#657786]">Bio</label>
              <textarea
                name="bio"
                value={profileData.bio}
                readOnly
                className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed] resize-none h-16"
              />
            </div>
            <div className="mt-4">
              <label className="block text-sm text-[#657786]">Contact Number</label>
              <input
                type="text"
                value={profileData.contactNumber}
                readOnly
                className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#23272b] p-6 rounded-2xl shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold text-[#e1e8ed] mb-4">Edit Profile</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#657786]">Name</label>
                <input
                  type="text"
                  name="name"
                  value={profileData.name}
                  onChange={handleChange}
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
                />
              </div>
              <div>
                <label className="block text-sm text-[#657786]">Email</label>
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleChange}
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
                />
              </div>
              <div>
                <label className="block text-sm text-[#657786]">Bio</label>
                <textarea
                  name="bio"
                  value={profileData.bio}
                  onChange={handleChange}
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed] resize-none h-16"
                />
              </div>
              <div>
                <label className="block text-sm text-[#657786]">Contact Number</label>
                <input
                  type="text"
                  name="contactNumber"
                  value={profileData.contactNumber}
                  onChange={handleChange}
                  className="w-full p-2 mt-1 bg-[#181c20] border border-[#23272b] rounded-lg text-[#e1e8ed]"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-4">
              <button
                onClick={handleCancel}
                className="bg-[#ff4500] text-white px-4 py-2 rounded-lg hover:bg-[#e03a00] transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="bg-[#ff4500] text-white px-4 py-2 rounded-lg hover:bg-[#e03a00] transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;