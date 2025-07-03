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
import { IEVents, ICategories } from "../../types";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"];

export default function EventAnalytics() {
  const queryClient = useQueryClient();

  // Try to get cached data first
  const cachedEvents = queryClient.getQueryData<IEVents>(["events", 1000]);
  const cachedCategories = queryClient.getQueryData<ICategories>(["categories", 1000]);

  // Fetch events
  const { data: eventData, isLoading: loadingEvents } = useQuery<IEVents>({
    queryKey: ["events", 1000],
    queryFn: async () => {
      const res = await fetch("/api/event?limit=1000");
      if (!res.ok) throw new Error("Failed to fetch events");
      return res.json();
    },
    initialData: cachedEvents,
  });

  // Fetch categories
  const { data: categoriesData, isLoading: loadingCategories } = useQuery<ICategories>({
    queryKey: ["categories", 1000],
    queryFn: async () => {
      const res = await fetch("/api/category?limit=1000");
      if (!res.ok) throw new Error("Failed to fetch categories");
      return res.json();
    },
    initialData: cachedCategories,
  });

  // Prepare chart data
  const { eventsByCategory, eventsTrends } = useMemo(() => {
    if (!eventData?.data || !categoriesData?.data) return { eventsByCategory: [], eventsTrends: [] };

    // Build a map from categoryId to categoryName
    const categoryIdToName: Record<number, string> = {};
    categoriesData.data.forEach((cat) => {
      categoryIdToName[cat.id] = cat.name;
    });

    // By Category
    const categoryCounts: Record<string, number> = {};
    eventData.data.forEach((event) => {
      event.categories.forEach((cat) => {
        const catName = categoryIdToName[cat.categoryId] || "Unknown";
        categoryCounts[catName] = (categoryCounts[catName] || 0) + 1;
      });
    });
    const eventsByCategory = Object.entries(categoryCounts).map(([name, count]) => ({
      name,
      count: Number(count),
    }));

    // By Month
    const monthCounts: Record<string, number> = {};
    eventData.data.forEach((event) => {
      const month = format(new Date(event.createdAt), "yyyy-MM");
      monthCounts[month] = (monthCounts[month] || 0) + 1;
    });
    const eventsTrends = Object.entries(monthCounts)
      .map(([month, count]) => ({ month, count: Number(count) }))
      .sort((a, b) => a.month.localeCompare(b.month));

    return { eventsByCategory, eventsTrends };
  }, [eventData, categoriesData]);

  if (loadingEvents || loadingCategories) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4 w-full bg-[#262626] rounded-2xl">
      <Tabs>
        <Tab value="byCategory" title="By Category">
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={eventsByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent! * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {eventsByCategory.map((entry, index) => (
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
            <BarChart data={eventsTrends} maxBarSize={40}>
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
              <Bar dataKey="count" fill="#0088FE" name="Event Count" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Tab>
      </Tabs>
    </div>
  );
} 