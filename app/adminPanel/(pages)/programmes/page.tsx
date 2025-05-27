import React from 'react'
import Table from '../../components/table'
import { programmes } from '../../components/programmes'

const Programmes = () => {
  return (
    <div className="bg-[#262626] rounded-xl my-4 w-[97%] p-5">
    <Table title='Programmes' data={programmes}/>
  </div>
  )
}

export default Programmes