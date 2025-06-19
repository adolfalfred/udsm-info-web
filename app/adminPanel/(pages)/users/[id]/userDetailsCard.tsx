"use client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

interface UserDetail {
  id: string;
  name: string;
  image: string;
  college: string;
  collegeCode: string;
  programme: string;
  regNo: string;
  year: string;
  email: string;
  phone: string;
}

const UserDetailsCard = () => {
  const queryClient = useQueryClient();
  const param = useParams();
  const [userData, setUserData] = useState<UserDetail | null>(null);

  useEffect(() => {
    const cachedUsers = queryClient.getQueryData<any>([
      "users",
      { limit: 10, page: 1, search: "" },
    ]);

    if (cachedUsers) {
      const foundUser = cachedUsers.data.find(
        (user: any) => user.id === param.id
      );
      if (foundUser) {
        const userObj: UserDetail = {
          id: foundUser.id,
          name: foundUser.name,
          image: foundUser.image,
          college:
            foundUser.programme?.[0]?.programme?.department?.college?.name ??
            "",
          collegeCode:
            foundUser.programme?.[0]?.programme?.department?.college?.code ??
            "",
          programme: foundUser.programme?.[0]?.programme?.name ?? "",
          regNo: foundUser.regNo ?? "",
          year: foundUser.programme?.[0]?.currentStudyYear ?? "",
          email: foundUser.email,
          phone: foundUser.phone,
        };
        setUserData(userObj);
      }
    }

}, [param.id, queryClient]);

// const { data, isLoading, isError } = useQuery({
//   queryKey: ["user", param.id],
//   enabled: userData === null, // only run if user not in cache
//   queryFn: async () => {
//     const res = await fetch(`/api/user?id=${param.id}`);
//     if (!res.ok) {
//       throw new Error("Failed to fetch user data");
//     }
//     return res.json(); // return parsed JSON data
//   },
// });

// useEffect(() => {
//     if (data) {
//       const userObj: UserDetail = {
//         id: data.id,
//         name: data.name,
//         image: data.image,
//         college:
//           data.programme?.[0]?.programme?.department?.college?.name ?? "",
//         collegeCode:
//           data.programme?.[0]?.programme?.department?.college?.code ?? "",
//         programme: data.programme?.[0]?.programme?.name ?? "",
//         regNo: data.regNo ?? "",
//         year: data.programme?.[0]?.year ?? "",
//         email: data.email,
//         phone: data.phone,
//       };
//       setUserData(userObj);
//     }
// },[data])
  return (
    <>
      <div className="flex flex-col items-center gap-2">
        <div className="w-[120px] h-[120px] overflow-hidden rounded-full">
          <img
            src={userData?.image}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <span className="text-xl font-bold">{userData?.name}</span>
      </div>
      <div className="flex flex-col w-full items-center gap-5">
        <div className="flex flex-col font-bold w-[85%] gap-1">
          <span className="text-white/60">Collage</span>
          <span>
            {userData?.college}({userData?.collegeCode})
          </span>
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          <span className="text-white/60">Programme</span>
          <span>{userData?.programme}</span>
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          <span className="text-white/60">Registration Number</span>
          <span>{userData?.regNo}</span>
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          <span className="text-white/60">Year</span>
          <span>{userData?.year}</span>
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          <span className="text-white/60">E-mail</span>
          <span>{userData?.email}</span>
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          <span className="text-white/60">Phone</span>
          <span>{userData?.phone}</span>
        </div>
      </div>
    </>
  );
};

export default UserDetailsCard;
