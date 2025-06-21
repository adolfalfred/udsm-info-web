"use client";
import React from "react";
import { Skeleton } from "@heroui/react";

interface TableSkeletonProps {
  title?: string;
  rows?: number;
  columns?: number;
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({ 
  title = "Loading...", 
  rows = 10,
  columns = 5 
}) => {
  return (
    <>
      {/* Header Section */}
      <div className="flex justify-between items-center gap-2 py-3">
        {/* Title Skeleton */}
        <div className="w-[30%]">
          <Skeleton className="h-10 w-48 rounded-lg bg-[#404040]" />
        </div>
        
        {/* Search Bar Skeleton */}
        <div className="flex justify-between bg-[#404040] items-center flex-1 rounded-xl px-3 py-1">
          <Skeleton className="h-10 w-full rounded-lg bg-[#262626]" />
          <div className="ml-3">
            <Skeleton className="h-6 w-6 rounded bg-[#262626]" />
          </div>
        </div>
        
        {/* Filter Button Skeleton */}
        <Skeleton className="h-12 w-24 rounded-xl bg-[#404040]" />
        
        {/* Add Button Skeleton */}
        <Skeleton className="h-12 w-32 rounded-xl bg-[#0D6DB9]/20" />
      </div>

      {/* Table Skeleton */}
      <div className="w-full">
        {/* Table Header */}
        <div className="border-b-1 border-white/10 pb-2 pt-6">
          <div className="flex gap-4">
            {Array.from({ length: columns }).map((_, index) => (
              <div key={index} className="flex-1">
                <Skeleton className="h-4 w-20 rounded bg-[#404040]" />
              </div>
            ))}
            <div className="w-20">
              <Skeleton className="h-4 w-16 rounded bg-[#404040]" />
            </div>
          </div>
        </div>

        {/* Table Body */}
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="border-b-1 border-white/10 py-3">
            <div className="flex gap-4 items-center">
              {Array.from({ length: columns }).map((_, colIndex) => (
                <div key={colIndex} className="flex-1">
                  {colIndex === 0 ? (
                    // First column with profile image + name structure
                    <div className="flex items-center gap-4">
                      <Skeleton className="w-10 h-10 rounded-full bg-[#404040]" />
                      <Skeleton className="h-5 w-32 rounded bg-[#404040]" />
                    </div>
                  ) : (
                    // Regular columns
                    <Skeleton className="h-5 w-24 rounded bg-[#404040]" />
                  )}
                </div>
              ))}
              
              {/* Action buttons column */}
              <div className="w-20">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-8 h-8 rounded-lg bg-[#404040]" />
                  <Skeleton className="w-8 h-8 rounded-lg bg-[#404040]" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Skeleton */}
      <div className="flex items-center gap-3 pt-4">
        {/* Previous button */}
        <Skeleton className="w-6 h-6 rounded bg-[#404040]" />
        
        {/* Page numbers */}
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="w-8 h-8 rounded-md bg-[#404040]" />
        ))}
        
        {/* Next button */}
        <Skeleton className="w-6 h-6 rounded bg-[#404040]" />
      </div>
    </>
  );
};

export default TableSkeleton;