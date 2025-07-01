import React from "react";
import { Skeleton } from "@heroui/react";

const UpcomingEventSkeleton = () => {
  return (
    <li className="flex gap-5 even:bg-[#404040]/60 rounded-xl p-3">
      {/* Date Card Skeleton */}
      <div className="w-[90px] text-center bg-gray-600 uppercase text-base py-2 rounded-lg flex flex-col justify-center animate-pulse">
        <div className="flex flex-col items-center gap-1">
          <Skeleton className="h-3 w-12 rounded" />
          <Skeleton className="h-6 w-10 rounded" />
        </div>
      </div>
      
      {/* Event Details Skeleton */}
      <div className="flex flex-col justify-around flex-1">
        {/* Title skeleton */}
        <Skeleton className="h-5 w-48 rounded mb-2" />
        
        {/* Details row skeleton */}
        <div className="flex gap-2">
          {/* Organiser skeleton */}
          <div className="flex items-center gap-1">
            <Skeleton className="w-4 h-4 rounded" />
            <Skeleton className="h-4 w-20 rounded" />
          </div>
          
          {/* Location skeleton */}
          <div className="flex items-center gap-1">
            <Skeleton className="w-4 h-4 rounded" />
            <Skeleton className="h-4 w-16 rounded" />
          </div>
          
          {/* Time skeleton */}
          <div className="flex items-center gap-1">
            <Skeleton className="w-4 h-4 rounded" />
            <Skeleton className="h-4 w-12 rounded" />
          </div>
        </div>
      </div>
    </li>
  );
};

export default UpcomingEventSkeleton;