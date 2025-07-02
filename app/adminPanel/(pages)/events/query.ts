import { useQuery } from "@tanstack/react-query";
import { IEVents } from "../../types";

const useEventsQuery = (search: string, limit:number, page: number) => {
    return useQuery<IEVents>({
        queryKey: ["events", { search, limit, page }],
        queryFn: async () => {
        const response = await fetch(
            `/api/event?s=${search}&limit=${limit}&page=${page}`,
            {
            credentials: "include",
            }
        );
    
        if (!response.ok) {
            throw new Error("Failed to fetch Events");
        }
    
        return response.json();
        },
    });
}

export default useEventsQuery;