import { SubmitData } from "@/actions";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

type CollegeFormData = {
  name: string;
  code: string;
};

type CollegeFormProps = {
  defaultValues?: CollegeFormData;
  id?: string;
  method: string;
  //   onSubmit: (data: CollegeFormData) => void;
};

export default function CollegeForm({ defaultValues, method, id }: CollegeFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CollegeFormData>({
    defaultValues:
      defaultValues === undefined
        ? { name: "", code: "" }
        : { ...defaultValues },
  });
  const onSubmit: SubmitHandler<CollegeFormData> = async (values) => {
    console.log(values)
    setSubmitting(true);
    toast.promise(
      SubmitData(values, `${process.env.NEXT_PUBLIC_API_PATH}/college${id && "/"+id}`, method),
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

  const [Submitting, setSubmitting] = useState(false);
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md py-5">
      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">
          College Name
        </label>
        <input
          type="text"
          {...register("name", { required: "Name is required" })}
          placeholder="Collage of Information and Communication Technology"
          className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">
          College Code
        </label>
        <input
          type="text"
          placeholder="CoICT"
          {...register("code", { required: "Code is required" })}
          className="w-full px-3 py-2 bg-[#262626] outline-0 focus:ring-0 border border-gray-600 rounded-xl text-white"
        />
        {errors.code && (
          <p className="text-red-500 text-sm">{errors.code.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl w-full font-bold uppercase mt-2"
        disabled={Submitting}
      >
        {Submitting ? "Submitting..." : "Submit College"}
      </button>
    </form>
  );
}
