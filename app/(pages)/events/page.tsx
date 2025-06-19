'use client';
import React, { useState } from 'react';
import EventCard from '@/app/components/EventCard';
import { IEvents, Event } from '@/app/(pages)/types';
import { useQuery } from '@tanstack/react-query';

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

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  // Close modal when clicking outside the modal content
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  // Helper to format date
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };

  if (isLoading) return <div className="w-full flex justify-center items-center h-96 text-gray-400 text-lg">Loading events...</div>;
  if (error) return <div className="w-full flex justify-center items-center h-96 text-red-500 text-lg">{(error as Error).message}</div>;

  const events = data?.data || [];

  return (
    <div className="px-8 py-8 w-full" style={{ minHeight: '80vh' }}>
      <h1 className="text-3xl font-bold mb-8 text-white text-center">Upcoming Events</h1>
      {events.length === 0 ? (
        <div className="text-center text-gray-400">No events found.</div>
      ) : (
        <div
          className="grid gap-8 justify-center"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}
        >
          {events.map((event: Event) => (
            <EventCard key={event.id} event={event} onViewDetails={handleViewDetails} />
          ))}
        </div>
      )}

      {/* Modal for event details */}
      {isModalOpen && selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={handleBackdropClick}
        >
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl max-w-lg w-full p-0 relative text-white border border-gray-700 overflow-hidden animate-fadeIn">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl font-bold focus:outline-none z-10"
              onClick={closeModal}
              aria-label="Close"
              tabIndex={0}
            >
              &times;
            </button>
            {selectedEvent.media && Object.values(selectedEvent.media).length > 0 && (
              <img
                src={Object.values(selectedEvent.media)[0].url}
                alt={selectedEvent.title}
                className="w-full h-56 object-cover object-center rounded-t-3xl"
              />
            )}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">{selectedEvent.title}</h2>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs bg-blue-700 text-white px-2 py-1 rounded-full font-semibold uppercase tracking-wide">
                  Posted on {formatDate(selectedEvent.date)}
                </span>
                {selectedEvent.startTime && (
                  <span className="text-xs bg-gray-700 text-white px-2 py-1 rounded-full font-semibold">
                    {selectedEvent.startTime}
                    {selectedEvent.endTime ? ` - ${selectedEvent.endTime}` : ''}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span className="text-xs text-blue-200 font-semibold">{selectedEvent.location}</span>
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {selectedEvent.categories?.map((c, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-blue-900/60 text-white font-bold rounded-full text-[10px] mr-1 mb-1 inline-block"
                  >
                    {c.category.name}
                  </span>
                ))}
              </div>
              <p className="text-gray-200 text-sm whitespace-pre-line mb-2">{selectedEvent.content}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsPage;
