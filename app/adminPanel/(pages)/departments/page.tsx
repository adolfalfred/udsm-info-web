import React from 'react'
import Table from '../../components/table'
import { departments } from '../../components/departments'

const Departments = () => {
  return (
    <div className="bg-[#262626] rounded-xl my-4 w-[97%] p-5">
    <Table title='Depatments' data={departments}/>
  </div>
  )
}

export default Departments