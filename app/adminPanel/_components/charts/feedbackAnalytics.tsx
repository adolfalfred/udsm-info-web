"use client";
import { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Tabs, Tab } from "@heroui/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { IFeedbacks, IFeedbackTypes } from "../../types";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"];

export default function FeedbackAnalytics() {
  const queryClient = useQueryClient();

  // Try to get cached data first
  const cachedFeedback = queryClient.getQueryData<IFeedbacks>(["feedback", 1000]);
  const cachedTypes = queryClient.getQueryData<IFeedbackTypes>(["feedbacktype", 1000]);

  // Fetch feedbacks
  const { data: feedbackData, isLoading: loadingFeedback } = useQuery<IFeedbacks>({
    queryKey: ["feedback", 1000],
    queryFn: async () => {
      const res = await fetch("/api/feedback?limit=1000");
      if (!res.ok) throw new Error("Failed to fetch feedback");
      return res.json();
    },
    initialData: cachedFeedback,
  });

  // Fetch feedback types
  const { data: typesData, isLoading: loadingTypes } = useQuery<IFeedbackTypes>({
    queryKey: ["feedbacktype", 1000],
    queryFn: async () => {
      const res = await fetch("/api/feedbacktype?limit=1000");
      if (!res.ok) throw new Error("Failed to fetch feedback types");
      return res.json();
    },
    initialData: cachedTypes,
  });

  // Prepare chart data
  const { feedbackByType, feedbackTrends } = useMemo(() => {
    if (!feedbackData?.data || !typesData?.data) return { feedbackByType: [], feedbackTrends: [] };

    // Build a map from typeId to typeName
    const typeIdToName: Record<string, string> = {};
    typesData.data.forEach((type) => {
      typeIdToName[type.name] = type.name;
    });

    // By Type
    const typeCounts: Record<string, number> = {};
    feedbackData.data.forEach((feedback) => {
      const typeName = typeIdToName[feedback.typeId] || "Unknown";
      typeCounts[typeName] = (typeCounts[typeName] || 0) + 1;
    });
    const feedbackByType = Object.entries(typeCounts).map(([name, count]) => ({
      name,
      count: Number(count),
    }));

    // By Month
    const monthCounts: Record<string, number> = {};
    feedbackData.data.forEach((feedback) => {
      const month = format(new Date(feedback.createdAt), "yyyy-MM");
      monthCounts[month] = (monthCounts[month] || 0) + 1;
    });
    const feedbackTrends = Object.entries(monthCounts)
      .map(([month, count]) => ({ month, count: Number(count) }))
      .sort((a, b) => a.month.localeCompare(b.month));

    // Debug logs
    // console.log("feedbackByType", feedbackByType);
    // console.log("feedbackTrends", feedbackTrends);

    return { feedbackByType, feedbackTrends };
  }, [feedbackData, typesData]);

  if (loadingFeedback || loadingTypes) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4 w-full bg-[#262626] rounded-2xl">
      <Tabs>
        <Tab value="byType" title="By Type">
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={feedbackByType}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent! * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {feedbackByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{
                  backgroundColor: "#ffffff",
                  fontSize: 13,
                  fontWeight: "bolder",
                  borderRadius: 5,
                  border: "none",
                  boxShadow: "none",
                }}/>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Tab>
        <Tab value="trends" title="Trends">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={feedbackTrends} maxBarSize={40}>
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip contentStyle={{
                  backgroundColor: "#404040",
                  fontSize: 13,
                  fontWeight: "bolder",
                  borderRadius: 5,
                  border: "none",
                  boxShadow: "none",
                }}
                cursor={{ fill: "transparent" }}/>
              <Legend />
              <Bar dataKey="count" fill="#FF6B6B" name="Feedback Count" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Tab>
      </Tabs>
    </div>
  );
} 