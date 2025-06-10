"use client";
import { SubmitHandler, useForm } from "react-hook-form";
import { FetchData, SubmitData } from "@/actions";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { College} from "../types";

type DepartmentFormData = {
  name: string;
  code: string;
  collegeId: string | undefined;
};

type simulatedData = {
  name: string;
  code: string;
  collegeId: string;
};

// type DepartmentFormProps = {
//   defaultValues?: DepartmentFormData;
// //   onSubmit: (data: CollegeFormData) => void;
// };

export default function DepartmentForm({
  defaultValues,
}: {
  defaultValues?: simulatedData;
}) {
  const params = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DepartmentFormData>({
    defaultValues:
      defaultValues === undefined
        ? { name: "", code: "", collegeId: "" }
        : { ...defaultValues, collegeId: defaultValues.collegeId.toString(), },
  });

  const [colleges, setColleges] = useState<College[]>([]);
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const fetchColleges = async () => {
      const { data } = await FetchData(
        `${process.env.NEXT_PUBLIC_API_PATH}/college`
      );
      setColleges(data.data);
    };
    fetchColleges();
  }, []);

  const onSubmit: SubmitHandler<DepartmentFormData> = async (values) => {
    console.log(values)
    setSubmitting(true);
    toast.promise(
      SubmitData(values, `${process.env.NEXT_PUBLIC_API_PATH}/department`, "POST"),
      {
        loading: "Submitting College ...",
        success: () => {
          
          setSubmitting(false);
          return "Submitted College Successful";
        },
        error: (error) => {
          reset()
          setSubmitting(false);
          return error.message || "Error Occured";
        },
      }
    );
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 max-w-md py-5"
    >
      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">
          Department Name
        </label>
        <input
          type="text"
          {...register("name", { required: "Name is required" })}
          placeholder="Cs Department"
          className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>
      <div className="flex justify-between gap-2">
        <div className="flex flex-col gap-2 w-[50%]">
          <label className="block text-md font-bold text-gray-300">
            Department Code
          </label>
          <input
            type="text"
            {...register("code", { required: "Name is required" })}
            placeholder="CoICT"
            className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.code?.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-2 w-[50%]">
          <label className="block text-md font-bold text-gray-300">
            College
          </label>
          <select
            {...register("collegeId", { required: "Select College" })}
            className="w-full px-3 py-2.5 bg-[#262626] outline-0 focus:ring-0 border border-gray-600 rounded-xl text-white"
            value={params.id || defaultValues?.collegeId || ""}
          >
            {defaultValues?.collegeId ? (
              <option value={defaultValues.collegeId}>
                {colleges.find((college) => college.id === defaultValues.collegeId)?.code || "Unknown College"}
              </option>
            ) :
            <>
            <option value="" disabled>
              -- Select College --
            </option>
            {colleges.map((college: any) => (
              <option key={college.id} value={college.id}>
                {college.code}
              </option>
            ))}
            </>
            }
          </select>
          {errors.code && (
            <p className="text-red-500 text-sm">{errors.collegeId?.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl w-full font-bold uppercase mt-2"
      >
        Save Department
      </button>
    </form>
  );
}
