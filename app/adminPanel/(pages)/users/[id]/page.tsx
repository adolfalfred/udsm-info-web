import ActivityPost from "@/app/adminPanel/_components/activityPost";
import React from "react";

const UserDetails = () => {
  return (
    <div className="flex justify-between my-4 w-[97%]">
      <div className="w-[73.5%] bg-[#262626] rounded-xl flex flex-col items-center p-5">
        <div className="border-b-1 border-white/10  w-full py-2">
          <span className="font-bold text-xl px-3">Posts</span>
        </div>
        <div className="flex flex-col w-full">
          <span className="font-semibold text-white/60 flex py-5">
            SUNDAY, 06 MARCH 2025
          </span>
          <div className="px-5">
            <ActivityPost images/>
            <ActivityPost />
            <ActivityPost />
          </div>
        </div>
      </div>
      <div className="w-[25%] bg-[#262626] flex flex-col items-center h-fit rounded-xl gap-5 py-10">
        <div className="flex flex-col items-center gap-2">
          <div className="w-[120px] h-[120px] overflow-hidden rounded-full">
            <img
              src="https://img.freepik.com/free-photo/man-holding-notebook-standing-outside_23-2147657168.jpg?ga=GA1.1.2112773774.1747647797&semt=ais_hybrid&w=740"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-xl font-bold">Mshana, Moody A</span>
        </div>
        <div className="flex flex-col w-full items-center gap-5">
          <div className="flex flex-col font-bold w-[85%] gap-1">
            <span className="text-white/60">Registration Number</span>
            <span>2022-04-13814</span>
          </div>
          <div className="flex flex-col font-bold w-[85%] gap-1">
            <span className="text-white/60">Programme</span>
            <span>Bsc in Computer Science</span>
          </div>
          <div className="flex flex-col font-bold w-[85%] gap-1">
            <span className="text-white/60">Collage</span>
            <span>
              College of Information and Communication Technologies (CoICT)
            </span>
          </div>
          <div className="flex flex-col font-bold w-[85%] gap-1">
            <span className="text-white/60">E-mail</span>
            <span>moodyamin531@gmail.com</span>
          </div>
          <div className="flex flex-col font-bold w-[85%] gap-1">
            <span className="text-white/60">Phone</span>
            <span>+255 684 298 314</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
