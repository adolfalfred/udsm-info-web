"use client";
import React from "react";
import useCollegeQuery from "../colleges/query";
import CollegeStatCard from "../../_components/collegeStatCard";
import useDepartmentQuery from "../departments/query";
import useProgrammeQuery from "../programmes/query";
import { title } from "process";
import useUserQuery from "../users/query";
import CollegeStatCardSkeleton from "../../_components/skeletons/collegeStatCardSkeleton";

const AnalyticsDetails = () => {
  const { data: college, isLoading, isError } = useCollegeQuery("", 10, 1);
  const { data: departments } = useDepartmentQuery("", 10, 1);
  const { data: programmes } = useProgrammeQuery("", 10, 1);
  const { data: students } = useUserQuery("", 10, 1);
  const analyticsData = [
    {
      ...college,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="black"
          className="size-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z"
          />
        </svg>
      ),
      iconBackground: "bg-[#EAD5FF]",
      title: "Colleges",
    },
    {
      ...departments,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="black"
          className="size-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z"
          />
        </svg>
      ),
      iconBackground: "bg-[#A4F4CF]",
      title: "Departments",
    },
    {
      ...programmes,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="black"
          className="size-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
          />
        </svg>
      ),
      iconBackground: "bg-[#EAD5FF]",
      title: "Programmes",
    },
    {
      ...students,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="black"
          className="size-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
          />
        </svg>
      ),
      iconBackground: "bg-[#3fB1F7]",
      title: "Students",
    },
  ];
  return (
    <>
      {isLoading && Array.from({length: 4}).map((_,index)=> <CollegeStatCardSkeleton key={index}/>)}
      {isError && <div>Error loading data</div>}
      {college &&
        departments &&
        programmes &&
        analyticsData.map((analyticData, index) => (
          <CollegeStatCard
            title={analyticData.title}
            icon={analyticData.icon}
            iconBackground={analyticData.iconBackground}
            key={index}
            value={analyticData.total}
          />
        ))}
    </>
  );
};

export default AnalyticsDetails;
