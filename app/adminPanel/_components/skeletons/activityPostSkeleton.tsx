import React from "react";
import { Skeleton } from "@heroui/react";

const ActivityPostSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 border-l-1 border-white/20 pl-6 relative pb-7">
      {/* Author Avatar Skeleton */}
      <div className="w-[30px] h-[30px] rounded-full overflow-hidden absolute -left-4">
        <Skeleton className="w-full h-full rounded-full" />
      </div>

      {/* Header with Author Info and Delete Button */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Author name skeleton */}
          <Skeleton className="h-4 w-20 rounded" />
          <span className="text-white/60">posted at</span>
          {/* Date skeleton */}
          <Skeleton className="h-4 w-16 rounded" />
          <span className="text-white/60">on</span>
          {/* Time skeleton */}
          <Skeleton className="h-4 w-12 rounded" />
        </div>
        {/* Delete icon skeleton */}
        <Skeleton className="w-5 h-5 rounded" />
      </div>

      {/* Main Content Area */}
      <div className="flex w-full">
        {/* Post Content Skeleton */}
        <div className="bg-[#404040] p-3 flex flex-col gap-2 rounded-xl w-[70%]">
          {/* Title skeleton */}
          <Skeleton className="h-6 w-3/4 rounded mb-2" />

          {/* Content skeleton - multiple lines */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-full rounded" />
            <Skeleton className="h-4 w-5/6 rounded" />
            <Skeleton className="h-4 w-4/5 rounded" />
          </div>
        </div>

        {/* Media Skeleton */}
        <div className="w-[30%] flex gap-3 px-3">
          {/* Three media placeholders */}
          {[1, 2, 3].map((index) => (
            <div key={index} className="w-[33%] rounded-xl overflow-hidden">
              <Skeleton className="w-full aspect-square rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityPostSkeleton;
