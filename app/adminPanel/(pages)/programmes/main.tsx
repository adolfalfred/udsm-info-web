'use client'
import React, { useState } from "react";
import useProgrammeQuery from "./query";
import Table from "../../_components/table";

const Main = () => {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useProgrammeQuery(search, limit, page);

  if (data?.data !== undefined) {
    const programmes = data.data.map((programme: any) => ({
      ...programme,
      department: programme.department.name,
      departmentCode: programme.department.code,
      collegeId: programme.department.collegeId,
      college: programme.department.college.name,
      collegeCode: programme.department.college.code,
    }));
    return <Table data={programmes} title="Departments" />;
  }
};

export default Main;
