import React from "react";
import { Skeleton } from "@heroui/react";

const CollegeStatCardSkeleton = () => {
  return (
    <div className="bg-[#262626] p-5 rounded-xl flex flex-col gap-1 w-full">
      <div className="flex justify-between">
        {/* Title skeleton */}
        <Skeleton className="h-6 w-32 rounded" />
        {/* Icon background skeleton */}
        <div className="rounded-full p-3">
          <Skeleton className="w-6 h-6 rounded" />
        </div>
      </div>
      {/* Value skeleton */}
      <div className="mt-1">
        <Skeleton className="h-9 w-20 rounded" />
      </div>
    </div>
  );
};

export default CollegeStatCardSkeleton;
