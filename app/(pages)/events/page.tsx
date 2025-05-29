"use client"; // Added for completeness since we might add interactivity later

import React from 'react';
//import { useRouter } from 'next/navigation'; // Already added previously for the back button

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  category: 'Sports' | 'Charity' | 'Hackathon';
}

const events: Event[] = [
  {
    id: 1,
    title: "Inter-College Football Final",
    description: "Come support your team in the grand finale!",
    date: "2025-06-10",
    category: "Sports",
  },
  {
    id: 2,
    title: "Blood Donation Drive",
    description: "Save lives by donating blood at the UDSM clinic.",
    date: "2025-06-12",
    category: "Charity",
  },
  {
    id: 3,
    title: "UDSM Hackathon 2025",
    description: "48-hour coding challenge focused on solving campus issues.",
    date: "2025-07-01",
    category: "Hackathon",
  },
  {
    id: 4,
    title: "Basketball Tournament",
    description: "Register now to compete in our annual basketball event.",
    date: "2025-06-18",
    category: "Sports",
  },
];

const groupedEvents = events.reduce((groups, event) => {
  (groups[event.category] ||= []).push(event);
  return groups;
}, {} as Record<string, Event[]>);

const EventsPage: React.FC = () => {
  //const router = useRouter(); // Already present from previous changes

  return (
    <div className="min-h-screen bg-black text-white px-4 py-6">
    

      <h1 className="text-2xl font-bold mb-4 text-center">Campus Events</h1>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search Events"
            className="w-full bg-gray-800 text-white placeholder-gray-400 text-sm rounded-full py-3 pl-12 pr-4 border border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          <svg
            className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65z"
            />
          </svg>
        </div>
      </div>

      <div className="flex space-x-4 overflow-x-auto mb-6 px-1">
        {Object.keys(groupedEvents).map((category) => (
          <div
            key={category}
            className="bg-[#2a2a2a] text-white px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap"
          >
            {category}
          </div>
        ))}
      </div>

      {Object.entries(groupedEvents).map(([category, events]) => (
        <div key={category} className="mb-8">
          <div className="space-y-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-[#1f1f1f] rounded-lg px-4 py-3"
              >
                <div className="mb-1 text-base font-bold">{event.title}</div>
                <div className="text-sm text-gray-400">Location: UDSM Campus</div>
                <div className="text-sm text-gray-400">Date: {event.date}</div>
                <div className="text-sm text-gray-400">Time: 08:00 - 16:00 Hours</div>
                <div className="text-sm text-gray-300 mt-2">{event.description}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventsPage;