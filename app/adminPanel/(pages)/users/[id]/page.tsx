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
        <div className="flex flex-col w-full overflow-auto h-full">
          
          <PostWrapper/>
        </div>
      </div>
      <div className="w-[25%] bg-[#262626] flex flex-col items-center h-full rounded-xl gap-5 py-10">
        <UserDetailsCard/>
      </div>
    </div>
  );
};

export default UserDetails;
