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
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] flex flex-col items-center p-8 w-full">
      <div className="w-full max-w-3xl mx-auto">
        {/* Feedback List */}
        <div className="flex-1 w-full max-w-3xl px-2 py-2 overflow-auto">
          {isLoading ? (
            <>
              <FeedbackCard isLoading={true} />
              <FeedbackCard isLoading={true} />
              <FeedbackCard isLoading={true} />
            </>
          ) : error ? (
            <div className="text-center text-red-500">{(error as Error).message}</div>
          ) : feedbacks.length === 0 ? (
            <div className="text-center text-gray-400">No feedbacks found.</div>
          ) : (
            feedbacks.map((fb: feedback) => <FeedbackCard key={fb.id} feedback={fb} />)
          )}
        </div>

        {/* Floating Action Button */}
        <button onClick={toggleModal} className="fixed bottom-10 right-10 z-50">
          <div className="bg-gradient-to-br from-[#1da1f2] to-[#657786] h-16 w-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 hover:from-[#1da1f2] hover:to-[#1a8cd8] transition-all border-4 border-[#23272b]">
            <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </div>
        </button>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-start pt-24">
            <div className="bg-[#181c20] w-[90%] max-w-lg rounded-2xl p-8 shadow-2xl border border-[#1da1f2]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-[#1da1f2]">Submit Feedback</h2>
                <button
                  onClick={toggleModal}
                  className="text-[#e1e8ed] text-2xl font-bold hover:text-red-400 transition-colors"
                  aria-label="Close Modal"
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div>
                    <label className="text-sm text-[#1da1f2] mb-1 block">FEEDBACK TYPE:</label>
                    <div className="relative">
                      <select
                        className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                        defaultValue="Suggestion"
                      >
                        <option>Suggestion</option>
                        <option>Complaint</option>
                        <option>Request</option>
                      </select>
                      <svg
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#657786]"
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
                    <label className="text-sm text-[#1da1f2] mb-1 block">ADDRESS TO:</label>
                    <div className="relative">
                      <select
                        className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                        defaultValue="Department of Examinations"
                      >
                        <option>Department of Examinations</option>
                        <option>Student Affairs</option>
                        <option>Administration</option>
                      </select>
                      <svg
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#657786]"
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
                    <label className="text-sm text-[#1da1f2] mb-1 block">MESSAGE:</label>
                    <textarea
                      className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                      placeholder="Type your message here."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#1da1f2] to-[#657786] text-white font-bold py-3 rounded-lg hover:from-[#1da1f2] hover:to-[#1a8cd8] transition-all"
                  >
                    POST
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackPage;