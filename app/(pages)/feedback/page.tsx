"use client";

import React, { useState } from "react";

interface Feedback {
  id: string;
  description: string;
  date: string;
  status: "SUBMITTED" | "REVIEWED" | "PENDING";
  imageUrl?: string;
}

const feedbacks: Feedback[] = [
  {
    id: "3329PSLEBDASSEVD",
    description:
      "Lorem ipsum dolor sit amet consectetur. Ag arcu eiusmod. monis on oc ultrices voluptatem eu ac ultricesLoiem ipsum dolor tuf ciner consectetur ...",
    date: "18 Nov 2024, 20:00",
    status: "SUBMITTED",
  },
  {
    id: "SS2E9S125DASSEVD",
    description:
      "Lorem ipsum dolor sit amet consectetur. Ag arcu ov eiusmod monis on oc ultrices voluptatem eu ac ultricesLorem ipsum dole tuf ciner consectetur ...",
    date: "18 Nov 2024, 20:00",
    status: "REVIEWED",
    // imageUrl: 'https://via.placeholder.com/300x200',
  },
  {
    id: "SS2E9S126DASSEVD", // Changed ID to ensure uniqueness
    description:
      "Lorem ipsum dolor sit amet consectetur. Ag arcu ov eiusmod monis on oc ultrices voluptatem eu ac ultricesLorem ipsum dole tuf ciner consectetur ...",
    date: "18 Nov 2024, 20:00",
    status: "PENDING",
  },
  {
    id: "SS2E9S1250ASSEVD",
    description:
      "Lorem ipsum dolor sit amet consectetur. Ag arcu ov eiusmod monis on oc ultrices voluptatem eu ac ultricesLorem ipsum dole tuf ciner consectetur ...",
    date: "18 Nov 2024, 20:00",
    status: "REVIEWED",
  },
  {
    id: "SS2E9SL25DASSEVD",
    description:
      "Lorem ipsum dolor sit amet consectetur. Ag arcu ov eiusmod monis on oc ultrices voluptatem eu ac ultricesLorem ipsum dole tuf ciner consectetur ...",
    date: "18 Nov 2024, 20:00",
    status: "SUBMITTED",
    // imageUrl: 'https://via.placeholder.com/300x200',
  },
];

const FeedbackPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission logic (e.g., send data to backend)
    console.log("Form submitted");
    toggleModal(); // Close modal after submission
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 sticky top-0 z-10 flex justify-between items-center">
        <h1 className="text-xl font-bold">FEEDBACKS</h1>
        <svg className="h-6 w-6" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="1.5">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
          />
        </svg>
      </header>

      {/* Feedback List */}
      <div className="flex-1 px-4 py-2 overflow-auto">
        {feedbacks.map((feedback) => (
          <div key={feedback.id} className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm text-gray-400">FEEDBACK ID: {feedback.id}</p>
              <div className="flex items-center">
                <p
                  className={`text-xs font-semibold ${
                    feedback.status === "SUBMITTED"
                      ? "text-blue-500"
                      : feedback.status === "REVIEWED"
                      ? "text-green-500"
                      : "text-yellow-500"
                  }`}
                >
                  {feedback.status}
                </p>
                <div
                  className={`h-3 w-3 rounded-full ml-1.5 ${
                    feedback.status === "SUBMITTED"
                      ? "bg-blue-500"
                      : feedback.status === "REVIEWED"
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }`}
                />
              </div>
            </div>
            <p className="text-sm text-gray-300">{feedback.description}</p>
            {feedback.imageUrl && (
              <img src={feedback.imageUrl} alt="Feedback image" className="w-full h-auto rounded-lg mt-2" />
            )}
            <p className="text-xs text-gray-500 mt-1">{feedback.date}</p>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button onClick={toggleModal} className="fixed bottom-20 right-4">
        <div className="bg-green-500 h-14 w-14 rounded-full flex items-center justify-center shadow-lg">
          <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start pt-20">
          <div className="bg-[#1f1f1f] w-[90%] max-w-md rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-white">Submit Feedback</h2>
              <button
                onClick={toggleModal}
                className="text-white text-xl font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-300 block mb-1">FEEDBACK TYPE:</label>
                  <div className="relative">
                    <select
                      className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500"
                      defaultValue="Suggestion"
                    >
                      <option>Suggestion</option>
                      <option>Complaint</option>
                      <option>Request</option>
                    </select>
                    <svg
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500"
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
                  <label className="text-sm text-gray-300 block mb-1">ADDRESS TO:</label>
                  <div className="relative">
                    <select
                      className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500"
                      defaultValue="Department of Examinations"
                    >
                      <option>Department of Examinations</option>
                      <option>Student Affairs</option>
                      <option>Administration</option>
                    </select>
                    <svg
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500"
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
                  <label className="text-sm text-gray-300 block mb-1">MESSAGE:</label>
                  <textarea
                    className="w-full bg-gray-800 text-white text-sm rounded-lg py-2 px-3 h-24 resize-none focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Type your message here."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600"
                >
                  POST
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackPage;