import React from 'react';
import { Post } from '@/app/(pages)/types';
import ActionsBar from './ActionsBar';
import Image from "next/image"

interface NewsCardProps {
  post?: Post;
  isLoading?: boolean;
  onClick?: () => void;
  onHover?: () => void;
}

const NewsCard = React.forwardRef<HTMLDivElement, NewsCardProps>(({ post, isLoading, onClick, onHover }, ref) => {
  const date = post ? new Date(post.createdAt) : null;
  const formattedTime = date ? date.toLocaleString() : '';

  const image = post?.media && Object.values(post.media).length > 0
    ? Object.values(post.media)[0]
    : null;

  if (isLoading) {
    return (
      <div className="bg-[#23272b] p-6 rounded-2xl shadow-lg border border-[#23272b] animate-pulse" ref={ref}>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-700"></div>
          <div className="flex-1 space-y-4">
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/4"></div>
            <div className="space-y-2 pt-2">
              <div className="h-4 bg-gray-700 rounded"></div>
              <div className="h-4 bg-gray-700 rounded w-5/6"></div>
            </div>
            <div className="h-48 bg-gray-700 rounded-xl mt-4"></div>
            <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-gray-800">
              <div className="flex items-center space-x-2">
                <div className="h-5 w-5 bg-gray-700 rounded-full"></div>
                <div className="h-4 w-8 bg-gray-700 rounded"></div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-5 w-5 bg-gray-700 rounded-full"></div>
                <div className="h-4 w-8 bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) return null;

  return (
    <div
      ref={ref}
      className="bg-[#23272b] p-6 rounded-2xl shadow-lg border border-[#23272b] hover:border-[#1da1f2] transition-all flex flex-col gap-4"
      onClick={e => {
        if (typeof window !== 'undefined' && (window as any).__drawerJustClosed) {
          (window as any).__drawerJustClosed = false;
          return;
        }
        let el = e.target as HTMLElement | null;
        while (el) {
          const tag = el.tagName;
          if (
            tag === 'BUTTON' ||
            tag === 'INPUT' ||
            tag === 'TEXTAREA' ||
            tag === 'SELECT' ||
            tag === 'LABEL' ||
            el.getAttribute('role') === 'button' ||
            el.tabIndex === 0
          ) return;
          el = el.parentElement;
        }
        if (onClick) onClick();
      }}
      onMouseEnter={onHover}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-[#181c20] border-2 border-[#1da1f2] shadow">
          <Image
          src={post.user?.image || '/udsm-logo.png'}
          className="w-full h-full object-cover object-center" alt="avatar"
          height={500}
          width={500}
          />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-lg text-[#e1e8ed]">{post.title}</p>
              <p className="text-sm text-[#1da1f2] font-mono">@{post.user?.name || 'Unknown'}</p>
            </div>
            <div className="text-[#657786] flex items-center gap-2">
              <span className="text-sm">{formattedTime}</span>
              <button className="text-lg leading-none hover:text-[#1da1f2] transition">⋯</button>
            </div>
          </div>
          <p className="mt-2 text-base text-[#b0b8bf]">{post.content}</p>
          {image && image?.url && (
            <div className="overflow-hidden rounded-xl mt-4 aspect-video transition-transform"
            style={image.blur ? { backgroundImage: `url(${image.blur})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
            >
              <Image
              src={image.url}
              className="w-full h-full object-cover object-center duration-300 hover:scale-105"
              alt={`${post.title}`}
              height={image?.height || 1920}
              width={image?.width || 720}
              placeholder={image?.blur ? "blur" : "empty"}
              blurDataURL={image?.blur ? image.blur : undefined}
              />
            </div>
          )}
          <ActionsBar post={post} />
        </div>
      </div>
    </div>
  );
});

NewsCard.displayName = 'NewsCard';

export default NewsCard;
