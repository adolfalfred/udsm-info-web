"use client";
import React, { useState } from "react";
import useDepartmentQuery from "./query";
import Table from "../../_components/table";

const Main = () => {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useDepartmentQuery(search, limit, page);

  if (data?.data !== undefined) {
    const departments = data.data.map((department:any) => ({
      id: department.id,
      name: department.name,
      code: department.code,
      programme: department.programmes.length,
      college: department?.college?.code,
    }));
    return <Table data={departments} title="Departments" />;
  }
};

export default Main;
