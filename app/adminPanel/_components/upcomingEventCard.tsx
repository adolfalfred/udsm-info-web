'use client'
import React from "react";
import UpcomingEvent from "./upcomingEvent";
import useEventsQuery from "../(pages)/events/query";

const UpcomingEventCard = () => {
    const {data:Events, isLoading, isError} = useEventsQuery("", 5, 1);
  return (
    <div className="bg-[#262626] w-[40%] text-xl p-5 rounded-xl">
      <div> 
        <span>Upcoming Events</span>
      </div>
      <ul className="flex flex-col gap-1 mt-5">
        {isLoading && <div>Loading...</div>}
        {isError && <div>Error loading events</div>}
        {Events?.data?.map((event:any, index: number) => (
          <UpcomingEvent key={index} title={event.title} organiser="" date={event.date.slice(0,10)} time={event.date.slice(12,16)} location={event.location}/>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingEventCard;
