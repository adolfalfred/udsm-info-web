"use client";
import React, { useEffect, useState } from "react";
import useUserQuery from "./query";
import Table from "../../_components/table";
import TableSkeleton from "../../_components/tableSkeleton";
import QueryError from "../../_components/queryError";

interface tableUser {
    id: string;
    name: string;
    email: string;
    phoneNo: string;
    regNo: string;
    college: string;
    status: string;
    profileImg: string;
}

const Main = () => {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [modifiedUsers, setmodifiedUsers] = useState<tableUser[]>([]);
  const { data: users, isLoading, isError } = useUserQuery(search, limit, page);

  useEffect(() => {
    if (users !== undefined) {
      setmodifiedUsers(
        users.data.map((user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          phoneNo: user.phone,
          regNo: user.regNo,
          college:
            user.programme.length !== 0
              ? user.programme[0].programme.department.college.code
              : "",
          status: "active",
          profileImg: user.image ?? "",
        }))
      );
    }
  }, [users]);
  return (
    <>
      {isLoading && <TableSkeleton/>}
      {isError && <QueryError/>}
      {users && modifiedUsers.length  > 0 && <Table title="Users" data={modifiedUsers} />}
    </>
  );
};

export default Main;
