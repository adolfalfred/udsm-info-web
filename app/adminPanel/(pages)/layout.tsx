import React, { ReactNode } from "react";
import SideNav from "../components/sideNav";
import TopNav from "../components/topNav";

interface props {
  children: ReactNode;
}

const AdminLayout: React.FC<props> = ({ children }) => {
  return (
    <div className="flex justify-between">
      <div className="w-[15%] h-screen">
        <SideNav />
      </div>
      <div className="w-[85%]">
        <div className="w-full h-[7vh] bg-[#262626] flex items-center">
          <TopNav />
        </div>
        <div className="flex justify-center">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
