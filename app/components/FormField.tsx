import React from "react";

interface Props {
  placeholder: string;
  label: string;
  name: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  [key: string]: any; // Allow additional props from register
}

const FormField = ({ placeholder, label, name, type = "text", value, onChange, error, ...props }: Props) => {
  return (
    <div className="mt-6 flex flex-col justify-center items-start w-full">
      <label className="text-slate-400 capitalize">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`border ${error ? 'border-red-500' : 'border-slate-400'} text-slate-400 p-4 rounded-lg mt-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none w-full bg-black/80 placeholder:text-sm`}
        {...props}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default FormField;
