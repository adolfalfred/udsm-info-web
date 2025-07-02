import React from "react";
import { Drawer, DrawerContent, DrawerHeader, DrawerBody } from "@heroui/react";
import { useCommentsQuery } from "../(pages)/users/[id]/commentsQuery";

interface CommentsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  postId: string;
}

const CommentsDrawer: React.FC<CommentsDrawerProps> = ({ isOpen, onClose, postId }) => {
  const { data, isLoading } = useCommentsQuery(postId);

  return (
    <Drawer isOpen={isOpen} onClose={onClose}>
      <DrawerContent className="bg-[#262626] max-w-md w-full">
        <DrawerHeader className="text-xl font-bold text-white/90 border-b border-white/10">Comments</DrawerHeader>
        <DrawerBody className="p-4 flex flex-col gap-4">
          {isLoading ? (
            <div className="text-white/60">Loading comments...</div>
          ) : data && data.length > 0 ? (
            data.map((comment) => (
              <div key={comment.id} className="flex gap-3 items-start bg-[#404040] rounded-lg p-3">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <img src={comment.user.image || ''} alt={comment.user.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-white/90">{comment.user.name}</span>
                  <span className="text-white/70 text-sm mt-1">{comment.content}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-white/60">No comments yet.</div>
          )}
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default CommentsDrawer; 