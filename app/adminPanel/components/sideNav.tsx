import Link from "next/link";
import React from "react";

const SideNav = () => {
  return (
    <div className="bg-[#262626] w-full h-full flex flex-col gap-5 p-5 border-r-1 border-white/10">
      <div className="flex items-center gap-3">
        <div className="w-[30%]">
          <img
            src="/udsm logo.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col text-2xl font-extrabold">
          <span>Udsm</span>
          <span>Taarifa</span>
        </div>
      </div>
      <div className="text-white/60 font-bold">
        <span className="text-white text-md">DASHBOARD</span>
        <ul className="py-2">
          <li className="flex gap-2 hover:bg-[#404040] p-2.5 rounded-md hover:text-white">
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
                d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
              />
            </svg>
            <span>Analytic</span>
          </li>
        </ul>
        <span className="text-white">CONCEPTS</span>
        <ul className="py-2">
          <Link href="/adminPanel/users">
            <li className="flex gap-2 hover:bg-[#404040] p-2.5 rounded-md hover:text-white">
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
                  d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                />
              </svg>
              Users
            </li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default SideNav;
