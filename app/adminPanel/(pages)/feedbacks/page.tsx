'use client'
import React, { useState } from 'react'
import FeedbackStats from '../../_components/feedbackStats'
import TableSkeleton from '../../_components/tableSkeleton'
import FeedbackCard from '../../_components/feedbackCard'
import FeedbackTypePills from '../../_components/feedbackTypePills'
import { useQuery } from '@tanstack/react-query'
import { IFeedbacks } from '../../types'

const FeedbacksPage = () => {
  const [selected, setSelected] = useState<'pending' | 'reviewed' | 'submitted'>('pending')
  const [selectedType, setSelectedType] = useState<string | null>(null)

  // Fetch all feedbacks
  const { data: feedbackResponse, isLoading } = useQuery<IFeedbacks>({
    queryKey: ['feedbacks-all'],
    queryFn: async () => {
      const response = await fetch('/api/feedback?limit=1000')
      if (!response.ok) throw new Error('Failed to fetch feedbacks')
      return response.json()
    }
  })

  // Prepare feedbacks data for the cards
  let feedbacks = (feedbackResponse?.data || []).filter((f) => f.status === selected)
  if (selectedType) {
    feedbacks = feedbacks.filter(f => f.typeId === selectedType)
  }

  return (
    <div className='flex flex-col w-[97%] py-5'>
      <FeedbackStats selected={selected} onSelect={setSelected} />
      <div className="bg-[#262626] rounded-xl my-4 p-5">
        <FeedbackTypePills selectedType={selectedType} onSelect={setSelectedType} />
        {isLoading ? (
          <TableSkeleton />
        ) : (
          <div className="flex flex-col gap-4">
            {feedbacks.length === 0 ? (
              <div className="text-white text-center py-8">No feedbacks found for this status.</div>
            ) : (
              feedbacks.map((feedback) => (
                <FeedbackCard key={feedback.id} feedback={feedback} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default FeedbacksPage