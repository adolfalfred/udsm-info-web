import { useQuery } from "@tanstack/react-query";
import { IUsers } from "../../types";

const useUserQuery = (search: string, limit: number, page: number) => {
  return useQuery<IUsers>({
    queryKey: ["users", { search, limit, page }],
    queryFn: async () => {
      const response = await fetch(
        `/api/user?s=${search}&limit=${limit}&page=${page}`,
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

export default useUserQuery;
