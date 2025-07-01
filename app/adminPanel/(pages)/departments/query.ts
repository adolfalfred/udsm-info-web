import { useQuery } from "@tanstack/react-query";
import { IDepartments } from "../../types";

const useDepartmentQuery = (search: string, limit: number, page: number) => {
  return useQuery<IDepartments>({
    queryKey: ["departments", { search, limit, page }],
    queryFn: async () => {
      const response = await fetch(
        `/api/department?s=${search}&limit=${limit}&page=${page}`,
        {
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch Departments");
      }

      return response.json();
    },
  });
};

export default useDepartmentQuery