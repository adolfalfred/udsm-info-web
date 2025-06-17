'use client';

import React, { ReactNode } from 'react';
import Link from 'next/link';

interface Props {
  children: ReactNode;
}

const WebLayout: React.FC<Props> = ({ children }) => {
  return (
    <div className="w-full flex justify-center">
      <div className="flex min-h-screen bg-black text-white w-[80%]">
        {/* Sidebar */}
        <nav className="flex flex-col justify-between py-4 px-2 border-r border-gray-800 fixed top-0 left-0 h-screen w-60">
          <div className="space-y-4">
            <div className="flex items-center justify-start pl-4 mb-4"></div>

            <div className="flex flex-col space-y-2 pl-4">
              <Link href="/news" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
                NEWS
              </Link>
              <Link href="/events" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
                EVENTS
              </Link>
              <Link href="/feedback" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
                FEEDBACK
              </Link>
              <Link href="/message" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
                MESSAGE
              </Link>
              <Link href="/school" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
                SCHOOL
              </Link>
              <Link href="/profile" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
                PROFILE
              </Link>
              <Link href="/post" className="hover:bg-gray-800 px-4 py-2 rounded-full w-fit">
                POST
              </Link>
              <div className="px-4">
                {/* <Link href="/post" className='flex items-center justify-center'>
                  <button className="bg-white text-black font-bold py-2 px-6 rounded-full hover:bg-gray-200 text-sm w-full">
                    POST
                  </button>
                </Link> */}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 ml-[240px]">
          {/*Header*/}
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