"use client";
import ActivityPost from "@/app/adminPanel/_components/activityPost";
import QueryError from "@/app/adminPanel/_components/queryError";
import { UserPosts } from "@/app/adminPanel/_components/userPost";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React from "react";

const PostWrapper = () => {
  const params = useParams();
  const {
    data: posts,
    isLoading,
    isError,
  } = useQuery({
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
    <div className="px-5">
      {isLoading && <div>Loading....</div>}
      {isError && <QueryError />}
      {posts &&
        posts.data.length > 0 &&
        posts.data.map((post) => (
          <ActivityPost
            author={post.user.name}
            content={post.content}
            date={post.createdAt}
            title={post.title}
            authorImage={post.user.image}
            media={post.media}
          />
        ))}
    </div>
  );
};

export default PostWrapper;
