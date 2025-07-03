'use client'
import QueryError from '@/app/adminPanel/_components/queryError'
import Table from '@/app/adminPanel/_components/table'
import TableSkeleton from '@/app/adminPanel/_components/tableSkeleton'
import { IColleges } from '@/app/adminPanel/types'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import React from 'react'

const Main = () => {
    const params = useParams()
    const queryClient = useQueryClient()
    const colleges = queryClient.getQueryData<IColleges>(['colleges', {"search":"", "limit":10, "page":1}])
    const college = colleges?.data?.find(college => college.id === params.id)

    const {data, isLoading, isError} = useQuery({
        queryKey: ['college', params.id],
        queryFn: async () => {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_PATH}/college/${params.id}`)
             
            if(!response.ok){
                throw new Error("There is something wrong while querying the data")
            }

            return response.json()
        },
        initialData: college,
        enabled: !college
    })
    const departments = college?.departments ? college.departments : data?.departments
  if(departments !== undefined)return (
    <Table data={departments} title='Departments'/>
  )
  if(isLoading) return <TableSkeleton/>
  if(isError)return <QueryError/>
}

export default Main