'use client'
import React, { useState } from 'react'
import Main from './main'
import UnitStats from '../../_components/unitStats'
import Table from '../../_components/table'
import { useQuery } from '@tanstack/react-query'
import TableSkeleton from '../../_components/tableSkeleton'
import { IUnitType } from '../../types'

const Units = () => {
  const [selected, setSelected] = useState<'units' | 'unitTypes'>('units')

  // Fetch unitTypes data for the table when selected
  const { data: unitTypesData, isLoading: unitTypesLoading } = useQuery<IUnitType>({
    queryKey: ['unitTypes-table'],
    queryFn: async () => {
      const response = await fetch('/api/unittype?limit=1000')
      if (!response.ok) throw new Error('Failed to fetch unit types')
      return response.json()
    },
    enabled: selected === 'unitTypes',
  })

  // Prepare unitTypes table data
  const unitTypesTableData = (unitTypesData?.data || []).map((ut) => ({
    id: ut.id,
    name: ut.name,
    description: ut.description,
  }))

  return (
    <div className='flex flex-col w-[97%] py-5'>
      <UnitStats selected={selected} onSelect={setSelected} />
      <div className="bg-[#262626] rounded-xl my-4 p-5">
        {selected === 'units' && <Main />}
        {selected === 'unitTypes' && (
          <>
            {unitTypesLoading ? (
              <TableSkeleton/>
            ) : (
              <Table title="UnitTypes" data={unitTypesTableData} />
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Units