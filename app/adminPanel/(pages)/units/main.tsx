"use client";
import React, { useEffect, useState } from "react";
import useUnitQuery from "./query";
import Table from "../../_components/table";
import TableSkeleton from "../../_components/tableSkeleton";
import QueryError from "../../_components/queryError";

interface TableUnit {
  id: string;
  name: string;
  description: string;
  unitType: string;
}

const Main = () => {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [modifiedUnits, setModifiedUnits] = useState<TableUnit[]>([]);
  const { data: units, isLoading, isError } = useUnitQuery(search, limit, page);

  useEffect(() => {
    if (units !== undefined) {
      setModifiedUnits(
        units.data.map((unit: any) => ({
          id: unit.id,
          name: unit.name,
          description: unit.description,
          unitType: unit.unitType?.name || "",
        }))
      );
    }
  }, [units]);

  return (
    <>
      {isLoading && <TableSkeleton />}
      {isError && <QueryError />}
      {units && modifiedUnits.length > 0 && <Table title="Units" data={modifiedUnits} />}
    </>
  );
};

export default Main; 