import React from "react";
import {format} from 'date-fns'

const UpcomingEvent = ({title,date,location, organiser, time  }:{title: string, date:string, location:string, organiser:string, time:string}) => {
  return (
    <li className="flex gap-5 even:bg-[#404040]/60 rounded-xl p-3 hover:bg-[#404040]">
      <div className=" w-[90px] text-center bg-[#3fb1f7] uppercase text-base py-2 rounded-lg flex flex-col justify-center ">
        <div className="text-[12px]">{format(date,'dd')} {format(date,'MMM')}</div>
        <div className="font-extrabold text-xl">{format(date,'yyyy')}</div>
      </div>
      <div className="flex flex-col justify-around">
        <span className="font-extrabold text-/90">{title}</span>
        <div className="flex gap-2">
          <span className="flex items-center gap-1 text-sm text-white/50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
            University TZ{organiser}
          </span>
          <span className="flex items-center gap-1 text-sm text-white/50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
           {location}
          </span>
          <span className="flex items-center gap-1 text-sm text-white/50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            {time}
          </span>
        </div>
      </div>
    </li>
  );
};

export default UpcomingEvent;
