"use client";
import React, { useEffect, useState } from "react";
import useEventsQuery from "./query";
import Table from "../../_components/table";
import { format } from "date-fns";
import QueryError from "../../_components/queryError";
import TableSkeleton from "../../_components/tableSkeleton";

const Main = () => {
  const { data, isLoading, isError } = useEventsQuery("", 10, 1);
  const [modifiedEvents, setmodifiedEvents] = useState<
    {
      id: string;
      name: string;
      location: string;
      date: string;
      time: string;
      posted: string;
      organizer: number;
    }[]
  >([]);

  useEffect(() => {
    if (data && data.data !== undefined) {
      setmodifiedEvents(
        data.data.map((Event) => ({
          id: Event.id,
          name: Event.title,
          location: Event.location,
          date: format(Event.date, "dd/MM/yyyy"),
          time: format(Event.date, "HH:mm"),
          posted: format(Event.createdAt, "yyyy-MM-dd, HH:mm"),
          organizer: 0,
        }))
      );
    }
  }, [data]);
  if (data && modifiedEvents.length > 0)
    return <Table data={modifiedEvents} title="Events" />;
  if (isLoading) return <TableSkeleton />;
  if (isError) return <QueryError />;
};

export default Main;
