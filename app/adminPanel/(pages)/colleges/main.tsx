"use client";

import React, { useState } from "react";
import useCollegeQuery from "./query";
import Table from "../../_components/table";

const Main = () => {
  const [search, setSearch] = useState("");
  const [limit, setlimit] = useState(10);
  const [page, setpage] = useState(1);
  const { data, isLoading, isError } = useCollegeQuery(search, limit, page);

  if(data?.data) return <Table data={data.data} title="Colleges" />
};

export default Main;
