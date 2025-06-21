"use client";

import { X } from "lucide-react";
import { FormEvent, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { usePostContext } from '@/app/context/PostContext';
import FormField from "./FormField";
import Button from "./Button";

interface PostNewsModalProps {
  onClose: () => void;
}

export default function PostNewsModal({ onClose }: PostNewsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { incrementNewPostCount } = usePostContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session?.user?.id || !file) {
      setError("Title, description and image are required.");
      return;
    }
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.set("type", "news");
    formData.set("userId", session.user.id);
    formData.set("availability", "true");
    formData.set("mediaLength", "1");
    formData.set("media-1", file);

    try {
      const response = await fetch("/api/post", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to create post");
      }

      incrementNewPostCount();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
      onClick={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className="bg-[#15202b] rounded-2xl w-[90vw] max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">Create a new post</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {error && <p className="text-red-500">{error}</p>}
          <FormField
            id="title"
            name="title"
            label="Title"
            placeholder="Enter the news title"
            required
          />
          <FormField
            id="content"
            name="content"
            label="Description"
            placeholder="What's happening?"
            type="textarea"
            required
          />
          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-300 mb-2">
              Image
            </label>
            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#1da1f2] file:text-white hover:file:bg-[#1a8cd8]"
              required
            />
            {imagePreview && (
              <div className="mt-4">
                <img src={imagePreview} alt="Image preview" className="rounded-lg max-h-60 w-auto" />
              </div>
            )}
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Posting..." : "Post"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
} 