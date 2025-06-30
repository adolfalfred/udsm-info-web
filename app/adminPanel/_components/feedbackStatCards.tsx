'use client'
import React from "react";
import { useQuery } from "@tanstack/react-query";
import CollegeStatCard from "./collegeStatCard";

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

const FeedbackStatCards = () => {
  // Fetch feedback data from API
  const { data: feedbackResponse, isLoading } = useQuery<FeedbackResponse>({
    queryKey: ["feedback-stats"],
    queryFn: async () => {
      const response = await fetch("/api/feedback?limit=1000"); // Get all feedback
      if (!response.ok) {
        throw new Error("Failed to fetch feedback");
      }
      return response.json();
    },
  });

  // Calculate counts from API response
  const feedbackData = feedbackResponse?.data || [];
  const pendingCount = feedbackData.filter(f => f.status === "pending").length;
  const reviewedCount = feedbackData.filter(f => f.status === "reviewed").length;
  const submittedCount = feedbackData.filter(f => f.status === "submitted").length;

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
    <div className="flex flex-col justify-between gap-4 w-full">
      <CollegeStatCard
        title="Pending Feedback"
        icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
      }
        iconBackground="bg-yellow-500"
        value={pendingCount}
      />
      <CollegeStatCard
        title="Reviewed Feedback"
        icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
      }
        iconBackground="bg-green-500"
        value={reviewedCount}
      />
      <CollegeStatCard
        title="Submitted Feedback"
        icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
      }
        iconBackground="bg-blue-500"
        value={submittedCount}
      />
    </div>
  );
};

export default FeedbackStatCards; 