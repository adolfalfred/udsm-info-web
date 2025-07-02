import { Event } from '@/app/(pages)/types';
import Image from 'next/image';

interface EventCardProps {
  event?: Event;
  isLoading?: boolean;
  onViewDetails?: (event: Event) => void;
}

const formatDate = (dateStr?: string) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const formatTime = (time?: string) => {
  if (!time) return '';
  // Assume time is in HH:mm format
  return time;
};

const EventCard: React.FC<EventCardProps> = ({ event, isLoading, onViewDetails }) => {
  if (isLoading) {
    return (
      <div className="bg-[#23272b] rounded-2xl shadow-lg border border-[#23272b] animate-pulse overflow-hidden">
        <div className="h-32 bg-gray-700"></div>
        <div className="p-6 space-y-4">
          <div className="flex gap-2">
            <div className="h-4 bg-gray-700 rounded w-1/4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/4"></div>
          </div>
          <div className="h-6 bg-gray-700 rounded w-3/4"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>
          <div className="flex gap-2">
            <div className="h-4 bg-gray-700 rounded w-1/6"></div>
            <div className="h-4 bg-gray-700 rounded w-1/6"></div>
          </div>
          <div className="h-4 bg-gray-700 rounded w-full"></div>
          <div className="flex justify-end pt-2">
            <div className="h-6 bg-gray-700 rounded-full w-1/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!event) return null;

  const imageUrl = event.media && Object.values(event.media).length > 0
    ? Object.values(event.media)[0].url
    : null;
  const categories = event.categories?.map((c, idx) => (
    <span
      key={idx}
      className="px-2 py-0.5 bg-blue-900/60 text-white font-bold rounded-full text-[10px] mr-1 mb-1 inline-block"
      title={c.category.name}
    >
      {c.category.name}
    </span>
  ));
  return (
    <div className="bg-[#23272b] rounded-2xl shadow-lg border border-[#23272b] hover:border-[#1da1f2] transition-all overflow-hidden flex flex-col h-full cursor-pointer min-w-[260px] max-w-[320px]">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={event.title}
          className="w-full h-32 object-cover object-center rounded-t-2xl"
          width={320}
          height={180}
        />
      )}
      <div className="flex-1 flex flex-col px-8 py-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] bg-blue-700 text-white px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide">
            {formatDate(event.date)}
          </span>
          {event.startTime && (
            <span className="text-[10px] bg-gray-700 text-white px-2 py-0.5 rounded-full font-semibold">
              {formatTime(event.startTime)}
              {event.endTime ? ` - ${formatTime(event.endTime)}` : ''}
            </span>
          )}
        </div>
        <h2 className="text-base font-bold mb-1 text-white line-clamp-2" title={event.title}>{event.title}</h2>
        <div className="text-xs text-gray-400 mb-1 flex items-center gap-1" title={event.location}>
          <svg className="w-3 h-3 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {event.location}
        </div>
        {categories && categories.length > 0 && (
          <div className="mb-1 flex flex-wrap items-center">{categories}</div>
        )}
        <p className="text-gray-300 text-xs mb-2 truncate" title={event.content}>{event.content.length > 80 ? event.content.slice(0, 80) + '...' : event.content}</p>
        <div className="mt-auto flex justify-end">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold px-3 py-1 rounded-full transition"
            onClick={() => onViewDetails?.(event)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
