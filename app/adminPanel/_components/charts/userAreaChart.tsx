"use client";
import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import useUserQuery from "../../(pages)/users/query";
import { User } from "../../types";
import { format } from "date-fns";

interface AreaChartData {
  month: string;
  registrations: number;
}

export default function UserAreaChart() {
  const [data, setData] = useState<AreaChartData[]>([]);
  const { data: users, isLoading } = useUserQuery("", 1000, 1); // Fetch a large number for analytics

  useEffect(() => {
    if (users && users.data) {
      // Aggregate registrations by day
      const counts: Record<string, number> = {};
      users.data.forEach((user: User) => {
        const day = format(new Date(user.createdAt), "yyyy-MM-dd");
        counts[day] = (counts[day] || 0) + 1;
      });
      // Convert to array and sort by day
      const chartData = Object.entries(counts)
        .map(([day, registrations]) => ({ month: day, registrations }))
        .sort((a, b) => a.month.localeCompare(b.month));
      setData(chartData);
    }
  }, [users]);

  return (
    <div className="p-4 w-[35%] bg-[#262626] rounded-2xl">
      <h3 className="text-lg font-bold mb-4 text-white">User Registrations Per Day</h3>
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3fb1f7" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3fb1f7" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fontSize: 13, fill: '#fff' }} />
          <YAxis tick={{ fontSize: 13, fill: '#fff' }} allowDecimals={false} />
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <Tooltip contentStyle={{ backgroundColor: "#404040", fontSize: 13, fontWeight: "bolder", borderRadius: 5, border: "none", boxShadow: "none", color: '#fff' }} />
          <Area type="monotone" dataKey="registrations" stroke="#3fb1f7" fillOpacity={1} fill="url(#colorReg)" name="Registrations" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
} 