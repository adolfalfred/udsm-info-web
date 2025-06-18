'use client'
import React from 'react'
import useEventsQuery from './query';
import Table from '../../_components/table';
import { format } from 'date-fns';

const Main = () => {
    const [search, setSearch] = React.useState("");
    const [limit, setLimit] = React.useState(10);
    const [page, setPage] = React.useState(1);
    const {data, isLoading, isError} = useEventsQuery(search, limit, page);

    if (data?.data !== undefined) {
        const Events = data.data.map((Event:any) => ({
          id: Event.id,
          name: Event.title,
          location: Event.location,
          date: format(Event.date, 'dd/MM/yyyy'),
          time: format(Event.date, 'HH:mm'),
          posted: format(Event.createdAt, 'yyyy-MM-dd, HH:mm'),
          organizer: 0,
        }));
        return <Table data={Events} title="Events" />;
      }
}

export default Main