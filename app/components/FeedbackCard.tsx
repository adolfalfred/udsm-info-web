import React from 'react';
import { feedback } from '@/app/(pages)/types';

interface FeedbackCardProps {
  feedback?: feedback;
  isLoading?: boolean;
}

const statusColors: Record<string, string> = {
  submitted: 'text-blue-500 bg-blue-500',
  reviewed: 'text-green-500 bg-green-500',
  pending: 'text-yellow-500 bg-yellow-500',
};

const FeedbackCard: React.FC<FeedbackCardProps> = ({ feedback, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-black/60 border-2 border-gray-700/60 rounded-2xl shadow-lg p-6 flex flex-col gap-2 mb-6 animate-pulse">
        <div className="flex justify-between items-center mb-1">
          <div className="h-4 bg-gray-700 rounded w-1/4"></div>
          <div className="h-4 bg-gray-700 rounded w-1/4"></div>
        </div>
        <div className="h-4 bg-gray-700 rounded w-1/3 mb-1"></div>
        <div className="h-6 bg-gray-700 rounded w-3/4 mb-1"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-700 rounded"></div>
          <div className="h-4 bg-gray-700 rounded w-5/6"></div>
        </div>
        <div className="flex justify-between items-center mt-2">
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>
          <div className="h-4 bg-gray-700 rounded w-1/4"></div>
        </div>
      </div>
    );
  }

  if (!feedback) return null;

  const date = new Date(feedback.createdAt);
  const formattedDate = date.toLocaleString();
  const status = feedback.status?.toLowerCase() || 'pending';
  const statusColor = statusColors[status] || 'text-gray-400 bg-gray-400';

  return (
    <div className="bg-black/60 border-2 border-gray-700/60 rounded-2xl shadow-lg p-6 flex flex-col gap-2 hover:shadow-2xl transition mb-6 overflow-hidden">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-400 font-mono">ID: {feedback.id}</span>
        <div className="flex items-center">
          <span className={`text-xs font-semibold capitalize ${statusColor.split(' ')[0]}`}>{status}</span>
          <span className={`h-3 w-3 rounded-full ml-1.5 ${statusColor.split(' ')[1]}`}></span>
        </div>
      </div>
      <div className="mb-1">
        <span className="text-xs text-gray-400 font-mono">Type: {feedback.type?.name || 'N/A'}</span>
      </div>
      <h3 className="font-bold text-white text-lg mb-1">{feedback.title}</h3>
      <p className="text-gray-300 text-base mb-2">{feedback.description}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="text-xs text-gray-400">{formattedDate}</span>
        <span className="text-xs text-gray-400">By: {feedback.user?.name || 'Unknown'}</span>
      </div>
    </div>
  );
};

export default FeedbackCard;