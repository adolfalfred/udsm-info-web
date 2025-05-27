import React from 'react'
import { udsmColleges } from '../../components/colleges'
import Table from '../../components/table'


const Colleges = () => {
  return (
    <div className="bg-[#262626] rounded-xl my-4 w-[97%] p-5">
    <Table title='Colleges' data={udsmColleges}/>
  </div>
  )
}

export default Colleges