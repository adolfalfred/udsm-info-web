import ActivityPost from "@/app/adminPanel/_components/activityPost";
import React from "react";
import UserDetailsCard from "./userDetailsCard";
import PostWrapper from "./postWrapper";

const UserDetails = () => {
  return (
    <div className="flex justify-between my-4 w-[97%]">
      <div className="w-[73.5%] bg-[#262626] rounded-xl flex flex-col items-center p-5">
        <div className="border-b-1 border-white/10  w-full py-2">
          <span className="font-bold text-xl px-3">Posts</span>
        </div>
        <div className="flex flex-col w-full overflow-auto">
          <span className="font-semibold text-white/60 flex py-5">
            SUNDAY, 06 MARCH 2025
          </span>
          <PostWrapper/>
        </div>
      </div>
      <div className="w-[25%] bg-[#262626] flex flex-col items-center h-fit rounded-xl gap-5 py-10">
        <UserDetailsCard/>
      </div>
    </div>
  );
};

export default UserDetails;
