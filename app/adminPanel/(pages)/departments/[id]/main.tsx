'use client'
import QueryError from '@/app/adminPanel/_components/queryError'
import Table from '@/app/adminPanel/_components/table'
import TableSkeleton from '@/app/adminPanel/_components/tableSkeleton'
import { IDepartments } from '@/app/adminPanel/types'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import React from 'react'

const Main = () => {
    const params = useParams()
    const queryClient = useQueryClient()
    const departmentss = queryClient.getQueryData<IDepartments>(['departments', {"search":"", "limit":10, "page":1}])
    const department = departmentss?.data?.find(department => department.id === params.id)

    const {data, isLoading, isError} = useQuery({
        queryKey: ['department', params.id],
        queryFn: async () => {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_PATH}/department/${params.id}`)
             
            if(!response.ok){
                throw new Error("There is something wrong while querying the data")
            }

            return response.json()
        },
        initialData: department,
        enabled: !department
    })
    const programmes = department?.programmes ? department.programmes : data?.programmes
  if(programmes !== undefined)return (
    <Table data={programmes} title='Programmes'/>
  )
  if(isLoading) return <TableSkeleton/>
  if(isError)return <QueryError/>
}

export default Main