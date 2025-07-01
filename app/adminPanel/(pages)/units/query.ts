import { useQuery } from "@tanstack/react-query";
import { IUnits } from "../../types";

const fetchUnits = async (search: string, limit: number, page: number) => {
  const params = new URLSearchParams({
    s: search,
    limit: limit.toString(),
    page: page.toString(),
  });
  const res = await fetch(`/api/unit?${params}`);
  if (!res.ok) throw new Error("Failed to fetch units");
  return res.json();
};

export default function useUnitQuery(search: string, limit: number, page: number) {
  return useQuery<IUnits>({
    queryKey: ["units", search, limit, page],
    queryFn: () => fetchUnits(search, limit, page),
  });
} 