"use client";
import ActivityPost from "@/app/adminPanel/_components/activityPost";
import ActivityPostSkeleton from "@/app/adminPanel/_components/skeletons/activityPostSkeleton";
import QueryError from "@/app/adminPanel/_components/queryError";
import { IPosts } from "@/app/adminPanel/types";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React from "react";

const PostWrapper = () => {
  const params = useParams();
  const {
    data: posts,
    isLoading,
    isError,
  } = useQuery<IPosts>({
    queryKey: ["posts", params.id],
    queryFn: async () => {
      const response = await fetch(`/api/post?user=${params.id}`, {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }
      return response.json();
    },
  });
  return (
    <div className="p-5 h-full">
      {isLoading && Array.from({ length: 4 }).map((_, index) => <ActivityPostSkeleton key={index} />)}
      {isError && <QueryError />}
      {posts &&
        posts.data.length > 0 &&
        posts.data.map((post) => (
          <ActivityPost
            key={post.id}
            id={post.id}
            author={post.user.name}
            content={post.content}
            date={post.createdAt.toString()}
            title={post.title}
            authorImage={post.user.image}
            media={post.media}
            likes={post.likes}
            comments={post.comments}
          />
        ))}
      {posts && posts.data.length === 0 && (
        <div className="h-full flex flex-col justify-center gap-5 items-center text-xl font-bold">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-search-x-icon lucide-search-x size-16"
          >
            <path d="m13.5 8.5-5 5" />
            <path d="m8.5 8.5 5 5" />
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span>Sorry!! No posts associated to this user</span>
        </div>
      )}
    </div>
  );
};

export default PostWrapper;
