import { useQuery } from "@tanstack/react-query";

const useCollegeQuery = (search: string, limit: number, page: number) => {
  return useQuery({
    queryKey: ["colleges", { search, limit, page }],
    queryFn: async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_PATH}/college?s=${search}&limit=${limit}&page=${page}`,
        {
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch colleges");
      }

      return response.json();
    },
  });
};

export default useCollegeQuery;
