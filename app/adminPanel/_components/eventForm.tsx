"use client";
import { useSubmit } from "@/app/hooks/useSubmit";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSession } from "next-auth/react"
import { useQueryClient } from "@tanstack/react-query";
import { IEVents } from "../types";
import { format, parseISO } from "date-fns";


interface EventFormInputs {
  title: string;
  content: string;
  location: string;
  date: string;
  startTime?: string;
  endTime?: string;
  userId: string;
  media: FileList;
}

const EventForm = ({ method, id }: { method: string; id?: string; }) => {
    const queryClient = useQueryClient()
    const {data: session} = useSession()
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<EventFormInputs>({
        defaultValues: {
            title: "",
            content: "",
            location: "",
            date: "",
            startTime: "",
            endTime: "",
            userId: session?.user.id || "",
          },
    });
    
    useEffect(() => {
        const cachedEvents = queryClient.getQueryData<IEVents>(["events",{"limit":10,"page":1,"search":""}])
        if(cachedEvents){
            const foundEvent = cachedEvents.data.find((cachedEvent) => cachedEvent.id === id)
            if(foundEvent){
                reset({
                    title: foundEvent.title,
                    content: foundEvent.content,
                    location: foundEvent.location,
                    date: format(parseISO(foundEvent.date.toString()), "yyyy-MM-dd"),
                    startTime: foundEvent.startTime || "",
                    endTime: foundEvent.endTime || "",
                    userId: session?.user.id || "",
                  });
            }
        }
        reset()
    },[id, queryClient, reset])

  const { submit, loading } = useSubmit();
  
  const onSubmit = async (data: EventFormInputs) => {
      const formData = new FormData();
      
      formData.append("title", data.title);
      formData.append("content", data.content);
      formData.append("location", data.location);
      formData.append("date", data.date);
      formData.append("startTime", data.startTime || "");
      formData.append("endTime", data.endTime || "");
      formData.append("userId", data.userId);

    // Append media files
    const files = Array.from(data.media);
    formData.append("mediaLength", files.length.toString());
    files.forEach((file, index) => {
        formData.append(`media-${index + 1}`, file);
    });
    
    const { success } = await submit(
      !id?`${process.env.NEXT_PUBLIC_API_PATH}/event`:`${process.env.NEXT_PUBLIC_API_PATH}/event/${id}`,
      method,
      formData
    );
    if (!success) {
      reset();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 p-4 max-w-xl mx-auto"
    >
      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">Title</label>
        <input
          {...register("title", { required: true })}
          className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
        />
        {errors.title && (
          <span className="text-red-500">Title is required</span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">Content</label>
        <textarea
          {...register("content", { required: true })}
          className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
        />
        {errors.content && (
          <span className="text-red-500">Content is required</span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">
          Location
        </label>
        <input
          {...register("location", { required: true })}
          className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
        />
        {errors.location && (
          <span className="text-red-500">Location is required</span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">Date</label>
        <input
          type="date"
          {...register("date", { required: true })}
          className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
        />
        {errors.date && <span className="text-red-500">Date is required</span>}
      </div>

      <div className="flex justify-between gap-1">
        <div className="flex flex-col gap-2 w-[50%]">
          <label className="block text-md font-bold text-gray-300">
            Start Time
          </label>
          <input
            type="time"
            {...register("startTime")}
            className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
          />
        </div>

        <div className="flex flex-col gap-2 w-[50%]">
          <label className="block text-md font-bold text-gray-300">
            End Time
          </label>
          <input
            type="time"
            {...register("endTime")}
            className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="block text-md font-bold text-gray-300">
          Media Files
        </label>
        <input
          type="file"
          multiple
          {...register("media")}
          className="w-full px-3 py-2 bg-[#262626] border outline-0 focus:ring-0 border-gray-600 rounded-xl text-white"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Submitting..." : "Submit Event"}
      </button>
    </form>
  );
};

export default EventForm;
