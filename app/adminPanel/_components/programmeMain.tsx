'use client';
import React, { useEffect, useState } from "react";
import useDepartmentQuery from "../(pages)/departments/query";

const ProgrammeMain = () => {
  const [selectDepartments, setSelectDepartments] = useState([]);

  const {
    data: departments,
    isLoading,
    isError,
  } = useDepartmentQuery("", 10, 1);
  
  useEffect(() => {
    if (departments && departments.data?.length > 0) {
      setSelectDepartments(
        departments.data.map((department: any) => ({
          id: department.id,
          code: department.code,
        }))
      );
    }
  }, [departments]);
  return (
    <>
      {selectDepartments.length > 0 ? (
        selectDepartments.map((department: any) => (
          <option key={department.id} value={department.id}>
            {department.code}
          </option>
        ))
      ) : (
        <option value="" disabled>
          No Departments Available
        </option>
      )}
    </>
  );
};

export default ProgrammeMain;
