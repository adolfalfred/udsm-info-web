"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const ProfilePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profile, setProfile] = useState({
    Name: "James Kileo",
    Username: "Ghost",
    email: "james.kileo@example.com",
    phone: "+255 712 345 678",
    bio: "Software developer and student at UDSM. Passionate about tech and education.",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXrYTNy1FaaFHrtjzm2S7NwP8gsGlxTle5EEgKsXlirUPIoyVBgcyDF_9mhfK8zcA1D7k&usqp=CAU",
    course: "Computer Science"
  });
  const [editProfile, setEditProfile] = useState(profile);

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setEditProfile({ ...editProfile, [e.target.name]: e.target.value });
  };

  const handleEditSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProfile(editProfile);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#23272b] via-[#181c20] to-[#101214] flex flex-col items-center py-10 px-2">
      <div className="w-full max-w-2xl bg-[#23272b] rounded-2xl shadow-xl p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b pb-6 mb-6">
          <div className="flex items-center gap-6">
            <img src={profile.avatar} alt="Profile" className="w-28 h-28 rounded-full border-4 border-blue-500 object-cover shadow" />
            <div>
              <h2 className="text-2xl font-bold text-white-900">{profile.Name}</h2>
              <h3 className="text-lg text-white-600">{profile.Username}</h3>
              {/* <p className="text-gray-500">Student</p> */}
              <p className="text-white-700 mt-2 whitespace-pre-line">{profile.bio}</p>
            </div>
          </div>
          <button
            className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold shadow hover:bg-blue-700 transition"
            onClick={() => setIsModalOpen(true)}
          >
            Edit
          </button>
        </div>
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <span className="text-white-400 font-semibold w-32">Email</span>
            <span className="text-white-900 break-all">{profile.email}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <span className="text-white-400 font-semibold w-32">course</span>
            <span className="text-white-900">{profile.course}</span>
          </div>
             <div className="flex flex-col md:flex-row md:items-center gap-3">
            <span className="text-white-400 font-semibold w-32">Phone</span>
            <span className="text-white-900">{profile.phone}</span>
          </div>
        </div>
      </div>
      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#23272b] bg-opacity-40 flex items-center justify-center z-50">
          <form onSubmit={handleEditSave} className="bg-gray rounded-2xl shadow-xl p-8 w-full max-w-md relative">
            <button type="button" onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-red-500">×</button>
            <h3 className="text-xl font-bold mb-6 text-white-900">Edit Profile</h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-white-600 mb-1">Name</label>
                <input name="firstName" value={editProfile.Name} onChange={handleEditChange} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-white-600 mb-1">Username</label>
                <input name="lastName" value={editProfile.Username} onChange={handleEditChange} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-white-600 mb-1">Email</label>
                <input name="email" value={editProfile.email} onChange={handleEditChange} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-white-600 mb-1">Phone</label>
                <input name="phone" value={editProfile.phone} onChange={handleEditChange} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-white-600 mb-1">Bio</label>
                <textarea name="bio" value={editProfile.bio} onChange={handleEditChange} className="w-full border rounded-lg px-3 py-2" rows={3} />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;