import { SubmitHandler, useForm } from "react-hook-form";
import { departments } from "./departments";
import { SubmitData } from "@/actions";
import { toast } from "sonner";

type DepartmentFormData = {
  name: string;
  code: string;
  years: number | undefined;
  departmentId: number | undefined;
};

type simulatedData = {
  name: string;
  code: string;
  departmentId: number;
  years: number;
};

// type DepartmentFormProps = {
//   defaultValues?: DepartmentFormData;
// //   onSubmit: (data: CollegeFormData) => void;
// };

export default function ProgrammeForm({
  defaultValues,
}: {
  defaultValues?: simulatedData;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DepartmentFormData>({
    defaultValues:
      defaultValues === undefined
        ? {
            name: "",
            code: "",
            departmentId: undefined,
            years: undefined,
          }
        : { ...defaultValues },
  });
  const Udsmdepartments = departments
  const onSubmit: SubmitHandler<DepartmentFormData> = async (values) => {
    toast.promise(SubmitData(values, `${process.env.NEXT_PUBLIC_API_PATH}/programme`,"POST"),{
      loading: "Submitting Data ...",
      success: "Successfull Submitted",
      error: (error) => {
        console.log(error)
        return `${error?.message || "Error!"}`
      }
    })
    console.log(values)
  }
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 max-w-md py-5"
    >
      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">
          Programme Name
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
            Programme Code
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
            Programme Duration
          </label>
          <input
            type="text"
            {...register("years", { required: "Duration is required" })}
            placeholder="CoICT"
            className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.years?.message}</p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">
          Department
        </label>
        <select
          {...register("departmentId", { required: "Select College" })}
          className="w-full px-3 py-2.5 bg-[#262626] outline-0 focus:ring-0 border border-gray-600 rounded-xl text-white"
        >
          {Udsmdepartments.map((department) => (
            <option key={department.id} value={department.id}>
              {department.code}
            </option>
          ))}
        </select>
        {/* <input
          type="text"
          placeholder="CoICT"
          {...register("code", { required: "Code is required" })}
        /> */}
        {errors.code && (
          <p className="text-red-500 text-sm">{errors.departmentId?.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl w-full font-bold uppercase mt-2 focus:ring-0 outline-0"
      >
        Save Programme
      </button>
    </form>
  );
}
