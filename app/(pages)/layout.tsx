'use client';

import React, { ReactNode } from 'react';
import Link from 'next/link';

interface Props {
  children: ReactNode;
}

const WebLayout: React.FC<Props> = ({ children }) => {
  return (
    <div className='w-full flex justify-center '>
      
    <div className="flex min-h-screen bg-black text-white w-[80%]">
      {/* Sidebar */}
      <nav className="w-[240px] flex flex-col justify-between py-4 px-2 border-r border-gray-800">
        <div className="space-y-4">
          <div className="flex items-center justify-start pl-4 mb-4">
            <svg className="h-8 w-8" fill="white" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>

          <div className="flex flex-col space-y-2 pl-4">
            <Link href="/news" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
              {/* <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7m-9 5v6h6v-6m-3 0l-2-2" />
              </svg> */}NEWS
            </Link>
            <Link href="/events" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
              {/* <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg> */}EVENTS
            </Link>
            <Link href="/feedback" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
              {/* <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M9 16h6" />
              </svg> */}FEEDBACK
            </Link>
            <Link href="/school" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
              {/* <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg> */}SCHOOL
            </Link>
            <Link href="/profile" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
              {/* <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg> */}PROFILE
            </Link>
          </div>
        </div>

        <div className="px-4">
          <button className="bg-white text-black font-bold py-2 px-6 rounded-full hover:bg-gray-200 text-sm w-full">
            Post
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="bg-black text-white px-6 py-4 sticky top-0 z-10 border-b border-gray-800">
          <h1 className="text-xl font-bold">UDSM INFO</h1>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-6 py-4 overflow-auto w-[60%]">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-black text-white px-6 py-4 text-center border-t border-gray-800 text-sm text-gray-400">
          <p>@2025 UDSM INFO</p>
        </footer>
      </div>
    </div>
    </div>
  );
};

export default WebLayout;
