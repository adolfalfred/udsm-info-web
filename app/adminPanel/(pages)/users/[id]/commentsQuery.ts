import { useQuery } from "@tanstack/react-query";

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    image: string;
  };
}

export function useCommentsQuery(postId: string) {
  return useQuery<Comment[]>({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const res = await fetch(`/api/post/comment?post=${postId}`);
      if (!res.ok) throw new Error("Failed to fetch comments");
      const data = await res.json();
      return data.data as Comment[];
    },
    staleTime: 60 * 1000, // 1 minute
  });
} 