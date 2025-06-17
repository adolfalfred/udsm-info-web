// pages/news.tsx
import React from 'react';

interface NewsItem {
  id: number;
  title: string;
  content: string;
  date: string;
}

const NewsPage: React.FC = () => {
  const news: NewsItem[] = [
    {
      id: 1,
      title: "Semester Begins at UDSM",
      content: "Classes officially resume on June 3rd. Please check your timetable.",
      date: "2h",
    },
    {
      id: 2,
      title: "UDSM Career Fair 2025",
      content: "Join us for a day of networking and job opportunities on July 10th.",
      date: "2h",
    },
    {
      id: 3,
      title: "BONANZA AT COICT",
      content: "Join us for all the enjoyment of the coming bonanza",
      date: "2h",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen p-4 space-y-4">
      <h1 className="text-xl font-bold text-center mb-4">NEWS</h1>

      {news.map((item) => (
        <div key={item.id} className="bg-[#1f1f1f] p-4 rounded-lg shadow space-y-2">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-600">
                <img src="https://img.freepik.com/free-photo/black-boy-posing_23-2148171598.jpg?ga=GA1.1.764277988.17482" className='w-full h-full object-cover' alt="" />
            </div>39767&semt=ais_hybrid&w=740
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-400">@UDSM</p>
                </div>
                <div className="text-gray-400 flex items-center gap-2">
                  <span className="text-sm">{item.date}</span>
                  <button className="text-lg leading-none">⋯</button>
                </div>
              </div>
              <p className="mt-2 text-sm text-gray-200">{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsPage;