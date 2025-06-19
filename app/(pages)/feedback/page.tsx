"use client";

import React, { useState } from 'react';
import FeedbackCard from '@/app/components/FeedbackCard';
import { feedback } from '@/app/(pages)/types';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';

const FeedbackPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: session } = useSession();

  const { data, isLoading, error } = useQuery({
    queryKey: ['feedbacks'],
    queryFn: async () => {
      const response = await fetch('/api/feedback');
      if (!response.ok) throw new Error('Failed to fetch feedbacks');
      return response.json();
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const allFeedbacks = data?.data || [];
  const userId = session?.user?.id;
  const feedbacks = userId ? allFeedbacks.filter((fb: feedback) => fb.userId === userId) : [];

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission logic (e.g., send data to backend)
    console.log("Form submitted");
    toggleModal(); // Close modal after submission
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 sticky top-0 z-10 flex justify-between items-center">
        <h1 className="text-xl font-bold">FEEDBACKS</h1>
        <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
          />
        </svg>
      </header>

      {/* Feedback List */}
      <div className="flex-1 px-4 py-2 overflow-auto">
        {isLoading ? (
          <div className="text-center text-gray-400">Loading feedbacks...</div>
        ) : error ? (
          <div className="text-center text-red-500">{(error as Error).message}</div>
        ) : feedbacks.length === 0 ? (
          <div className="text-center text-gray-400">You have not submitted feedback yet.</div>
        ) : (
          feedbacks.map((fb: feedback) => (
            <FeedbackCard key={fb.id} feedback={fb} />
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <button onClick={toggleModal} className="fixed bottom-20 right-4">
        <div className="bg-green-500 h-14 w-14 rounded-full flex items-center justify-center shadow-lg">
          <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start pt-20">
          <div className="bg-[#1f1f1f] w-[90%] max-w-md rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-white">Submit Feedback</h2>
              <button
                onClick={toggleModal}
                className="text-white text-xl font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-300 block mb-1">FEEDBACK TYPE:</label>
                  <div className="relative">
                    <select
                      className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500"
                      defaultValue="Suggestion"
                    >
                      <option>Suggestion</option>
                      <option>Complaint</option>
                      <option>Request</option>
                    </select>
                    <svg
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-300 block mb-1">ADDRESS TO:</label>
                  <div className="relative">
                    <select
                      className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500"
                      defaultValue="Department of Examinations"
                    >
                      <option>Department of Examinations</option>
                      <option>Student Affairs</option>
                      <option>Administration</option>
                    </select>
                    <svg
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-300 block mb-1">MESSAGE:</label>
                  <textarea
                    className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 h-24 resize-none focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Type your message here."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600"
                >
                  POST
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackPage;