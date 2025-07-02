import { X } from "lucide-react";
import { useRef, useState, useEffect, FormEvent } from "react";
import { useSession } from "next-auth/react";
import Button from "./Button";
import { useQueryClient } from '@tanstack/react-query';

interface PostFeedbackModalProps {
  onClose: () => void;
}

export default function PostFeedbackModal({ onClose }: PostFeedbackModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const [feedbackTypes, setFeedbackTypes] = useState<{ id: string, name: string }[]>([]);
  const [typeId, setTypeId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    fetch("/api/feedbacktype")
      .then(res => res.json())
      .then(data => setFeedbackTypes(data.data || []));
  }, []);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title || !description || !typeId || !session?.user?.id) {
      setSubmitError("All fields are required.");
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          typeId,
          userId: session.user.id,
        }),
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to submit feedback");
      }
      setTitle("");
      setDescription("");
      setTypeId("");
      onClose();
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
    } catch (err) {
      setSubmitError((err as Error).message);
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
          <h2 className="text-xl font-bold">Submit Feedback</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {submitError && <p className="text-red-500">{submitError}</p>}
          <div>
            <label className="text-sm text-[#1da1f2] mb-1 block">FEEDBACK TYPE:</label>
            <div className="relative">
              <select
                className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
                value={typeId}
                onChange={e => setTypeId(e.target.value)}
                required
              >
                <option value="" disabled>Select type</option>
                {feedbackTypes.map(ft => (
                  <option key={ft.id} value={ft.id}>{ft.name}</option>
                ))}
              </select>
              <svg
                className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#657786]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div>
            <label className="text-sm text-[#1da1f2] mb-1 block">TITLE:</label>
            <input
              className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
              placeholder="Enter feedback title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-sm text-[#1da1f2] mb-1 block">MESSAGE:</label>
            <textarea
              className="w-full bg-[#23272b] text-[#e1e8ed] text-base rounded-lg py-3 px-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#23272b]"
              placeholder="Type your message here."
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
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