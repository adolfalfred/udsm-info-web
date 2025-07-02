"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { useRef } from "react";
import "swiper/css/autoplay";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

interface MediaItem {
  url: string;
  blur: string | null;
  width: number | null;
  height: number | null;
  duration: number | null;
}

interface Media {
  [key: string]: MediaItem;
}

interface ImageSliderProps {
  media?: Media;
}

export default function ImageSlider({ media }: ImageSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  const goNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  const goPrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  // Convert media object to array for mapping
  const mediaArray = media ? Object.values(media) : [];

  // If no media, show placeholder or return null
  if (!media || mediaArray.length === 0) {
    return (
      <div className="w-full h-full bg-[#404040] rounded-xl flex items-center justify-center">
        <span className="text-white/60">No images available</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-hidden rounded-xl relative">
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={false}
        pagination={{ clickable: true }}
        className="w-full h-full"
        loop={mediaArray.length > 1}
        autoplay={
          mediaArray.length > 1
            ? {
                delay: 3000,
                disableOnInteraction: false,
              }
            : false
        }
        centeredSlides={true}
      >
        {mediaArray.map((item, index) => {
          const isVideo =
            typeof item.url === "string" &&
            /\.(mp4|webm|ogg)$/i.test(item.url.split("?")[0]);
          return (
            <SwiperSlide key={index}>
              <div className="w-full h-full flex justify-center items-center rounded-xl">
                {isVideo ? (
                  <video
                    src={item.url}
                    controls
                    className="w-full h-full object-cover rounded-xl"
                    poster={typeof item.blur === "string" ? item.blur : undefined}
                  />
                ) : (
                  <img
                    src={item.url}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-full object-cover rounded-xl"
                  />
                )}
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
      
      {/* Custom Previous Button - only show if there are multiple images */}
      {mediaArray.length > 1 && (
        <button
          onClick={goPrev}
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black transition z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
        </button>
      )}
      
      {/* Custom Next Button - only show if there are multiple images */}
      {mediaArray.length > 1 && (
        <button
          onClick={goNext}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black transition z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
