import { X } from "lucide-react";
import { useRef, useState, useEffect, FormEvent } from "react";
import { useSession } from "next-auth/react";
import Button from "./Button";
import Image from "next/image";

interface PostEventModalProps {
  onClose: () => void;
}

export default function PostEventModal({ onClose }: PostEventModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [mediaPreviews, setMediaPreviews] = useState<string[]>([]);
  const [categories, setCategories] = useState<{ id: number, name: string }[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [organizers, setOrganizers] = useState<{
    name: string;
    url: string;
    image: File | null;
    imagePreview: string | null;
  }[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  useEffect(() => {
    fetch("/api/category")
      .then(res => res.json())
      .then(data => setCategories(data.data || []));
  }, []);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setMediaFiles(files);
    setMediaPreviews(files.map(file => URL.createObjectURL(file)));
  };

  const handleOrganizerImageChange = (index: number, file: File | null) => {
    setOrganizers(orgs => orgs.map((org, i) =>
      i === index ? { ...org, image: file, imagePreview: file ? URL.createObjectURL(file) : null } : org
    ));
  };

  const addOrganizer = () => {
    setOrganizers([...organizers, { name: '', url: '', image: null, imagePreview: null }]);
  };

  const removeOrganizer = (index: number) => {
    setOrganizers(orgs => orgs.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session?.user?.id || !title || !content || !location || !date) {
      setError("Title, content, location, and date are required.");
      return;
    }
    setIsSubmitting(true);
    setError(null);
    const formData = new FormData();
    formData.set("title", title);
    formData.set("content", content);
    formData.set("location", location);
    formData.set("date", date);
    if (startTime) formData.set("startTime", startTime);
    if (endTime) formData.set("endTime", endTime);
    formData.set("userId", session.user.id);
    // Media
    formData.set("mediaLength", String(mediaFiles.length));
    mediaFiles.forEach((file, i) => {
      formData.set(`media-${i + 1}`, file);
    });
    // Categories
    formData.set("categoryLength", String(selectedCategories.length));
    selectedCategories.forEach((catId, i) => {
      formData.set(`category-${i + 1}`, String(catId));
    });
    // Organizers
    formData.set("organizersLength", String(organizers.length));
    organizers.forEach((org, i) => {
      formData.set(`organizersName-${i + 1}`, org.name);
      formData.set(`organizersUrl-${i + 1}`, org.url);
      if (org.image) formData.set(`organizersImage-${i + 1}`, org.image);
    });
    try {
      const response = await fetch("/api/event", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to create event");
      }
      setTitle("");
      setContent("");
      setLocation("");
      setDate("");
      setStartTime("");
      setEndTime("");
      setMediaFiles([]);
      setMediaPreviews([]);
      setSelectedCategories([]);
      setOrganizers([]);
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
          <h2 className="text-xl font-bold">Create Event</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {error && <p className="text-red-500">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
            <input
              className="w-full bg-[#23272b] text-[#e1e8ed] rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
              placeholder="Enter event title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              className="w-full bg-[#23272b] text-[#e1e8ed] rounded-lg py-3 px-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
              placeholder="Describe the event"
              value={content}
              onChange={e => setContent(e.target.value)}
              required
            />
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
              <input
                className="w-full bg-[#23272b] text-[#e1e8ed] rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                placeholder="Event location"
                value={location}
                onChange={e => setLocation(e.target.value)}
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-2">Date</label>
              <input
                type="date"
                className="w-full bg-[#23272b] text-[#e1e8ed] rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-2">Start Time</label>
              <input
                type="time"
                className="w-full bg-[#23272b] text-[#e1e8ed] rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                value={startTime}
                onChange={e => setStartTime(e.target.value)}
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-2">End Time</label>
              <input
                type="time"
                className="w-full bg-[#23272b] text-[#e1e8ed] rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                value={endTime}
                onChange={e => setEndTime(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Categories</label>
            <select
              multiple
              className="w-full bg-[#23272b] text-[#e1e8ed] rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
              value={selectedCategories.map(String)}
              onChange={e => {
                const options = Array.from(e.target.selectedOptions).map(opt => Number(opt.value));
                setSelectedCategories(options);
              }}
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Media (images/videos)</label>
            <input
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleMediaChange}
              className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#1da1f2] file:text-white hover:file:bg-[#1a8cd8]"
            />
            {mediaPreviews.length > 0 && (
              <div className="flex gap-2 mt-2 flex-wrap">
                {mediaPreviews.map((src, i) => (
                  <Image key={i} src={src} alt="preview" className="rounded-lg max-h-24 w-auto" width={96} height={96} />
                ))}
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Organizers</label>
            {organizers.map((org, i) => (
              <div key={i} className="flex gap-2 items-center mb-2">
                <input
                  className="bg-[#23272b] text-[#e1e8ed] rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                  placeholder="Name"
                  value={org.name}
                  onChange={e => setOrganizers(orgs => orgs.map((o, idx) => idx === i ? { ...o, name: e.target.value } : o))}
                  required
                />
                <input
                  className="bg-[#23272b] text-[#e1e8ed] rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                  placeholder="URL"
                  value={org.url}
                  onChange={e => setOrganizers(orgs => orgs.map((o, idx) => idx === i ? { ...o, url: e.target.value } : o))}
                  required
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={e => handleOrganizerImageChange(i, e.target.files?.[0] || null)}
                  className="text-sm text-gray-400"
                />
                {org.imagePreview && (
                  <Image src={org.imagePreview} alt="preview" className="rounded-lg max-h-12 w-auto" width={48} height={48} />
                )}
                <button type="button" onClick={() => removeOrganizer(i)} className="text-red-400 hover:text-red-600 ml-2">Remove</button>
              </div>
            ))}
            <Button type="button" onClick={addOrganizer} className="mt-2">Add Organizer</Button>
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