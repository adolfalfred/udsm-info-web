'use client'

import React, { useState } from 'react';
import Link from 'next/link';

const SchoolPage = () => {
  const [showOptions, setShowOptions] = useState(false);

  const toggleOptions = () => {
    setShowOptions((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 relative">
      <h1 className="text-3xl font-bold mb-6">School Dashboard</h1>

      {/* Upper Section: Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {['Timetable', 'Books', 'Exams', 'Docs'].map((item) => (
          <div
            key={item}
            className="bg-gray-800 py-6 px-4 h-28 flex items-center justify-center rounded text-center hover:bg-gray-700 cursor-pointer"
          >
            <span className="text-lg font-semibold">{item}</span>
          </div>
        ))}
      </div>

      {/* Lower Section: Class Announcements */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Class Announcements</h2>
        <div className="space-y-4">
          <div className="bg-gray-800 p-4 rounded shadow">
            <h3 className="text-xl font-bold">ICT 2025 Midterm Reminder</h3>
            <p className="text-sm text-gray-400">Lecturer: Dr. John | Date: May 27</p>
            <p className="mt-2">Don’t forget to prepare chapters 1–5 for the midterm exam.</p>
          </div>

          <div className="bg-gray-800 p-4 rounded shadow">
            <h3 className="text-xl font-bold">Lab Assignment Upload</h3>
            <p className="text-sm text-gray-400">TA: Ms. Asha | Due: May 28</p>
            <p className="mt-2">All lab assignments must be uploaded to Moodle before midnight.</p>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {showOptions && (
          <div className="mb-2 space-y-2 flex flex-col items-end">
            <Link href="/news">
              {/* <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-green-700">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l5 5v9a2 2 0 01-2 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v5h5" />
                </svg>
              </div> */} NEWS
            </Link>
            <Link href="/announcements">
              {/* <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-green-700">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0118 0v6" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
                </svg>
              </div> */}
            </Link> ANNOUNCEMENT
          </div>
        )}

        <button
          onClick={toggleOptions}
          className="bg-blue-600 text-white w-14 h-14 rounded-full text-2xl shadow-lg hover:bg-blue-700"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default SchoolPage;