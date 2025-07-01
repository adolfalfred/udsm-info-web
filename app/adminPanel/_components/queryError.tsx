import React from "react";

const QueryError = () => {
  return (
    <>
      <div className=" flex items-center justify-center h-full gap-5">
        <svg
          className="text-[#bea0a0] border-2 border-[#bea0a0] rounded-full p-5 animate-pulse size-28"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
          />
          {/* Diagonal line to show "no connection" */}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            d="M3 3l18 18"
            className="text-red-500"
          />
        </svg>
        <p className="flex flex-col text-lg font-bold text-white/70">
          <span>Unable to connect to the server.</span>
          <span>Please check your internet connection and try again.</span>
        </p>
      </div>
    </>
  );
};

export default QueryError;
