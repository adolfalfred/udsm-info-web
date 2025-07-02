import React from "react";
import { EventData } from "./main";
import { format } from "date-fns";
import ImageSlider from "@/app/adminPanel/_components/imageSlider";

const EventDetails = ({ eventDetails }: { eventDetails: EventData }) => {
  return (
    <div className="p-5 flex justify-between h-full">
      <div className="w-[73%]">
        <div className="w-full h-[40vh]">
          <ImageSlider media={eventDetails.media} />
        </div>
        <div className="flex justify-between items-center py-3">
          <h1 className="text-[40px] font-bold ">{eventDetails.title}</h1>
          <div>
            <ul className="flex gap-2 font-bold">
              {eventDetails.categories.map((category) => (
                <li
                  className="border-1 border-white/30 rounded-full text-white text-sm px-4 py-1 bg-[#404040] cursor-pointer"
                  key={category.categoryId}
                >
                  {category.category.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col justify-between">
          <p className="text-white/70 text-lg">{eventDetails.content}</p>
        </div>
      </div>
      <div className="w-[25%] ml-5 border-1 border-white/20 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-4">Event Details</h2>
          <ul className="flex flex-col gap-4">
            <li className="flex gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-7 pt-[2px]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z"
                />
              </svg>
              <div className="flex flex-col gap-1">
                <span className="text-bold text-white font-bold text-lg">
                  Date
                </span>
                <span className="text-white/60 text-sm">
                  {format(eventDetails.date, "dd/MM/yyyy")}
                </span>
              </div>
            </li>
            <li className="flex gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              <div className="flex flex-col gap-1">
                <span className="text-bold text-white font-bold text-lg">
                  Time
                </span>
                <span className="text-white/60 text-sm">
                  Time not specified
                </span>
              </div>
            </li>
            <li className="flex gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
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
              <div className="flex flex-col gap-1">
                <span className="text-bold text-white font-bold text-lg">
                  Location
                </span>
                <span className="text-white/60 text-sm">
                  {eventDetails.location}
                </span>
              </div>
            </li>
            <li className="flex gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-user-round-icon lucide-user-round"
              >
                <circle cx="12" cy="8" r="5" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
              <div className="flex flex-col gap-1">
                <span className="text-bold text-white font-bold text-lg">
                  Organizers
                </span>
                <span className="text-white/60 text-sm">
                  Organizer information not available
                </span>
              </div>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-2 justify-between text-sm text-white/50 ">
          <span>Event ID: {eventDetails.id}</span>
          <span>
            Posted On: {format(eventDetails.createdAt, "dd/MM/yyyy")} at{" "}
            {format(eventDetails.createdAt, "hh:mm")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
