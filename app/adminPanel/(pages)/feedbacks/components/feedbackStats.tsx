'use client'
import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import CollegeStatCard from "../../../_components/collegeStatCard";

interface Feedback {
  id: string;
  title: string;
  description: string;
  status: "submitted" | "pending" | "reviewed";
  createdAt: string;
  updatedAt: string;
  type: {
    name: string;
    description: string;
  };
  user: {
    id: string;
    name: string;
    email: string;
  };
}

interface FeedbackResponse {
  total: number;
  pages: number;
  page: number;
  nextPage: boolean;
  prevPage: boolean;
  data: Feedback[];
}

const getNextStatus = (status: "submitted" | "pending" | "reviewed") => {
  if (status === "submitted") return "pending";
  if (status === "pending") return "reviewed";
  return null;
};

const FeedbackStats = () => {
  const [selectedStatus, setSelectedStatus] = useState<"pending" | "reviewed" | "submitted" | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Fetch feedback data from API
  const { data: feedbackResponse, isLoading } = useQuery<FeedbackResponse>({
    queryKey: ["feedback-stats"],
    queryFn: async () => {
      const response = await fetch("/api/feedback?limit=1000");
      if (!response.ok) {
        throw new Error("Failed to fetch feedback");
      }
      return response.json();
    },
  });

  // Mutation for updating feedback status
  const mutation = useMutation({
    mutationFn: async ({ id, nextStatus }: { id: string; nextStatus: string }) => {
      setUpdatingId(id);
      const response = await fetch(`/api/feedback/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!response.ok) {
        setUpdatingId(null);
        const errorText = await response.text();
        throw new Error(errorText || "Failed to update feedback status");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feedback-stats"] });
      setUpdatingId(null);
    },
    onError: () => {
      setUpdatingId(null);
    },
  });

  // Calculate counts from API response
  const feedbackData = feedbackResponse?.data || [];
  const pendingCount = feedbackData.filter(f => f.status === "pending").length;
  const reviewedCount = feedbackData.filter(f => f.status === "reviewed").length;
  const submittedCount = feedbackData.filter(f => f.status === "submitted").length;

  const cards = [
    {
      key: "pending",
      title: "Pending Feedback",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ),
      iconBackground: "bg-yellow-500",
      value: pendingCount,
    },
    {
      key: "reviewed",
      title: "Reviewed Feedback",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ),
      iconBackground: "bg-green-500",
      value: reviewedCount,
    },
    {
      key: "submitted",
      title: "Submitted Feedback",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
        </svg>
      ),
      iconBackground: "bg-blue-500",
      value: submittedCount,
    },
  ];

  const filteredFeedbacks = selectedStatus
    ? feedbackData.filter(f => f.status === selectedStatus)
    : [];

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 w-full">
        <div className="bg-[#262626] p-5 rounded-xl h-24 animate-pulse"></div>
        <div className="bg-[#262626] p-5 rounded-xl h-24 animate-pulse"></div>
        <div className="bg-[#262626] p-5 rounded-xl h-24 animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex justify-between gap-4 w-full h-fit">
        {cards.map(card => (
          <button
            key={card.key}
            onClick={() => setSelectedStatus(card.key as any)}
            className={`flex-1 rounded-xl border-2 p-0 transition-all ${selectedStatus === card.key ? 'border-blue-500 shadow-lg' : 'border-transparent'}`}
            style={{ background: 'none' }}
          >
            <CollegeStatCard
              title={card.title}
              icon={card.icon}
              iconBackground={card.iconBackground}
              value={card.value}
            />
          </button>
        ))}
      </div>
      {selectedStatus && (
        <div className="flex flex-col gap-4 mt-4">
          {filteredFeedbacks.length === 0 ? (
            <div className="text-gray-400 text-center py-8">No feedbacks found for this status.</div>
          ) : (
            filteredFeedbacks.map(feedback => {
              const nextStatus = getNextStatus(feedback.status);
              return (
                <div key={feedback.id} className="bg-[#23272f] border border-gray-800 rounded-xl p-5 shadow flex flex-col gap-2 transition hover:shadow-lg relative">
                  {/* Loading overlay */}
                  {updatingId === feedback.id && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-xl z-10">
                      <svg className="animate-spin h-6 w-6 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                      </svg>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-lg text-white/90">{feedback.title}</div>
                    <span className="text-xs px-3 py-1 rounded-full bg-gray-700 text-gray-200 capitalize">{feedback.status}</span>
                  </div>
                  <div className="text-gray-300 text-lg">{feedback.description}</div>
                  <div className="flex items-center gap-3 mt-2 justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-400">By: {feedback.user?.name || 'Unknown'}</span>
                      <span className="text-xs text-gray-500">{new Date(feedback.createdAt).toLocaleString()}</span>
                    </div>
                    {nextStatus && (
                      <button
                        onClick={() => mutation.mutate({ id: feedback.id, nextStatus })}
                        className="ml-auto flex items-center gap-1 text-blue-400 hover:text-blue-600 transition"
                        title={`Move to ${nextStatus.charAt(0).toUpperCase() + nextStatus.slice(1)}`}
                        disabled={updatingId === feedback.id}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 12H6.75m6 6 6-6-6-6" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default FeedbackStats; 