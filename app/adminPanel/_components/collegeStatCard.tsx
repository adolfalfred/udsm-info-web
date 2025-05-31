import React, { ReactNode } from "react";

const CollegeStatCard = ({
  title,
  icon,
  iconBackground,
  value,
  percentage,
}: {
  title: string;
  icon: ReactNode;
  iconBackground: string;
  value: string | number;
  percentage: number;
}) => {
  return (
    <div className="bg-[#262626] p-5 rounded-xl flex flex-col gap-1 w-full hover:bg-[#404040]">
      <div className="flex justify-between">
        <span className="text-xl font-bold text-white/80">{title}</span>
        <div className={`${iconBackground} rounded-full p-3`}>{icon}</div>
      </div>
      <div className="font-extrabold text-3xl">{value.toLocaleString()}</div>
      <div className="font-bold pt-2 text-white/60">
        <span className="text-green-700">{percentage}%</span>
        <span> Vs last Month</span>
      </div>
    </div>
  );
};

export default CollegeStatCard;
