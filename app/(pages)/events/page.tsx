'use client';
import React, { useState } from 'react';
import EventCard from '@/app/components/EventCard';
import { IEvents, Event } from '@/app/(pages)/types';
import { useQuery } from '@tanstack/react-query';
import WebModal from '@/app/components/WebModal';

const fetchEvents = async (): Promise<IEvents> => {
  const response = await fetch('/api/event');
  if (!response.ok) throw new Error('Failed to fetch events');
  return response.json();
};

const EventsPage: React.FC = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const events = data?.data || [];
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Extract categories from events
  const categories = Array.from(new Set(events.flatMap(ev => ev.categories?.map(c => c.category.name) || [])));

  // Filter events by search and category
  const filteredEvents = events.filter((event: Event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory ? (event.categories?.some(c => c.category.name === activeCategory)) : true;
    return matchesSearch && matchesCategory;
  });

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
              className="w-full bg-[#23272b] text-[#e1e8ed] placeholder-[#657786] text-lg rounded-full py-3 pl-6 pr-16 border border-[#23272b] focus:outline-none focus:border-[#1da1f2] focus:ring-2 focus:ring-[#1da1f2] shadow-lg transition"
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-[#1da1f2] hover:bg-[#1a8cd8] text-white rounded-full px-4 py-2 font-semibold shadow transition text-sm"
              onClick={() => {}}
              tabIndex={-1}
            >
              Search
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex space-x-3 overflow-x-auto mb-10 px-2 w-full max-w-4xl">
          <div
            onClick={() => setActiveCategory(null)}
            className={`cursor-pointer px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition-all duration-150 ${
              activeCategory === null
                ? 'bg-[#1da1f2] text-white border-[#1da1f2] shadow-md'
                : 'bg-[#23272b] text-[#e1e8ed] border-[#23272b] hover:bg-[#23272b]/80 hover:text-white'
            }`}
          >
            All
          </div>
          {categories.map((category) => (
            <div
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition-all duration-150 ${
                activeCategory === category
                  ? 'bg-[#1da1f2] text-white border-[#1da1f2] shadow-md'
                  : 'bg-[#23272b] text-[#e1e8ed] border-[#23272b] hover:bg-[#23272b]/80 hover:text-white'
              }`}
            >
              {category}
            </div>
          ))}
        </div>

        {/* Events */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          {isLoading ? (
            <div className="text-center text-gray-400 col-span-full">Loading events...</div>
          ) : error ? (
            <div className="text-center text-red-500 col-span-full">{(error as Error).message}</div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center text-[#657786] mt-10 col-span-full">No events found.</div>
          ) : (
            filteredEvents.map((event: Event) => (
              <EventCard key={event.id} event={event} onViewDetails={(event) => { setSelectedEvent(event); setIsModalOpen(true); }} />
            ))
          )}
        </div>
      </div>

      {isModalOpen && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}>
          <div className="bg-[#23272b] rounded-2xl shadow-2xl p-8 max-w-lg w-full relative" onClick={e => e.stopPropagation()}>
            <button className="absolute top-4 right-4 text-white text-2xl" onClick={() => setIsModalOpen(false)}>&times;</button>
            {selectedEvent.media && Object.values(selectedEvent.media).length > 0 && (
              <img src={Object.values(selectedEvent.media)[0].url} alt={selectedEvent.title} className="w-full h-48 object-cover object-center rounded-xl mb-4" />
            )}
            <h2 className="text-2xl font-bold mb-2 text-white">{selectedEvent.title}</h2>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs bg-blue-700 text-white px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide">
                {selectedEvent.date ? new Date(selectedEvent.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
              </span>
              {selectedEvent.startTime && (
                <span className="text-xs bg-gray-700 text-white px-2 py-0.5 rounded-full font-semibold">
                  {selectedEvent.startTime ? new Date(`1970-01-01T${selectedEvent.startTime}`).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }) : ''}
                  {selectedEvent.endTime ? ` - ${new Date(`1970-01-01T${selectedEvent.endTime}`).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}` : ''}
                </span>
              )}
            </div>
            <div className="text-xs text-gray-400 mb-2 flex items-center gap-1">
              <svg className="w-3 h-3 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {selectedEvent.location}
            </div>
            <div className="mb-2 flex flex-wrap items-center">
              {selectedEvent.categories?.map((c, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-blue-900/60 text-white font-bold rounded-full text-[10px] mr-1 mb-1 inline-block">{c.category.name}</span>
              ))}
            </div>
            <p className="text-gray-300 text-base mb-2 whitespace-pre-line">{selectedEvent.content}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsPage;
