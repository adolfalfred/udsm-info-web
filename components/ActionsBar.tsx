import LikeButton from './LikeButton';
import CommentButton from './CommentButton';
import { Post } from '@/app/(pages)/types';
import { useSession } from 'next-auth/react';

interface ActionsBarProps {
  post: Post;
}

const ActionsBar = ({ post }: ActionsBarProps) => {
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;
  // Use backend values for like/comment counts
  const likeCount = post.likes;
  const commentCount = post.comments;
  // Check if the current user has liked this post
  const liked = Array.isArray(post.postLikes) && currentUserId
    ? (post.postLikes as unknown as Array<{ userId: string }>).some((like) => like.userId === currentUserId)
    : false;

  return (
    <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-gray-800">
      <LikeButton postId={post.id} initialLikeCount={likeCount} initiallyLiked={liked} />
      <CommentButton postId={post.id} commentCount={commentCount} />
    </div>
  );
};

export default ActionsBar; 