"use client";
import { CategoryElement, IEVents, Media } from "@/app/adminPanel/types";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import EventDetails from "./eventDetails";
import useEventQuery from "./query";

export interface EventData {
  id: string;
  title: string;
  location: string;
  content: string;
  date: string;
  startTime: string | null;
  endTime: string | null;
  createdAt: string;
  updatedAt: Date;
  categories: CategoryElement[]
  media: Media
}

const Main = () => {
  const queryClient = useQueryClient();
  const params = useParams();
  const [eventData, setEventData] = useState<EventData>();

  useEffect(() => {
    const cachedEvents = queryClient.getQueryData<IEVents>([
      "events",
      { limit: 10, page: 1, search: "" },
    ]);
    if (cachedEvents) {
      const foundUser = cachedEvents.data.find(
        (event) => event.id === params.id
      );
      if (foundUser) {
        const eventObj = {
          id: foundUser.id,
          title: foundUser.title,
          location: foundUser.location,
          content: foundUser.content,
          date: foundUser.date.toString(),
          startTime: foundUser.startTime,
          endTime: foundUser.endTime,
          createdAt: foundUser.createdAt.toString(),
          updatedAt: foundUser.updatedAt,
          categories: foundUser.categories,
          media: foundUser.media
        };
        setEventData(eventObj);
      }
    }
  }, [queryClient, params.id]);

  const {data:Event , isLoading, isError} = useEventQuery(params.id as string, eventData);

  useEffect(() => {
    if(Event){
        const EventObject = {
          id: Event.id,
          title: Event.title,
          location: Event.location,
          content: Event.content,
          date: Event.date.toString(),
          startTime: Event.startTime,
          endTime: Event.endTime,
          createdAt: Event.createdAt.toString(),
          updatedAt: Event.updatedAt,
          categories: Event.categories,
          media: Event.media
        };

        setEventData(EventObject)
    }
  },[Event])
  return <>{eventData && <EventDetails eventDetails={eventData} />}</>;
};

export default Main;
