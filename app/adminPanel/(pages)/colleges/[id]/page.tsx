"use client";
import CollegeStatCard from "@/app/adminPanel/_components/collegeStatCard";
import React, { useEffect, useState } from "react";
import Main from "./main";
import { useParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import useUserQuery from "../../users/query";
import useDepartmentQuery from "../../departments/query";
import useProgrammeQuery from "../../programmes/query";
import { IDepartments, IProgrammes, IUsers } from "@/app/adminPanel/types";

const College = () => {
  const params = useParams();
  const queryClient = useQueryClient();
  const [stats, setStats] = useState({
    students: 0,
    departments: 0,
    programmes: 0,
  });

  // Check cache and fetch data if needed
  const cachedUsers = queryClient.getQueryData<IUsers>([
    "users",
    { limit: 10, page: 1, search: "" },
  ]);
  const cachedDepartments = queryClient.getQueryData<IDepartments>([
    "departments",
    { limit: 10, page: 1, search: "" },
  ]);
  const cachedProgrammes = queryClient.getQueryData<IProgrammes>([
    "programmes",
    { limit: 10, page: 1, search: "" },
  ]);

  // Fetch data if not in cache
  const { data: users } = useUserQuery("", 10, 1);
  const { data: departments } = useDepartmentQuery("", 10, 1);
  const { data: programmes } = useProgrammeQuery("", 10, 1);
  const [title, setTitle] = useState("")

  useEffect(() => {
    const userData = users?.data || cachedUsers?.data || [];
    const departmentData = departments?.data || cachedDepartments?.data || [];
    const programmeData = programmes?.data || cachedProgrammes?.data || [];

    // Calculate statistics for the specific college
    const collegeId = params.id as string;
    
    // Count students in this college
    const studentsCount = userData.filter((user) => 
      user.programme?.[0]?.programme?.department?.college?.id === collegeId
    ).length;

    // Count departments in this college
    const departmentsCount = departmentData.filter((dept) => 
      dept.collegeId === collegeId
    ).length;

    setTitle(departmentData.find((department) => department.collegeId === collegeId)?.college.name ?? "")
    // Count programmes in this college
    const programmesCount = programmeData.filter((prog) => 
      prog.department?.collegeId === collegeId
    ).length;

    setStats({
      students: studentsCount,
      departments: departmentsCount,
      programmes: programmesCount,
    });
  }, [users, departments, programmes, cachedUsers, cachedDepartments, cachedProgrammes, params.id]);

  const collegeStats = [
    {
      title: "Students",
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
            d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
          />
        </svg>
      ),
      iconBackground: "bg-[#FFD7A7]",
      value: stats.students,
    },
    {
      title: "Departments",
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
      value: stats.departments,
    },
    {
      title: "Programmes",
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
      value: stats.programmes,
    },
  ];

  return (
    <div className="w-full flex flex-col items-center overflow-auto py-10 gap-10">
      <h1 className="text-4xl font-extrabold text-start w-[94%]">{title}</h1>
      <div className="flex justify-between w-[95%] gap-10">
        {collegeStats.map((collegestat, index) => (
          <CollegeStatCard
            key={index}
            title={collegestat.title}
            icon={collegestat.icon}
            iconBackground={collegestat.iconBackground}
            value={collegestat.value}
          />
        ))}
      </div>
      <div className="w-[95%] bg-[#262626] p-5 rounded-xl">
        <Main />
      </div>
    </div>
  );
};

export default College;
