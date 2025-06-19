"use client";

import React, { useState } from 'react';

const SchoolPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 relative">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <img
            src="https://via.placeholder.com/30"
            alt="Avatar"
            className="w-8 h-8 rounded-full"
          />
          <h1 className="text-xl font-bold">SCHOOL DASHBOARD</h1>
        </div>
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="white"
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
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">CATEGORIES</h2>
        <div className="flex space-x-4 overflow-x-auto">
          {['Timetable', 'Books', 'Exams', 'Docs'].map((item) => (
            <div
              key={item}
              className="bg-gray-800 p-4 rounded-lg flex flex-col items-center justify-center w-20 h-20"
            >
              <svg
                className="h-10 w-10 mb-2"
                fill="none"
                stroke="white"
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
              <span className="text-sm text-center">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Class Announcements Section */}
      <div>
        <h2 className="text-lg font-semibold mb-4">CLASS ANNOUNCEMENTS</h2>
        <div className="space-y-4">
          {[
            { name: 'PhD Ally Bitebo', handle: '@STAFF', text: 'Group Assignments', time: '00:00 hours' },
            { name: 'PhD Ally Bitebo', handle: '@STAFF', text: 'Group Assignments', time: '00:00 hours' },
            { name: 'PhD Ally Bitebo', handle: '@STAFF', text: 'Group Assignments', time: '00:00 hours' },
          ].map((announcement, index) => (
            <div key={index} className="flex items-start space-x-3">
              <img
                src="https://via.placeholder.com/40"
                alt={`${announcement.name} avatar`}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-semibold">{announcement.name}</p>
                    <p className="text-xs text-gray-400">{announcement.handle}</p>
                  </div>
                  <p className="text-xs text-gray-500">{announcement.time}</p>
                </div>
                <p className="text-sm text-gray-300 mt-1">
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
        className="fixed bottom-6 right-6 bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 z-50"
      >
        +
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start pt-20">
          <div className="bg-[#1f1f1f] w-[90%] max-w-md rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-white">School Announcement</h2>
              <button
                onClick={toggleModal}
                className="text-white text-xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              {/* Title Field */}
              <div>
                <label className="block text-sm text-gray-300 mb-1">Title</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Enter announcement title"
                />
              </div>
              {/* Time to Delete Field */}
              <div>
                <label className="block text-sm text-gray-300 mb-1">Time to delete the post</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  defaultValue="00:00 hours"
                />
              </div>
              {/* Announcement Text Area */}
              <div>
                <label className="block text-sm text-gray-300 mb-1">Announcement</label>
                <textarea
                  className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 resize-none focus:outline-none focus:ring-1 focus:ring-blue-500 h-32"
                  placeholder="Type your announcement..."
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchoolPage;