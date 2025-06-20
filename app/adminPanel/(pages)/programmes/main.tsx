'use client'
import React, { useState } from "react";
import useProgrammeQuery from "./query";
import Table from "../../_components/table";
import TableSkeleton from "../../_components/tableSkeleton";
import QueryError from "../../_components/queryError";

const Main = () => {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useProgrammeQuery(search, limit, page);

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
