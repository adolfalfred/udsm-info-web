'use client'
import React, { useState } from "react";
import useProgrammeQuery from "./query";
import Table from "../../_components/table";
import TableSkeleton from "../../_components/tableSkeleton";
import QueryError from "../../_components/queryError";

const Main = () => {
  const { data, isLoading, isError } = useProgrammeQuery("", 10, 1);

  if (data?.data !== undefined) {
    const programmes = data.data.map((programme: any) => ({
      id:programme.id,
      name: programme.name,
      code: programme.code,
      years: programme.years,
      departmentCode: programme.department.code,
      collegeCode: programme.department.college.code,
    }));
    return <Table data={programmes} title="Programmes" />;
  }
  if(isLoading) return <TableSkeleton/>
  if(isError) return <QueryError/>
};

export default Main;
