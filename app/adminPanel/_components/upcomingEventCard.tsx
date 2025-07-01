'use client'
import React from "react";
import UpcomingEvent from "./upcomingEvent";
import useEventsQuery from "../(pages)/events/query";
import UpcomingEventSkeleton from "./skeletons/upcomingEventSkeleton";

const UpcomingEventCard = () => {
    const {data:Events, isLoading, isError} = useEventsQuery("", 5, 1);
  return (
    <div className="bg-[#262626] w-[30%] text-xl p-5 rounded-xl">
      <div className="font-extrabold text-white/80"> 
        <span>Upcoming Events</span>
      </div>
      <ul className="flex flex-col gap-1 mt-5">
        {isLoading && Array.from({length: 5}).map((_,index) => <UpcomingEventSkeleton key={index}/>)}
        {isError && <div>Error loading events</div>}
        {Events?.data?.map((event, index: number) => (
          <UpcomingEvent key={index} title={event.title} organiser="" date={event.date.toString().slice(0,10)} time={event.date.toString().slice(12,16)} location={event.location}/>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingEventCard;
