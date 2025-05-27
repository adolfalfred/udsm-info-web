import React from "react";
import Table from "../../components/table";
import { users } from "../../components/users";

const UsersList = () => {
  return (
    <div className="bg-[#262626] rounded-xl my-4 w-[97%] p-5">
      <Table title="Users" data={users}/>
    </div>
  );
};

export default UsersList;
