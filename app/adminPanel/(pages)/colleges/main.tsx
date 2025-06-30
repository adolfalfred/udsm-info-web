"use client";

import React from "react";
import useCollegeQuery from "./query";
import Table from "../../_components/table";
import TableSkeleton from "../../_components/tableSkeleton";
import QueryError from "../../_components/queryError";

const Main = () => {
  const { data, isLoading, isError } = useCollegeQuery("", 10, 1);

  if(isLoading)return <TableSkeleton/>
  if(isError) return <QueryError/>
  if(data?.data) return <Table data={data.data} title="Colleges" />
};

export default Main;
