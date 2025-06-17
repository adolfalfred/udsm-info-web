import React from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';

interface SelectFieldProps {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  error?: string;
  registration: UseFormRegisterReturn; // React Hook Form register props
}

const SelectField: React.FC<SelectFieldProps> = ({
  label,
  name,
  options,
  error,
  registration,
}) => {
  return (
    <div className="mt-6 flex flex-col justify-center items-start w-full">
      <label htmlFor={name} className="text-slate-400 capitalize">{label}</label>
      <select
        id={name}
        {...registration}
        className={`border ${error ? 'border-red-500' : 'border-slate-400'} text-slate-400 p-4 rounded-lg mt-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none w-full bg-black/80`}
      >
        <option value="">Select a {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default SelectField; 