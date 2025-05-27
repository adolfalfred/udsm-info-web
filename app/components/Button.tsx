import React from 'react'

const Button = ({placeholder,onClick}:{placeholder: string, onClick?: ()=> void}) => {
  return (
    <button onClick={onClick} className='w-full bg-[#0864AF] px-6 py-2 text-center text-slate-white rounded-xl mt-4 font-black hover:bg-[#0864AF]/80 hover:text-slate-400'>{placeholder}</button>
  )
}

export default Button