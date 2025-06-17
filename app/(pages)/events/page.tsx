"use client";

import React, { useState } from 'react';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  category: 'Sports' | 'Charity' | 'Hackathon' | 'Music' | 'Workshops';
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
  {
    id: 5,
    title: "Live Music Night",
    description: "Enjoy live performances by local bands.",
    date: "2025-06-20",
    category: "Music",
  },
  {
    id: 6,
    title: "Web Development Workshop",
    description: "Learn the basics of web development in this hands-on workshop.",
    date: "2025-06-25",
    category: "Workshops",
  },
];

const EventsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory ? event.category === activeCategory : true;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(events.map((event) => event.category)));

  return (
    <div className="min-h-screen bg-black text-white px-8 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Campus Events</h1>

        {/* Search Bar */}
        <div className="mb-10">
          <div className="relative">
            <input
              type="text"
              placeholder="Search Events"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-800 text-white placeholder-gray-400 text-lg rounded-full py-4 pl-14 pr-6 border border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            />
            <svg
              className="absolute left-5 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400"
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

        {/* Categories */}
        <div className="flex space-x-6 overflow-x-auto mb-10 px-2">
          <div
            onClick={() => setActiveCategory(null)}
            className={`cursor-pointer bg-[#2a2a2a] text-white px-6 py-3 rounded-full text-lg font-medium whitespace-nowrap ${
              activeCategory === null ? "bg-blue-500" : ""
            }`}
          >
            All
          </div>
          {categories.map((category) => (
            <div
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer bg-[#2a2a2a] text-white px-6 py-3 rounded-full text-lg font-medium whitespace-nowrap ${
                activeCategory === category ? "bg-blue-500" : ""
              }`}
            >
              {category}
            </div>
          ))}
        </div>

        {/* Events */}
        <div className="grid grid-cols-2 gap-8">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-[#1f1f1f] rounded-lg px-6 py-5 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="mb-2 text-xl font-bold">{event.title}</div>
              <div className="text-sm text-gray-400">Location: UDSM Campus</div>
              <div className="text-sm text-gray-400">Date: {event.date}</div>
              <div className="text-sm text-gray-400">Time: 08:00 - 16:00 Hours</div>
              <div className="text-sm text-gray-300 mt-3">{event.description}</div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center text-gray-400 mt-10">No events found.</div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;