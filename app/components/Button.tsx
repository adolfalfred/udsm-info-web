import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  placeholder: string;
}

const Button: React.FC<ButtonProps> = ({ placeholder, className = '', ...props }) => {
  return (
    <button 
      className={`w-full bg-[#0864AF] px-6 py-2 text-center text-slate-white rounded-xl mt-4 font-black hover:bg-[#0864AF]/80 hover:text-slate-400 ${className}`}
      {...props}
    >
      {placeholder}
    </button>
  )
}

export default Button