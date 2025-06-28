"use client";
import React, { useEffect, useState } from "react";
import useEventsQuery from "./query";
import Table from "../../_components/table";
import { format } from "date-fns";
import QueryError from "../../_components/queryError";
import TableSkeleton from "../../_components/tableSkeleton";

const Main = () => {
  const [search, setSearch] = React.useState("");
  const [limit, setLimit] = React.useState(10);
  const [page, setPage] = React.useState(1);
  const { data, isLoading, isError } = useEventsQuery(search, limit, page);
  const [modifiedEvents, setmodifiedEvents] = useState([])

  useEffect(() => {
    if (data && data.data !== undefined) {
      setmodifiedEvents(data.data.map((Event: any) => ({
        id: Event.id,
        name: Event.title,
        location: Event.location,
        date: format(Event.date, "dd/MM/yyyy"),
        time: format(Event.date, "HH:mm"),
        posted: format(Event.createdAt, "yyyy-MM-dd, HH:mm"),
        organizer: 0,
      })));
    }
  },[data]);
  if(data && modifiedEvents.length > 0)return <Table data={modifiedEvents} title="Events" />;
  if (isLoading) return <TableSkeleton />;
  if (isError) return <QueryError />;
};

export default Main;
