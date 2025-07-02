"use client";

import React, { useState, useEffect } from 'react';
import FeedbackCard from '@/components/FeedbackCard';
import { Feedback } from '@/app/(pages)/types';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';

const FeedbackPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: session } = useSession();
  const [feedbackTypes, setFeedbackTypes] = useState<{ id: string, name: string }[]>([]);
  const [typeId, setTypeId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  useEffect(() => {
    fetch('/api/feedbacktype')
      .then(res => res.json())
      .then(data => setFeedbackTypes(data.data || []));
  }, []);

  const allFeedbacks = data?.data || [];
  const userId = session?.user?.id;
  const feedbacks = userId ? allFeedbacks.filter((fb: Feedback) => fb.userId === userId) : [];

  // Debug logging
  console.log('feedbacks:', feedbacks);
  console.log('feedbackTypes:', feedbackTypes);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !typeId || !session?.user?.id) {
      setSubmitError('All fields are required.');
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          typeId,
          userId: session.user.id,
        }),
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to submit feedback');
      }
      setTitle('');
      setDescription('');
      setTypeId('');
      setIsModalOpen(false);
      // Optionally refetch feedbacks
      window.location.reload();
    } catch (err) {
      setSubmitError((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fix: map by name, not id
  const typeMap = Object.fromEntries(feedbackTypes.map(ft => [ft.name, ft.name]));
  const feedbacksWithTypeName = feedbacks.map((fb: Feedback) => ({
    ...fb,
    type: { name: typeMap[fb.typeId] || 'N/A' },
  }));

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
          ) : feedbacksWithTypeName.length === 0 ? (
            <div className="text-center text-gray-400">No feedbacks found.</div>
          ) : (
            feedbacksWithTypeName.map((fb: Feedback) => <FeedbackCard key={fb.id} feedback={fb} />)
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
                        value={typeId}
                        onChange={e => setTypeId(e.target.value)}
                        required
                      >
                        <option value="" disabled>Select type</option>
                        {feedbackTypes.map(ft => (
                          <option key={ft.id} value={ft.id}>{ft.name}</option>
                        ))}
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
                    <label className="text-sm text-[#1da1f2] mb-1 block">TITLE:</label>
                    <input
                      className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                      placeholder="Enter feedback title"
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[#1da1f2] mb-1 block">MESSAGE:</label>
                    <textarea
                      className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                      placeholder="Type your message here."
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      required
                    />
                  </div>
                  {submitError && <div className="text-red-500 text-sm">{submitError}</div>}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#1da1f2] to-[#657786] text-white font-bold py-3 rounded-lg hover:from-[#1da1f2] hover:to-[#1a8cd8] transition-all"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Posting...' : 'POST'}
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