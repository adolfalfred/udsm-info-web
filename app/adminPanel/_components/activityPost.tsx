import React, { useState } from "react";
import { format } from "date-fns";
import { Media } from "../types";
import DeleteIcon from "./deleteIcon";
import Image from "next/image";
import WebModal from "./modal";
import LikeCommentStats from "./likeCommentStats";

const ActivityPost = ({
  id,
  media,
  author,
  date,
  content,
  title,
  authorImage,
  likes,
  comments,
}: {
  id: string;
  media: Media;
  author: string;
  date: string;
  content: string;
  title: string;
  authorImage: string;
  likes: number;
  comments: number;
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMedia, setModalMedia] = useState<{
    url: string;
    blur: string | null;
    width: number | null;
    height: number | null;
    duration: number | null;
  } | null>(null);
  const [modalIsVideo, setModalIsVideo] = useState(false);

  const handleMediaClick = (item: {
    url: string;
    blur: string | null;
    width: number | null;
    height: number | null;
    duration: number | null;
  }) => {
    const isVideo =
      typeof item.url === "string" &&
      /\.(mp4|webm|ogg)$/i.test(item.url.split("?")[0]);
    setModalMedia(item);
    setModalIsVideo(isVideo);
    setModalOpen(true);
  };

  return (
    <div className="flex flex-col gap-4 border-l-1 border-white/20 pl-6 relative pb-7">
      <div className="w-[30px] h-[30px] rounded-full overflow-hidden absolute -left-4">
        <img
          src={authorImage || ""}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex justify-between items-center">
        <span>
          <span className="font-bold capitalize">{author}</span> posted at{" "}
          <span className="font-bold">{format(date, "dd MMM yyyy")}</span> on{" "}
          <span className="font-bold">{format(date, "hh:mm a")}</span>
        </span>
        <DeleteIcon url={`${process.env.NEXT_PUBLIC_API_PATH}/post/${id}`} />
      </div>
      <div className="flex w-full">
        <div className="bg-[#404040] p-3 flex flex-col gap-2 rounded-xl text-white/60 w-[70%]">
          <span className="text-white font-bold text-xl">{title}</span>
          <p>{content}</p>
          <LikeCommentStats likes={likes} comments={comments} postId={id} />
        </div>
        {media && (
          <div className="w-[30%] flex gap-3 px-3">
            {Object.keys(media).map((key) => {
              const item = media[key];
              if (!item) return null;
              const isVideo =
                typeof item.url === "string" &&
                /\.(mp4|webm|ogg)$/i.test(item.url.split("?")[0]);
              return (
                <div
                  className="bg-red-900 w-[33%] rounded-xl overflow-hidden cursor-pointer"
                  key={key}
                  onClick={() => handleMediaClick(item)}
                >
                  {isVideo ? (
                    <video
                      src={item.url}
                      controls
                      className="h-full w-full object-cover rounded-xl"
                      poster={
                        typeof item.blur === "string" ? item.blur : undefined
                      }
                      style={{ pointerEvents: "none" }}
                    />
                  ) : (
                    <Image
                      alt={`${title}`}
                      height={item?.height || 200}
                      width={item?.width || 200}
                      src={item?.url || ""}
                      placeholder={item?.blur ? "blur" : "empty"}
                      blurDataURL={item?.blur ? item.blur : undefined}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <WebModal
        title={modalIsVideo ? "Video" : "Image"}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      >
        {modalMedia && (
          <div className="flex items-center justify-center w-full h-full min-h-[300px]">
            {modalIsVideo ? (
              <video
                src={modalMedia.url}
                controls
                autoPlay
                className="max-h-[70vh] max-w-full rounded-xl bg-black"
                poster={
                  typeof modalMedia.blur === "string"
                    ? modalMedia.blur
                    : undefined
                }
                style={{ background: "black" }}
              />
            ) : (
              <Image
                alt={title}
                src={modalMedia.url}
                width={modalMedia.width || 600}
                height={modalMedia.height || 400}
                className="max-h-[70vh] max-w-full rounded-xl"
                placeholder={modalMedia.blur ? "blur" : "empty"}
                blurDataURL={modalMedia.blur ? modalMedia.blur : undefined}
              />
            )}
          </div>
        )}
      </WebModal>
    </div>
  );
};

export default ActivityPost;
