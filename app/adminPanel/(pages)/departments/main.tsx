"use client";
import React from "react";
import useDepartmentQuery from "./query";
import Table from "../../_components/table";
import TableSkeleton from "../../_components/tableSkeleton";
import QueryError from "../../_components/queryError";

const Main = () => {
  const { data, isLoading, isError } = useDepartmentQuery("", 10, 1);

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
  if(isLoading) return <TableSkeleton/>
  if(isError) return <QueryError/>
};

export default Main;
