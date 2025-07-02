'use client'
import React from 'react';
import { Calendar, Book, CheckCircle, FileText } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Post } from '@/app/(pages)/types';
import Image from 'next/image';

const categories = [
  { name: 'Timetable', icon: <Calendar className="w-8 h-8 text-blue-400" /> },
  { name: 'Books', icon: <Book className="w-8 h-8 text-blue-400" /> },
  { name: 'Exams', icon: <CheckCircle className="w-8 h-8 text-blue-400" /> },
  { name: 'Docs', icon: <FileText className="w-8 h-8 text-blue-400" /> },
];

const fetchClassAnnouncements = async (): Promise<Post[]> => {
  const response = await fetch('/api/post?type=class');
  if (!response.ok) throw new Error('Failed to fetch class announcements');
  const data = await response.json();
  return data.data || [];
};

const SchoolPage = () => {
  const { data: announcements = [], isLoading, error } = useQuery<Post[], Error>({
    queryKey: ['class-announcements'],
    queryFn: fetchClassAnnouncements,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-4xl bg-[#181c20]/80 rounded-2xl shadow-xl p-8">
        {/* Categories */}
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-blue-400 mb-4">CATEGORIES</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="flex flex-col items-center justify-center bg-[#23272b] rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer border border-transparent hover:border-blue-400"
              >
                {cat.icon}
                <span className="mt-3 text-base font-medium text-[#e1e8ed]">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Class Announcements */}
        <div>
          <h2 className="text-lg font-semibold text-blue-400 mb-4">CLASS ANNOUNCEMENTS</h2>
          <div className="space-y-5">
            {isLoading ? (
              <div className="text-gray-400">Loading...</div>
            ) : error ? (
              <div className="text-red-500">{error.message}</div>
            ) : announcements.length === 0 ? (
              <div className="text-gray-400">No class announcements found.</div>
            ) : (
              announcements.map((a) => (
                <div
                  key={a.id}
                  className="flex items-start gap-4 bg-[#23272b] rounded-xl shadow p-5 hover:shadow-lg border border-transparent hover:border-blue-400 transition-all"
                >
                  <Image src={a.user?.image || '/udsm-logo.png'} alt="avatar" className="h-12 w-12 rounded-full border border-gray-700 object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-lg text-[#e1e8ed]">{a.user?.name || 'Unknown'}</span>
                      <span className="text-xs text-blue-400 font-semibold bg-blue-900/40 px-2 py-0.5 rounded">@{a.user?.regNo || 'STAFF'}</span>
                    </div>
                    <div className="text-gray-300 text-sm mb-2">{a.content}</div>
                  </div>
                  <div className="flex flex-col items-end min-w-[70px]">
                    <span className="text-xs text-gray-400 font-mono">{new Date(a.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} hours</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolPage;