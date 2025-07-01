"use client";
import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useSubmit } from "@/app/hooks/useSubmit";

interface UnitFormData {
  name: string;
  description: string;
  unitTypeId: string;
}

export default function UnitForm({ method, id, defaultValues }: {
  method: string;
  id?: string;
  defaultValues?: Partial<UnitFormData>;
}) {
  const { submit, loading } = useSubmit();
  const [unitTypes, setUnitTypes] = useState<{ id: string; name: string }[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UnitFormData>({
    defaultValues: defaultValues || { name: "", description: "", unitTypeId: "" },
  });

  useEffect(() => {
    fetch("/api/unittype?limit=100")
      .then((res) => res.json())
      .then((data) => setUnitTypes(data.data || []));
  }, []);

  const onSubmit: SubmitHandler<UnitFormData> = async (values) => {
    const { success } = await submit(
      !id
        ? `${process.env.NEXT_PUBLIC_API_PATH}/unit`
        : `${process.env.NEXT_PUBLIC_API_PATH}/unit/${id}`,
      method,
      //eslint-disable-next-line @typescript-eslint/no-explicit-any
      values as any
    );
    if (success) reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-2">
      <div>
        <label className="block mb-1 font-bold">Name</label>
        <input
          {...register("name", { required: "Name is required" })}
          className="w-full p-2 rounded bg-[#404040] text-white"
          placeholder="Unit name"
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
      <div>
        <label className="block mb-1 font-bold">Unit Type</label>
        <select
          {...register("unitTypeId", { required: "Unit type is required" })}
          className="w-full p-2 rounded bg-[#404040] text-white"
        >
          <option value="">Select type</option>
          {unitTypes.map((type) => (
            <option key={type.id} value={type.id}>{type.name}</option>
          ))}
        </select>
        {errors.unitTypeId && <span className="text-red-500 text-xs">{errors.unitTypeId.message}</span>}
      </div>
      <button
        type="submit"
        className="bg-[#0D6DB9] text-white font-bold py-2 px-4 rounded mt-2"
        disabled={loading}
      >
        {loading ? "Saving..." : id ? "Update Unit" : "Add Unit"}
      </button>
    </form>
  );
} 