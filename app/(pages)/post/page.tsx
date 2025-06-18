import React from 'react'

const PostPage = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-start pt-24">
      <div className="bg-black w-[90%] max-w-lg rounded-2xl p-8 shadow-2xl border border-[#1da1f2] relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#14171a] text-2xl font-bold hover:text-red-400 transition-colors"
          aria-label="Close Modal"
        >
          ×
        </button>
        <h2 className="text-xl font-bold text-[#1da1f2] mb-6">Create Post</h2>
        <form>
          <textarea
            className="w-full bg-[#f1f1f1] text-[#14171a] text-base rounded-lg py-3 px-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#1da1f2] border border-[#e1e8ed] h-32 mb-4"
            placeholder="What's happening?"
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#eaebec] to-[#657786] text-white font-bold py-3 rounded-lg hover:from-[#42a4d4] hover:to-[#53b1e0] transition-all"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostPage;
