"use client";

import Image from 'next/image';
import React from 'react';

interface Message {
  id: string;
  avatar: string | null; // URL or null for text avatar
  name: string;
  handle: string;
  preview: string;
  date: string;
  isSelected: boolean;
}

const messages: Message[] = [
  {
    id: '1',
    avatar: null, // Text avatar
    name: 'cerey',
    handle: '@lam88013',
    preview: 'Oh unemmal hizo tayali',
    date: 'May 25',
    isSelected: false,
  },
  {
    id: '2',
    avatar: '', // Placeholder image
    name: 'Deodati Kessy',
    handle: '@DeodatiKessy',
    preview: 'Kak sio poa hee zote hz',
    date: 'May 9',
    isSelected: false,
  },
  {
    id: '3',
    avatar: '', // Placeholder image
    name: 'Synmane',
    handle: '@Syn_mane',
    preview: 'You too there',
    date: 'Mar 29',
    isSelected: false,
  },
  {
    id: '4',
    avatar: '', // Placeholder image
    name: 'Moody Amin',
    handle: '@Heismoody',
    preview: 'Shared a post',
    date: 'Nov 19, 2024',
    isSelected: false,
  },
];

const MessagesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
        
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 sticky top-0 z-10 flex justify-between items-center">
        <h1 className="text-xl font-bold">Messages</h1>
        <div className="flex space-x-2">
          <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
          </svg>
          <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-2">
        <input
          type="text"
          placeholder="Search Direct Messages"
          className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-4 focus:outline-none"
        />
      </div>

      {/* Message List */}
      <div className="flex-1 px-4 py-2 overflow-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-center mb-4 p-2 rounded-lg ${
              message.isSelected ? 'bg-gray-800' : ''
            }`}
          >
            <div className="mr-3">
              {message.avatar ? (
                <Image
                  src={message.avatar}
                  alt={`${message.name} avatar`}
                  className="w-10 h-10 rounded-full"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                  A
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">
                {message.name} <span className="text-gray-400">@{message.handle}</span>
              </p>
              <p className="text-sm text-gray-300">{message.preview}</p>
            </div>
            <p className="text-xs text-gray-500">{message.date}</p>
          </div>
        ))}
      </div>

    
    </div>
  );
};

export default MessagesPage;