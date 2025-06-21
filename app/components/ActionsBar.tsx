import LikeButton from './LikeButton';
import CommentButton from './CommentButton';

const ActionsBar = () => {
  return (
    <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-gray-800">
      <LikeButton />
      <CommentButton />
    </div>
  );
};

export default ActionsBar; 