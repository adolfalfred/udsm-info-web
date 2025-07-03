import { useQuery } from "@tanstack/react-query";
import { IProgrammes } from "../../types";

const useProgrammeQuery = (search: string, limit: number, page: number) => {
  return useQuery<IProgrammes>({
    queryKey: ["programmes", { search, limit, page }],
    queryFn: async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_PATH}/programme?s=${search}&limit=${limit}&page=${page}`,
        {
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to Fetch Programmes");
      }

      return response.json();
    },
  });
};

export default useProgrammeQuery