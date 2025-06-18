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
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] flex flex-col items-center p-8 w-full">
      <div className="w-full max-w-3xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10 w-full max-w-3xl">
          <div className="flex items-center space-x-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoJ0r334crK4UeI-2GegYUsXuAeQvp2MaygQ&s"
              alt="Avatar"
              className="w-10 h-10 rounded-full border-2 border-[#1da1f2] shadow-lg object-cover"
            />
            <h1 className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-[#1da1f2] to-[#657786] bg-clip-text text-transparent drop-shadow-lg">NEWS</h1>
          </div>
          <svg className="h-8 w-8 text-[#1da1f2] drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h12M6 12h12M6 18h12" />
          </svg>
        </header>

        {/* News List */}
        <div className="flex-1 w-full max-w-3xl px-2 py-2 overflow-auto space-y-6">
          {news.map((item) => (
            <div key={item.id} className="bg-[#23272b] p-6 rounded-2xl shadow-lg border border-[#23272b] hover:border-[#1da1f2] transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#181c20] border-2 border-[#1da1f2] shadow">
                  <img src="https://img.freepik.com/free-vector/books-stack-realistic_1284-4735.jpg?semt=ais_hybrid&w=740" className="w-full h-full object-cover" alt="" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-lg text-[#e1e8ed]">{item.title}</p>
                      <p className="text-sm text-[#1da1f2] font-mono">@UDSM</p>
                    </div>
                    <div className="text-[#657786] flex items-center gap-2">
                      <span className="text-sm">{item.date}</span>
                      <button className="text-lg leading-none hover:text-[#1da1f2] transition">⋯</button>
                    </div>
                  </div>
                  <p className="mt-2 text-base text-[#b0b8bf]">{item.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;