"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { useSubmit } from "../../../hooks/useSubmit";

interface UnitTypeFormData {
  name: string;
  description: string;
}

export default function UnitTypeForm({ method, id, defaultValues }: {
  method: string;
  id?: string;
  defaultValues?: Partial<UnitTypeFormData>;
}) {
  const { submit, loading } = useSubmit();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UnitTypeFormData>({
    defaultValues: defaultValues || { name: "", description: "" },
  });

  const onSubmit: SubmitHandler<UnitTypeFormData> = async (values) => {
    const { success } = await submit(
      !id
        ? `/api/unittype`
        : `/api/unittype/${id}`,
      method,
      //eslint-disable-next-line @typescript-eslint/no-explicit-any
      values as any
    );
    if (success && !id) reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-2">
      <div>
        <label className="block mb-1 font-bold">Name</label>
        <input
          {...register("name", { required: "Name is required" })}
          className="w-full p-2 rounded bg-[#404040] text-white"
          placeholder="Unit type name"
        />
        {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
      </div>
      <div>
        <label className="block mb-1 font-bold">Description</label>
        <textarea
          {...register("description")}
          className="w-full p-2 rounded bg-[#404040] text-white"
          placeholder="Description"
        />
      </div>
      <button
        type="submit"
        className="bg-[#0D6DB9] text-white font-bold py-2 px-4 rounded mt-2"
        disabled={loading}
      >
        {loading ? "Saving..." : id ? "Update Unit Type" : "Add Unit Type"}
      </button>
    </form>
  );
} 