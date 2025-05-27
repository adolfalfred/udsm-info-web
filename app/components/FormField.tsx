import React from "react";
interface Props {
  placeholder: string;
  label: string;
}
const FormField = ({ placeholder, label }: Props) => {
  return (
    <div className="mt-6 flex flex-col justify-center items-start w-full">
      <label className="text-slate-400 capitalize">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="border border-slate-400 text-slate-400 p-4 rounded-lg mt-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none w-full bg-black/80 placeholder:text-sm"
      />
    </div>
  );
};

export default FormField;
