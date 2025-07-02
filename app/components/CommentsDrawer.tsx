import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  Button,
} from "@heroui/react";

import React from 'react';
import { Comment } from "./CommentButton";


interface CommentsDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  comments: Comment[];
  fetching: boolean;
  newComment: string;
  setNewComment: (val: string) => void;
  loading: boolean;
  handleAddComment: () => void;
  userId: string;
  canComment?: boolean;
}

const CommentsDrawer = ({
  isOpen,
  onOpenChange,
  comments,
  fetching,
  newComment,
  setNewComment,
  loading,
  handleAddComment,
  userId,
  canComment = true,
}: CommentsDrawerProps) => {
  return (
    <Drawer isOpen={isOpen} onOpenChange={onOpenChange} placement="right">
      <DrawerContent onClick={e => e.stopPropagation()}>
        {() => (
          <>
            <DrawerHeader className="flex flex-col gap-1">Comments</DrawerHeader>
            <DrawerBody>
              {fetching ? (
                <div className="text-gray-400">Loading...</div>
              ) : (
                <div className="space-y-4 mb-4">
                  {comments.length === 0 ? (
                    <div className="text-gray-400">No comments yet.</div>
                  ) : (
                    comments.map((c, i) => (
                      <div key={i} className="bg-gray-800 rounded-lg p-3 text-white">
                        <div className="font-semibold">{c.user?.name || 'User'}</div>
                        <div className="text-sm text-gray-300">{c.content}</div>
                      </div>
                    ))
                  )}
                </div>
              )}
              {canComment && (
                <div className="flex gap-2 mt-4">
                  <input
                    className="flex-1 rounded-lg p-2 bg-gray-900 text-white border border-gray-700"
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    disabled={loading || !userId}
                  />
                  <Button
                    color="primary"
                    onPress={handleAddComment}
                    isDisabled={loading || !newComment.trim() || !userId}
                  >
                    {loading ? '...' : 'Post'}
                  </Button>
                </div>
              )}
            </DrawerBody>
            <DrawerFooter>
              <Button color="danger" variant="light" onPress={() => onOpenChange(false)}>
                Close
              </Button>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
};

export default CommentsDrawer;
