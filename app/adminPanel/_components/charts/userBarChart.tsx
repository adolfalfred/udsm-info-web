"use client";
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Tabs, Tab } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { IUsers, User } from "../../types";
import useUserQuery from "../../(pages)/users/query";


export default function UserBarCharts() {
  const queryClient = useQueryClient();
  const [User, setUsers] = useState<{ code: string, students: number }[]>([]);
  const [deptUsers, setdeptUsers] = useState<{ code: string, students: number }[]>([])

  function getCollegeStudentCounts(data: User[]) {
    // Create an object to store counts of students per college code
    const collegeCounts = data.reduce((acc: Record<string, number>, student) => {
      // Get the college code from the first programme (assuming one programme per student)
      const collegeCode = student.programme[0]?.programme.department.college.code;
      if (collegeCode) {
        acc[collegeCode] = (acc[collegeCode] || 0) + 1;
      }
      return acc;
    }, {});
  
    // Map the counts object to the desired array format
    return Object.keys(collegeCounts).map(code => ({
      code,
      students: collegeCounts[code]
    }));
  }
  function getDepartmentStudentCounts(data: User[]) {
    // Create an object to store counts of students per college code
    const departmentCounts = data.reduce((acc: Record<string, number>, student) => {
      // Get the college code from the first programme (assuming one programme per student)
      const departmentCode = student.programme[0]?.programme.department.code
      if (departmentCode) {
        acc[departmentCode] = (acc[departmentCode] || 0) + 1;
      }
      return acc;
    }, {});
  
    // Map the counts object to the desired array format
    return Object.keys(departmentCounts).map(code => ({
      code,
      students: departmentCounts[code]
    }));
  }

  useEffect(() => {
    const cachedUsers = queryClient.getQueryData<IUsers>([
      "users",
      { limit: 10, page: 1, search: "" },
    ]);
    if (cachedUsers) {
      setdeptUsers(getDepartmentStudentCounts(cachedUsers.data))
        setUsers(getCollegeStudentCounts(cachedUsers.data));
      }
    },[queryClient]);

  const {data:Users , isLoading, isError} = useUserQuery("",10,1);

  useEffect(() => {
    if(Users){
      setdeptUsers(getDepartmentStudentCounts(Users.data))
        setUsers(getCollegeStudentCounts(Users.data))
    }
  },[Users])

  return (
    <div className="p-4 w-[35%] bg-[#262626] rounded-2xl">
      <Tabs>
        <Tab value="college" title="By College">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={User} maxBarSize={40}>
              <XAxis dataKey="code" tick={{fontSize: 13}} />
              <YAxis tick={{fontSize: 13}}/>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#404040",
                  fontSize: 13,
                  fontWeight: "bolder",
                  borderRadius: 5,
                  border: "none",
                  boxShadow: "none",
                }}
                cursor={{ fill: "transparent" }}
              />
              <Legend />
              <Bar
                dataKey="students"
                fill="#3fb1f7"
                name="Students"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Tab>

        <Tab value="department" title="By Department">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={deptUsers} maxBarSize={40}>
              <XAxis dataKey="code" tick={{fontSize: 13}} />
              <YAxis tick={{fontSize: 13}} />
              <Tooltip contentStyle={{
                  backgroundColor: "#404040",
                  fontSize: 13,
                  fontWeight: "bolder",
                  borderRadius: 5,
                  border: "none",
                  boxShadow: "none",
                }}
                cursor={{fill: "transparent"}}/>
              <Legend />
              <Bar
                dataKey="students"
                fill="#3fb1f7"
                name="students"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Tab>
      </Tabs>
    </div>
  );
}
