'use client'
import React from "react";
import { useQuery } from "@tanstack/react-query";
import CollegeStatCard from "./collegeStatCard";

interface UnitStatsProps {
  selected: 'units' | 'unitTypes';
  onSelect: (type: 'units' | 'unitTypes') => void;
}

const UnitStats = ({ selected, onSelect }: UnitStatsProps) => {
  // Fetch units count
  const { data: unitsData, isLoading: unitsLoading } = useQuery({
    queryKey: ["units-stats"],
    queryFn: async () => {
      const response = await fetch("/api/unit?limit=1");
      if (!response.ok) throw new Error("Failed to fetch units");
      return response.json();
    },
  });

  // Fetch unit types count
  const { data: unitTypesData, isLoading: unitTypesLoading } = useQuery({
    queryKey: ["unit-types-stats"],
    queryFn: async () => {
      const response = await fetch("/api/unittype?limit=1");
      if (!response.ok) throw new Error("Failed to fetch unit types");
      return response.json();
    },
  });

  if (unitsLoading || unitTypesLoading) {
    return (
      <div className="flex flex-col gap-4 w-full">
        <div className="bg-[#262626] p-5 rounded-xl h-24 animate-pulse"></div>
        <div className="bg-[#262626] p-5 rounded-xl h-24 animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="flex gap-4 w-full">
      <CollegeStatCard
        title="Total Units"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        }
        iconBackground={selected === 'units' ? 'bg-purple-700' : 'bg-purple-500'}
        value={unitsData?.total ?? 0}
        onClick={() => onSelect('units')}
      />
      <CollegeStatCard
        title="Total Unit Types"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 8.25V6.75A2.25 2.25 0 0 0 14.25 4.5h-4.5A2.25 2.25 0 0 0 7.5 6.75v1.5m9 0v8.25A2.25 2.25 0 0 1 14.25 18.75h-4.5A2.25 2.25 0 0 1 7.5 16.5V8.25m9 0H7.5" />
          </svg>
        }
        iconBackground={selected === 'unitTypes' ? 'bg-orange-700' : 'bg-orange-500'}
        value={unitTypesData?.total ?? 0}
        onClick={() => onSelect('unitTypes')}
      />
    </div>
  );
};

export default UnitStats; 