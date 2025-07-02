'use client';

import React, { ReactNode, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  ChevronLeft,
  ChevronRight,
  Newspaper,
  MessageSquare,
  Calendar,
  GraduationCap,
  Info,
  User,
  Plus,
} from "lucide-react";
import PostNewsModal from "@/app/components/PostNewsModal";
import { PostProvider } from '@/app/context/PostContext';
import Image from 'next/image';

interface Props {
  children: ReactNode;
}

const links = [
  {
    name: "News",
    href: "/",
    icon: <Newspaper className="w-9 h-9" />,
    activeIcon: <Newspaper className="w-9 h-9" />,
    heading: "Latest Headlines",
  },
  {
    name: "Feedback",
    href: "/feedback",
    icon: <Info className="w-9 h-9" />,
    activeIcon: <Info className="w-9 h-9" />,
    heading: "Voice Your Thoughts",
  },
  {
    name: "Events",
    href: "/events",
    icon: <Calendar className="w-9 h-9" />,
    activeIcon: <Calendar className="w-9 h-9" />,
    heading: "Campus Happenings",
  },
  {
    name: "Chat",
    href: "/message",
    icon: <MessageSquare className="w-9 h-9" />,
    activeIcon: <MessageSquare className="w-9 h-9" />,
    heading: "Your Conversations",
  },
  {
    name: "School",
    href: "/school",
    icon: <GraduationCap className="w-9 h-9" />,
    activeIcon: <GraduationCap className="w-9 h-9" />,
    heading: "Academic Hub",
  },
  {
    name: "Profile",
    href: "/profile",
    icon: <User className="w-9 h-9" />,
    activeIcon: <User className="w-9 h-9" />,
    heading: "Manage Your Account",
  },
];

// Tooltip component for sidebar
const SidebarTooltip: React.FC<{ text: string }> = ({ text }) => (
  <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1 bg-gray-900 text-white text-xs rounded shadow-lg z-50 whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
    {text}
  </span>
);

// Animated Hamburger/Arrow Icon for Sidebar Toggle
const SidebarToggleIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <span className="relative flex items-center justify-center w-6 h-6">
    {/* Hamburger when open is false (sidebar closed), X when open is true (sidebar open) */}
    <span
      className={`absolute h-0.5 w-6 bg-white rounded transition-all duration-300 ${open ? 'top-1' : 'rotate-45 top-3'}`}
    />
    <span
      className={`absolute h-0.5 w-6 bg-white rounded transition-all duration-300 ${open ? 'top-3' : 'opacity-0'}`}
    />
    <span
      className={`absolute h-0.5 w-6 bg-white rounded transition-all duration-300 ${open ? 'top-5' : '-rotate-45 top-3'}`}
    />
  </span>
);

const WebLayout: React.FC<Props> = ({ children }) => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      const savedState = localStorage.getItem("sidebarOpen");
      return savedState !== null ? JSON.parse(savedState) : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("sidebarOpen", JSON.stringify(sidebarOpen));
    } catch (error) {
      console.error("Failed to save sidebar state:", error);
    }
  }, [sidebarOpen]);

  const currentUser = session?.user || { name: "Guest", image: "/udsm-logo.png" };
  const hideUserInfo = pathname.startsWith("/profile") || pathname.startsWith("/messaging");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  const handleLogout = async () => {
    try {
      await signOut({ redirect: false });
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const currentLink = links.find(l => pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href)));
  const heading = currentLink ? currentLink.heading : 'UDSM TAARIFA';

  return (
    <PostProvider>
      <div className="flex h-screen bg-gray-900 text-white">
        {/* Sidebar */}
        <aside className={`flex flex-col bg-gray-800 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 h-20 border-b border-gray-700">
            {sidebarOpen && (
              <div className="flex items-center gap-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/University_of_Dar_es_Salaam.png" alt="Logo" className="w-9 h-9 rounded-full object-cover" />
                <span className="text-xl font-bold">UDSM TAARIFA</span>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-full hover:bg-white/10"
            >
              {sidebarOpen ? <ChevronLeft /> : <ChevronRight />}
            </button>
          </div>

          {/* Navigation and User sections */}
          <div className="flex flex-col flex-1 overflow-y-auto">
            <nav className="flex-1 p-4 space-y-2">
              {links.map((link) => {
                const isActive = pathname.startsWith(link.href) && (link.href !== '/' || pathname === '/');
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center space-x-4 p-3 rounded-full transition ${
                      isActive ? "bg-blue-600 text-white font-bold" : "hover:bg-gray-700"
                    } ${!sidebarOpen ? 'justify-center' : ''}`}
                    title={link.name}
                  >
                    <span className="flex-shrink-0">
                      {React.cloneElement(link.icon, { className: 'w-6 h-6' })}
                    </span>
                    {sidebarOpen && <span className="truncate">{link.name}</span>}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4">
              {sidebarOpen ? (
                <button
                  onClick={() => setIsPostModalOpen(true)}
                  className="w-full bg-[#1da1f2] text-white font-bold py-3 rounded-full shadow hover:bg-[#1a8cd8] transition"
                >
                  Post
                </button>
              ) : (
                <button
                  onClick={() => setIsPostModalOpen(true)}
                  className="w-full flex justify-center items-center bg-[#1da1f2] text-white h-12 rounded-full shadow hover:bg-[#1a8cd8] transition"
                  title="Create Post"
                >
                  <Plus className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>

          {/* Footer User Info */}
          <div className="p-4 border-t border-gray-700">
            {!hideUserInfo && (
              <div className="relative">
                <div
                  className={`flex items-center gap-3 cursor-pointer ${!sidebarOpen ? 'justify-center' : ''}`}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <Image
                    src={currentUser.image || "/udsm-logo.png"}
                    alt="User avatar"
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  {sidebarOpen && (
                    <div className="truncate">
                      <p className="font-semibold">{currentUser.name}</p>
                    </div>
                  )}
                </div>
                {dropdownOpen && (
                  <div
                    ref={dropdownRef}
                    className="absolute bottom-full left-0 mb-2 w-full min-w-[150px] bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50"
                  >
                    <button
                      onClick={handleLogout}
                      className="w-full text-left text-red-400 hover:text-red-500 font-semibold py-2 px-4 rounded"
                    >
                      Log out
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-y-auto">
          <header className="sticky top-0 bg-gray-900/80 backdrop-blur-sm z-10 flex items-center justify-between p-4 border-b border-gray-700">
            <h1 className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-[#1da1f2] to-[#657786] bg-clip-text text-transparent">
              {heading}
            </h1>
          </header>
          <div className="flex-1 p-4">{children}</div>
        </main>
        {isPostModalOpen && <PostNewsModal onClose={() => setIsPostModalOpen(false)} />}
      </div>
    </PostProvider>
  );
};

export default WebLayout;