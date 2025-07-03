import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { IFeedbackTypes } from '../types';

interface FeedbackTypePillsProps {
  selectedType: string | null;
  onSelect: (type: string | null) => void;
}

const FeedbackTypePills: React.FC<FeedbackTypePillsProps> = ({ selectedType, onSelect }) => {
  const { data, isLoading } = useQuery<IFeedbackTypes>({
    queryKey: ['feedback-types'],
    queryFn: async () => {
      const response = await fetch('/api/feedbacktype?limit=100');
      if (!response.ok) throw new Error('Failed to fetch feedback types');
      return response.json();
    },
  });

  if (isLoading) {
    return <div className="flex gap-2 py-2"><div className="h-8 w-20 bg-[#404040] rounded-full animate-pulse" /></div>;
  }

  return (
    <div className="flex gap-2 flex-wrap py-2 text-sm mb-5">
      <button
        className={`px-4 py-1 rounded-full font-bold border transition-colors ${selectedType === null ? 'bg-[#0D6DB9] text-white border-[#0D6DB9]' : 'bg-[#232323] text-white border-[#404040] hover:bg-[#0D6DB9]/60'}`}
        onClick={() => onSelect(null)}
      >
        All
      </button>
      {data?.data.map((type) => (
        <button
          key={type.name}
          className={`px-4 py-1 rounded-full font-bold border transition-colors ${selectedType === type.name ? 'bg-[#0D6DB9] text-white border-[#0D6DB9]' : 'bg-[#232323] text-white border-[#404040] hover:bg-[#0D6DB9]/60'}`}
          onClick={() => onSelect(type.name)}
        >
          {type.name}
        </button>
      ))}
    </div>
  );
};

export default FeedbackTypePills; 