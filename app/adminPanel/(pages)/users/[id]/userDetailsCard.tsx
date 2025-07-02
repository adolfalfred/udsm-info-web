"use client";
import { Skeleton } from "@heroui/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import WebModal from "../../../_components/modal";
import { useForm } from "react-hook-form";
import { useSubmit } from "@/hooks/useSubmit";
import { Datum, IUsers } from "@/app/adminPanel/types";
import Image from "next/image";

interface UserDetail {
  id: string;
  name: string;
  image: string | null;
  college: string;
  collegeCode: string;
  programme: string;
  regNo: string;
  year: string;
  email: string;
  phone: string;
  startYear: string;
}

interface EditUserForm {
  name: string;
  email: string;
  phone: string;
  password?: string;
  image?: FileList;
  programmeId: string;
  startYear: number;
  currentStudyYear: number;
}

const UserDetailsCard = () => {
  const queryClient = useQueryClient();
  const param = useParams();
  const [userData, setUserData] = useState<UserDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [programmes, setProgrammes] = useState<Datum[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { submit, loading } = useSubmit();

  useEffect(() => {
    const cachedUsers = queryClient.getQueryData<IUsers>([
      "users",
      { limit: 10, page: 1, search: "" },
    ]);

    if (cachedUsers) {
      const foundUser = cachedUsers.data.find(
        (user) => user.id === param.id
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
          year: foundUser.programme?.[0]?.currentStudyYear.toString() ?? "",
          email: foundUser.email,
          phone: foundUser.phone,
          startYear: foundUser.programme?.[0]?.startYear.toString() ?? ""
        };
        setUserData(userObj);
      }
    }
  }, [param.id, queryClient]);

  const { data, isLoading } = useQuery({
    queryKey: ["user", param.id],
    enabled: userData === null, // only run if user not in cache
    queryFn: async () => {
      const res = await fetch(`/api/user/${param.id}`);
      if (!res.ok) {
        throw new Error("Failed to fetch user data");
      }
      return res.json(); // return parsed JSON data
    },
  });

  useEffect(() => {
    if (data) {
      const userObj: UserDetail = {
        id: data.id,
        name: data.name,
        image: data.image,
        college:
          data.programme?.[0]?.programme?.department?.college?.name ?? "",
        collegeCode:
          data.programme?.[0]?.programme?.department?.college?.code ?? "",
        programme: data.programme?.[0]?.programme?.name ?? "",
        regNo: data.regNo ?? "",
        year: data.programme?.[0]?.currentStudyYear ?? "",
        startYear: data.programme?.[0]?.startYear ?? "",
        email: data.email,
        phone: data.phone,
      };
      setUserData(userObj);
    }
  }, [data]);

  // Fetch programmes for dropdown
  useEffect(() => {
    fetch("/api/programme?limit=1000")
      .then((res) => res.json())
      .then((data) => setProgrammes(data.data || []));
  }, []);

  // React Hook Form setup
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<EditUserForm>({
    defaultValues: userData
      ? {
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        programmeId: "", // set below
        startYear: userData.startYear ? Number(userData.startYear) : undefined,
        currentStudyYear: userData.year ? Number(userData.year) : undefined,
      }
      : {},
  });

  useEffect(() => {
    if (userData) {
      reset({
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        programmeId: "", // You may want to extract this from userData.programme
        startYear: userData.startYear ? Number(userData.startYear) : undefined,
        currentStudyYear: userData.year ? Number(userData.year) : undefined,
      });
    }
  }, [userData, reset]);

  // Image preview handler
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null);
    }
  };

  const onSubmit = async (values: EditUserForm) => {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("email", values.email);
    formData.append("phone", values.phone);
    if (values.password) formData.append("password", values.password);
    if (values.image && values.image[0]) formData.append("image", values.image[0]);
    formData.append("programmeId", values.programmeId);
    formData.append("startYear", String(values.startYear));
    formData.append("currentStudyYear", String(values.currentStudyYear));
    const { success } = await submit(`/api/user/${userData?.id}`, "PATCH", formData);
    if (success) {
      setModalOpen(false);
      // Optionally refetch user data here
    }
  };

  return (
    <>
      <div className="flex flex-col items-center gap-2">
        <div className="w-[120px] h-[120px] overflow-hidden rounded-full">
          {isLoading && <Skeleton className="w-full h-full" />}
          {userData !== null && (
            <Image
              width={120}
              height={120}
              src={userData && userData.image ? userData.image : " "}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
        </div>
        {isLoading && <Skeleton className="w-full h-5 pt-2" />}
        {userData !== null && <span className="text-xl font-bold">{userData?.name}</span>}
      </div>
      <div className="flex flex-col w-full items-center gap-5">
        <div className="flex flex-col font-bold w-[85%] gap-1">
          {isLoading && <Skeleton className="w-[20%] h-5" />}
          {userData !== null && <span className="text-white/60">Collage</span>}
          {isLoading && (
            <>
              <Skeleton className="w-full h-5" />
              <Skeleton className="w-[30%] h-5" />
            </>
          )}
          {userData !== null && <span>
            {userData?.college}({userData?.collegeCode})
          </span>}
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          {isLoading && <Skeleton className="w-[20%] h-5" />}
          {userData !== null && <span className="text-white/60">Programme</span>}
          {isLoading && (
            <>
              <Skeleton className="w-full h-5" />
              <Skeleton className="w-[30%] h-5" />
            </>
          )}
          {userData !== null && <span>{userData?.programme}</span>}
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          {isLoading && <Skeleton className="w-[20%] h-5" />}
          {userData !== null && <span className="text-white/60">Registration Number</span>}
          {isLoading && <Skeleton className="w-[50%] h-5" />}
          {userData !== null && <span>{userData?.regNo}</span>}
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          {isLoading && <Skeleton className="w-[20%] h-5" />}
          {userData !== null && <span className="text-white/60">Year</span>}
          {isLoading && <Skeleton className="w-[10%] h-5" />}
          {userData !== null && <span>{userData?.year}</span>}
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          {isLoading && <Skeleton className="w-[20%] h-5" />}
          {userData !== null && <span className="text-white/60">E-mail</span>}
          {isLoading && <Skeleton className="w-[50%] h-5" />}
          {userData !== null && <span>{userData?.email}</span>}
        </div>
        <div className="flex flex-col font-bold w-[85%] gap-1">
          {isLoading && <Skeleton className="w-[20%] h-5" />}
          {userData !== null && <span className="text-white/60">Phone</span>}
          {isLoading && <Skeleton className="w-[40%] h-5" />}
          {userData !== null && <span>{userData?.phone}</span>}
        </div>
      </div>
      {userData !== null && (
        <WebModal
          title="Edit User"
          buttonText="Edit User"
          buttonClassName="w-[85%] py-2 rounded-lg font-bold text-xl mt-auto cursor-pointer text-center bg-[#404040]"
          isOpen={modalOpen}
          onOpen={() => setModalOpen(true)}
          onClose={() => setModalOpen(false)}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 py-5">
            {imagePreview && <img src={imagePreview} alt="Preview" className="w-24 h-24 object-cover rounded-full  mx-auto" />}
            <div className="flex gap-4">
              <div className="flex flex-col gap-4 w-1/2">
                <label className="text-white/60 font-bold">Name</label>
                <input className="bg-[#262626] text-white rounded-xl px-3 py-2" {...register("name", { required: true })} />
                <label className="text-white/60 font-bold">Email</label>
                <input className="bg-[#262626] text-white rounded-xl px-3 py-2" {...register("email", { required: true })} />
                <label className="text-white/60 font-bold">Phone</label>
                <input className="bg-[#262626] text-white rounded-xl px-3 py-2" {...register("phone", { required: true })} />
                <label className="text-white/60 font-bold">Password (blank to keep unchanged)</label>
                <input type="password" className="bg-[#262626] text-white rounded-xl px-3 py-2" {...register("password")} />
              </div>
              <div className="flex flex-col gap-4 w-1/2">
                <label className="text-white/60 font-bold">Profile Image</label>
                <input type="file" accept="image/*" className="bg-[#262626] text-white rounded-xl px-3 py-2" {...register("image")} onChange={handleImageChange} />
                <label className="text-white/60 font-bold">Programme</label>
                <select className="bg-[#262626] text-white rounded-xl px-3 py-2" {...register("programmeId", { required: true })}>
                  <option value="">Select Programme</option>
                  {programmes.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
                  ))}
                </select>
                <label className="text-white/60 font-bold">Start Year</label>
                <input type="number" className="bg-[#262626] text-white rounded-xl px-3 py-2" {...register("startYear", { required: true })} />
                <label className="text-white/60 font-bold">Current Study Year</label>
                <input type="number" className="bg-[#262626] text-white rounded-xl px-3 py-2" {...register("currentStudyYear", { required: true })} />
              </div>
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-bold mt-2" disabled={isSubmitting || loading}>
              {isSubmitting || loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </WebModal>
      )}
    </>
  )
};

export default UserDetailsCard;
