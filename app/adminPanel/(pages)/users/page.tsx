import React from "react";
import Table from "../../_components/table";
import { users } from "../../_components/users";
import Main from "./main";

const UsersList = () => {
  return (
    <div className="bg-[#262626] rounded-xl my-4 w-[97%] p-5">
      <Main/>
      {/* <Table title="Users" data={users}/> */}
    </div>
  );
};

export default UsersList;
