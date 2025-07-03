import { useQuery } from "@tanstack/react-query";
import { EventData } from "./main";
import { Event } from "@/app/adminPanel/types";

const useEventQuery = (id:string, eventData: EventData | undefined) => {
    return useQuery<Event>({
        queryKey: ["event", id],
        enabled: eventData === undefined,
        queryFn: async () => {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_PATH}/event/${id}`, {
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error("Failed to fetch Event");
            }

            return response.json();
        }
    })
}

export default useEventQuery;