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
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] flex flex-col items-center p-8 w-full">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10 w-full max-w-4xl">
          <div className="flex items-center space-x-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCgIu2DQmClKMmSWPrwtrvcb3IO4yVqIeWJQ&s"
              alt="Avatar"
              className="w-10 h-10 rounded-full border-2 border-[#1da1f2] shadow-lg object-cover"
            />
            <h1 className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-[#1da1f2] to-[#657786] bg-clip-text text-transparent drop-shadow-lg">CAMPUS EVENTS</h1>
          </div>
          <svg className="h-8 w-8 text-[#1da1f2] drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h12M6 12h12M6 18h12" />
          </svg>
        </header>

        {/* Search Bar */}
        <div className="mb-10 w-full max-w-4xl">
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search Events"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#23272b] text-[#e1e8ed] placeholder-[#657786] text-lg rounded-full py-4 pl-14 pr-16 border border-[#23272b] focus:outline-none focus:border-[#1da1f2] focus:ring-2 focus:ring-[#1da1f2] shadow-lg transition"
            />
            <span className="absolute left-5 top-1/2 transform -translate-y-1/2">
              <svg className="h-6 w-6 text-[#1da1f2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65z" />
              </svg>
            </span>
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-[#1da1f2] hover:bg-[#1a8cd8] text-white rounded-full px-4 py-2 font-semibold shadow transition"
              onClick={() => {}}
              tabIndex={-1}
            >
              Search
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex space-x-6 overflow-x-auto mb-10 px-2 w-full max-w-4xl">
          <div
            onClick={() => setActiveCategory(null)}
            className={`cursor-pointer bg-[#23272b] text-[#e1e8ed] px-6 py-3 rounded-full text-lg font-medium whitespace-nowrap ${
              activeCategory === null ? "bg-[#1da1f2] text-white" : ""
            }`}
          >
            All
          </div>
          {categories.map((category) => (
            <div
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer bg-[#23272b] text-[#e1e8ed] px-6 py-3 rounded-full text-lg font-medium whitespace-nowrap ${
                activeCategory === category ? "bg-[#1da1f2] text-white" : ""
              }`}
            >
              {category}
            </div>
          ))}
        </div>

        {/* Events */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-[#23272b] rounded-2xl px-8 py-6 shadow-lg border border-[#23272b] hover:border-[#1da1f2] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="mb-2 text-2xl font-bold text-[#e1e8ed] flex items-center gap-2">
                  <span>{event.title}</span>
                  <span className="text-xs bg-[#1da1f2] text-white px-2 py-1 rounded-full font-semibold ml-2">{event.category}</span>
                </div>
                <div className="text-sm text-[#657786] mb-1">Location: UDSM Campus</div>
                <div className="text-sm text-[#657786] mb-1">Date: {event.date}</div>
                <div className="text-sm text-[#657786] mb-1">Time: 08:00 - 16:00 Hours</div>
                <div className="text-base text-[#b0b8bf] mt-3">{event.description}</div>
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center text-[#657786] mt-10">No events found.</div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;