import React, { useState } from 'react';
import { Feedback } from '../types';
import WebModal from './modal';
import { useSubmit } from '../../../hooks/useSubmit';
import { useQueryClient } from '@tanstack/react-query';

interface FeedbackCardProps {
  feedback: Feedback
}

const FeedbackCard: React.FC<FeedbackCardProps> = ({ feedback }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const { submit, loading } = useSubmit();
  const queryClient = useQueryClient()
  const dateObj = new Date(feedback.createdAt);
  const date = dateObj.toLocaleDateString();
  const time = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleConfirm = async () => {
    const success = await submit(`/api/feedback/${feedback.id}`, 'PATCH', { status: 'pending' });
    if(success){
      queryClient.invalidateQueries({queryKey: ["feedbacks-all"]})
      queryClient.invalidateQueries({queryKey: ["feedback-stats"]})
      setModalOpen(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 bg-[#232323] rounded-xl p-5 mb-4 shadow hover:bg-[#303030]">
      <div className='flex items-center gap-3'>
        <div className="flex-shrink-0">
          <img
            src={feedback.user?.image || '/default-user.png'}
            alt={feedback.user?.name || 'User'}
            className="w-10 h-10 rounded-full object-cover "
          />
        </div>
        <div className="flex items-center gap-2 mb-1 justify-between w-full">
          <span className="font-bold text-base text-white/90">{feedback.user?.name || 'Unknown User'}</span>
          {feedback.typeId && (
            <span className="ml-2 px-2 py-1 bg-[#0D6DB9] text-white text-xs rounded-full font-semibold">
              {feedback.typeId}
            </span>
          )}
          {feedback.status === 'submitted' && (
            <WebModal
              title="Change Feedback Status"
              icon={
                <button className="ml-2 p-1 rounded-full bg-yellow-500/20 hover:bg-yellow-500/40 transition-colors" onClick={e => { e.stopPropagation(); setModalOpen(true); }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-yellow-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
                  </svg>
                </button>
              }
              isOpen={modalOpen}
              onOpen={() => setModalOpen(true)}
              onClose={() => setModalOpen(false)}
            >
              <div className="flex flex-col gap-4 items-center justify-center py-4">
                <div className="text-lg text-white font-bold text-center">This feedback is about to be changed to Pending</div>
                <div className="flex gap-4 mt-2">
                  <button
                    className="bg-[#0D6DB9] text-white font-bold py-2 px-6 rounded hover:bg-[#0b5ca8] disabled:opacity-60"
                    onClick={handleConfirm}
                    disabled={loading}
                  >
                    {loading ? 'Changing...' : 'Confirm'}
                  </button>
                  <button
                    className="bg-[#404040] text-white font-bold py-2 px-6 rounded hover:bg-[#232323] border border-[#232323]"
                    onClick={() => setModalOpen(false)}
                    disabled={loading}
                  >
                    Deny
                  </button>
                </div>
              </div>
            </WebModal>
          )}
        </div>
      </div>
      <div className="flex flex-col flex-1 gap-4">
        <div className="font-bold text-white text-lg mb-1">{feedback.title}</div>
        <div className="text-white/80 mb-2 line-clamp-3">{feedback.description}</div>
        <div className="text-xs text-white/50 mt-auto">
          {date} &bull; {time}
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard; 