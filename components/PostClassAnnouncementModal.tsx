"use client";

import { X } from "lucide-react";
import { useRef, useState, FormEvent } from "react";
import { useSession } from "next-auth/react";
import { usePostContext } from '@/context/PostContext';
import FormField from "./FormField";
import Button from "./Button";
import Image from "next/image";

interface PostClassAnnouncementModalProps {
  onClose: () => void;
}

export default function PostClassAnnouncementModal({ onClose }: PostClassAnnouncementModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const { incrementNewPostCount } = usePostContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [mediaPreviews, setMediaPreviews] = useState<string[]>([]);

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setMediaFiles(files);
    setMediaPreviews(files.map(file => URL.createObjectURL(file)));
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session?.user?.id) {
      setError("Title and content are required.");
      return;
    }
    setIsSubmitting(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    formData.set("type", "class");
    formData.set("userId", session.user.id);
    formData.set("availability", "true");
    formData.set("mediaLength", String(mediaFiles.length));
    mediaFiles.forEach((file, i) => {
      formData.set(`media-${i + 1}`, file);
    });
    try {
      const response = await fetch("/api/post", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to create class announcement");
      }
      incrementNewPostCount();
      onClose();
    } catch (err) {
      setError((err as Error).message);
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
          <h2 className="text-xl font-bold">Post Class Announcement</h2>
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
            placeholder="Enter the announcement title"
            required
          />
          <FormField
            id="content"
            name="content"
            label="Description"
            placeholder="What's the announcement?"
            type="textarea"
            required
          />
          <div>
            <label htmlFor="media" className="block text-sm font-medium text-gray-300 mb-2">
              Media (images/videos)
            </label>
            <input
              id="media"
              name="media"
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleMediaChange}
              className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#1da1f2] file:text-white hover:file:bg-[#1a8cd8]"
            />
            {mediaPreviews.length > 0 && (
              <div className="mt-4 flex gap-2 flex-wrap">
                {mediaPreviews.map((src, idx) => (
                  <Image key={idx} src={src} alt="Media preview" className="rounded-lg max-h-32 w-auto" width={128} height={128} />
                ))}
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