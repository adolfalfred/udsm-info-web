"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import Table from "../../_components/table";
import TableSkeleton from "../../_components/tableSkeleton";
import QueryError from "../../_components/queryError";
import { ICategories } from "../../types";

const Main = () => {
  const { data, isLoading, isError } = useQuery<ICategories>({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await fetch("/api/category?limit=100");
      if (!response.ok) throw new Error("Failed to fetch categories");
      return response.json();
    },
  });

  if (isLoading) return <TableSkeleton />;
  if (isError) return <QueryError />;
  if (data?.data) {
    const categories = data.data.map((cat) => ({
      id: cat.id,
      name: cat.name,
      image: cat.image || undefined,
    }));
    return <Table data={categories} title="Categories" />;
  }
  return null;
};

export default Main; 