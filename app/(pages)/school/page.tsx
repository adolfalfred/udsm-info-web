"use client";

import React, { useState } from 'react';

const SchoolPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] flex flex-col items-center p-8 w-full">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10 w-full max-w-4xl">
          <div className="flex items-center space-x-4">
            <img
              src="https://www.greatschools.org/gk/wp-content/uploads/2014/03/The-school-visit-what-to-look-for-what-to-ask-1-750x325.jpg"
              alt="Avatar"
              className="w-10 h-10 rounded-full border-2 border-[#1da1f2] shadow-lg"
            />
            <h1 className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-[#1da1f2] to-[#657786] bg-clip-text text-transparent drop-shadow-lg">SCHOOL DASHBOARD</h1>
          </div>
          <svg
            className="h-8 w-8 text-[#1da1f2] drop-shadow-lg"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
          >
            {/* <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
            /> */}
          </svg>
        </header>

        {/* Categories Section */}
        <div className="mb-10 w-full max-w-4xl">
          <h2 className="text-lg font-semibold mb-4 text-[#1da1f2] tracking-wide">CATEGORIES</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Timetable', 'Books', 'Exams', 'Docs'].map((item) => (
              <div
                key={item}
                className="bg-[#23272b] p-6 rounded-2xl flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer border border-[#23272b] hover:border-[#1da1f2]"
              >
                <svg
                  className="h-12 w-12 mb-2 text-[#1da1f2]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                >
                  {item === 'Timetable' && (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 6h12M6 12h12M6 18h12"
                    />
                  )}
                  {item === 'Books' && (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  )}
                  {item === 'Exams' && (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  )}
                  {item === 'Docs' && (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l6 6v10a2 2 0 01-2 2z"
                    />
                  )}
                </svg>
                <span className="text-base text-center font-medium text-[#14171a]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Class Announcements Section */}
        <div className="w-full max-w-4xl">
          <h2 className="text-lg font-semibold mb-4 text-[#1da1f2] tracking-wide">CLASS ANNOUNCEMENTS</h2>
          <div className="space-y-6">
            {[
              { name: 'PhD Ally Bitebo', handle: '@STAFF', text: 'Group Assignments', time: '00:00 hours' },
              { name: 'PhD Ally Bitebo', handle: '@STAFF', text: 'Group Assignments', time: '00:00 hours' },
              { name: 'PhD Ally Bitebo', handle: '@STAFF', text: 'Group Assignments', time: '00:00 hours' },
            ].map((announcement, index) => (
              <div key={index} className="flex items-start space-x-4 bg-[#23272b] p-5 rounded-2xl shadow-lg border border-[#23272b] hover:border-[#1da1f2] transition-all">
                <img
                  src="https://static.vecteezy.com/system/resources/thumbnails/011/684/830/small_2x/e-learning-online-education-and-workshop-icon-elements-knowledge-for-success-business-training-and-better-ideas-bookstore-remote-training-classes-service-and-academic-graduation-free-png.png"
                  alt={`${announcement.name} avatar`}
                  className="w-12 h-12 rounded-full border-2 border-[#1da1f2] shadow"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <div>
                      <p className="text-base font-semibold text-[#14171a]">{announcement.name}</p>
                      <p className="text-xs text-[#1da1f2]">{announcement.handle}</p>
                    </div>
                    <p className="text-xs text-[#657786] font-mono">{announcement.time}</p>
                  </div>
                  <p className="text-sm text-[#657786] mt-1">
                    It is a long established fact that a reader will be distracted by the readable content of a page when
                    looking at its layout, readable content of a page when looking at its layout.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Button */}
        <button
          onClick={toggleModal}
          className="fixed bottom-10 right-10 bg-gradient-to-br from-[#1da1f2] to-[#657786] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 hover:from-[#1da1f2] hover:to-[#1a8cd8] transition-all text-3xl border-4 border-[#23272b] z-50"
          aria-label="Add Announcement"
        >
          +
        </button>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-start pt-24">
            <div className="bg-[#181c20] w-[90%] max-w-lg rounded-2xl p-8 shadow-2xl border border-[#1da1f2]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-[#1da1f2]">School Announcement</h2>
                <button
                  onClick={toggleModal}
                  className="text-[#14171a] text-2xl font-bold hover:text-red-400 transition-colors"
                  aria-label="Close Modal"
                >
                  ×
                </button>
              </div>
              <div className="space-y-6">
                {/* Title Field */}
                <div>
                  <label className="block text-sm text-[#1da1f2] mb-1">Title</label>
                  <input
                    type="text"
                    className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                    placeholder="Enter announcement title"
                  />
                </div>
                {/* Time to Delete Field */}
                <div>
                  <label className="block text-sm text-[#1da1f2] mb-1">Time to delete the post</label>
                  <input
                    type="text"
                    className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                    defaultValue="00:00 hours"
                  />
                </div>
                {/* Announcement Text Area */}
                <div>
                  <label className="block text-sm text-[#1da1f2] mb-1">Announcement</label>
                  <textarea
                    className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b] h-32"
                    placeholder="Type your announcement..."
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolPage;