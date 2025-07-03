"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";
import WebModal from "./modal";
import CollegeForm from "./collegeForm";
import { usePathname } from "next/navigation";
import DepartmentForm from "./departmentForm";
import ProgrammeForm from "./programmeForm";
import EventForm from "./eventForm";
import DeleteIcon from "./deleteIcon";
import UnitForm from "./unitForm";
import UnitTypeForm from "./unitTypeForm";
import CategoryForm from "./categoryForm";

interface props {
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Array<Record<string, any>>;
  title: string;
}

const Table: React.FC<props> = ({ data, title }) => {
  const pathname = usePathname();
  const allColumns =
    data.length > 0
      ? Object.keys(data[0]).filter(
          (column) =>
            column !== "profileImg" &&
            column !== "departments" &&
            column !== "programmes"
        )
      : [];
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [visibleColumns, setVisibleColumns] = useState(allColumns);
  const filteredData = data.filter((item) =>
    Object.values(item).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );
  const toggleColumns = (column: string) => {
    setVisibleColumns((visibleColumns) =>
      visibleColumns.includes(column)
        ? visibleColumns.filter((visibleColumn) => visibleColumn !== column)
        : [...visibleColumns, column]
    );
  };

  const pages = Math.ceil(filteredData.length / 10);
  const startIndex = (currentPage - 1) * 10;
  const paginatedData = filteredData.slice(startIndex, startIndex + 10);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState<string | null>(null);

  return (
    <>
      <div className="flex justify-between items-center gap-2 py-3">
        <span className="text-4xl font-bold w-[30%]">{title}</span>
        <div className="flex justify-between bg-[#404040] items-center flex-1 rounded-xl px-3 py-1">
          <input
            type="text"
            name="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-[#404040] placeholder:font-bold w-full py-2 px-3 focus:ring-0 outline-0"
            placeholder="Quick Search ..."
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>
        <Dropdown>
          <DropdownTrigger>
            <button className="font-bold bg-[#404040] py-3 px-5 rounded-xl flex justify-center items-center gap-1 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
                />
              </svg>
              Filter
            </button>
          </DropdownTrigger>
          <DropdownMenu
            className="bg-[#404040] rounded-xl border-0"
            closeOnSelect={false}
          >
            {allColumns.map((column) => (
              <DropdownItem
                key={column}
                className="hover:bg-[#262626] focus:bg-[#262626]"
                onClick={() => toggleColumns(column)}
              >
                <div className="flex justify-between items-center">
                  <span>{column}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className={`size-4 ${
                      visibleColumns.includes(column) ? "" : "hidden"
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                </div>
              </DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown>
        {title !== "Users" &&<WebModal
          title={`Add ${title}`}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
          }
          buttonText={`${title}`}
          buttonClassName="font-bold bg-[#0D6DB9] py-3 px-4 rounded-xl flex justify-center items-center gap-1 cursor-pointer"
          isOpen={addModalOpen}
          onOpen={() => setAddModalOpen(true)}
          onClose={() => setAddModalOpen(false)}
        >
          {title === "Colleges" && <CollegeForm method="POST" />}
          {title === "Departments" && <DepartmentForm method="POST" />}
          {title === "Programmes" && <ProgrammeForm method="POST" />}
          {title === "Events" && <EventForm method="POST" />}
          {title === "Units" && <UnitForm method="POST" />}
          {title === "UnitTypes" && <UnitTypeForm method="POST" />}
          {title === "Categories" && <CategoryForm method="POST" />}
        </WebModal>}
      </div>
      <table className="table-auto w-full text-sm">
        <thead>
          <tr className="border-b-1 border-white/10">
            {visibleColumns.map((column, index) => (
              <th className="text-start uppercase pb-2 pt-6" key={index}>
                {column}
              </th>
            ))}
            <th className="text-start pl-2 uppercase pb-2 pt-6">Action</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.length > 0 ? (
            paginatedData.map((data) => (
              <tr className="border-b-1 border-white/10" key={data.id}>
                {visibleColumns.map((column) =>
                  column === "name" ? (
                    <td
                      className="py-3 flex items-center gap-4 font-bold"
                      key={column}
                    >
                      <div
                        className={`w-[40px] h-[40px] overflow-hidden rounded-full ${
                          data.profileImg ? "" : "hidden"
                        }`}
                      >
                        <img
                          src={data.profileImg}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span
                        className={`${data.profileImg ? "" : " py-1 text-lg"}`}
                      >
                        {data.name}
                      </span>
                    </td>
                  ) : (
                    <td className="text-white/60" key={column}>
                      <span
                        className={`text-white/60 ${
                          column === "status"
                            ? (data.status === "active"
                                ? "bg-green-900"
                                : "bg-red-900") +
                              " px-2 py-1 font-bold rounded-lg "
                            : ""
                        }`}
                      >
                        {data[column as keyof typeof data]}
                      </span>
                    </td>
                  )
                )}
                <td className="text-white/60">
                  <div className="flex items-center gap-2">
{                    title !== "Users" && <WebModal
                      title={`Edit ${title}`}
                      icon={
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          width="24"
                          height="24"
                          className="lucide size-4 lucide-pencil-icon lucide-pencil"
                        >
                          <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                          <path d="m15 5 4 4" />
                        </svg>
                      }
                      buttonClassName="p-2 rounded-lg hover:bg-[#404040] cursor-pointer flex items-center"
                      isOpen={editModalOpen === data.id}
                      onOpen={() => setEditModalOpen(data.id)}
                      onClose={() => setEditModalOpen(null)}
                    >
                      {pathname.includes("colleges") && (
                        <CollegeForm
                          defaultValues={{ name: data.name, code: data.code }}
                          id={data.id}
                          method="PATCH"
                        />
                      )}
                      {pathname.includes("departments") && (
                        <DepartmentForm
                          defaultValues={{
                            name: data.name,
                            code: data.code,
                            collegeId: data.collegeId,
                          }}
                          id={data.id}
                          method="PATCH"
                        />
                      )}
                      {pathname.includes("programmes") && (
                        <ProgrammeForm
                          defaultValues={{
                            name: data.name,
                            code: data.code,
                            departmentId: data.id,
                            years: data.years,
                          }}
                          id={data.id}
                          method="PATCH"
                        />
                      )}
                      {pathname.includes("events") && (
                        <EventForm
                          id={data.id}
                          method="PATCH"
                        />
                      )}
                      {title === "Units" && (
                        <UnitForm
                          defaultValues={{
                            name: data.name,
                            description: data.description,
                            unitTypeId: data.unitTypeId || "",
                          }}
                          id={data.id}
                          method="PATCH"
                        />
                      )}
                      {title === "UnitTypes" && (
                        <UnitTypeForm
                            method="PATCH"
                            id={data.id}
                            defaultValues={{ name: data.name, description: data.description }}
                          />
                      )
                      }
                      {title === "Categories" && (
                        <CategoryForm
                          method="PATCH"
                          id={data.id}
                          defaultValues={{ name: data.name }}
                        />
                      )}
                    </WebModal>}
                    {!(title === "Programmes" || title === "Units" || title === "UnitTypes" || title === "Categories" ) && (
                      <Link
                        href={`/adminPanel/${String(title).toLowerCase()}/${data.id}`}
                      >
                        <div className="p-2 rounded-lg hover:bg-[#404040] cursor-pointer">
                          <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="size-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                          />
                        </svg>
                      </div>
                    </Link>)}
                    <DeleteIcon url={`${process.env.NEXT_PUBLIC_API_PATH}/${title === "Categories" ? "category" : title.slice(0,-1).toLowerCase()}/${data.id}`}/>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={9} className="text-center py-5 font-bold text-lg">
                Sorry!! Nothing Found :(
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="flex items-center gap-3 pt-4">
        <button
          disabled={currentPage === 1}
          className="cursor-pointer"
          onClick={() => setCurrentPage((prev) => Math.min(prev - 1, 1))}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={3}
            stroke="currentColor"
            className={`size-6 ${
              currentPage === 1 ? "text-[#404040]" : "text-white"
            }`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
        </button>
        {Array.from({ length: pages }).map((_, index) => (
          <span
            key={index}
            className={`${
              index + 1 === currentPage ? "bg-[#0D6DB9]" : ""
            } rounded-md px-3 cursor-pointer font-bold py-1`}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </span>
        ))}
        <button
          className="cursor-pointer"
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, pages))}
          disabled={currentPage === pages}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={3}
            stroke="currentColor"
            className={`size-6 ${
              currentPage === pages ? "text-[#404040]" : "text-white"
            }`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
    </>
  );
};

export default Table;
