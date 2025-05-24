import React from "react";

const ActivityPost = ({ images }: { images?: boolean }) => {
  return (
    <div className="flex flex-col gap-4 border-l-1 border-white/20 pl-6 relative pb-7">
      <div className="w-[30px] h-[30px] rounded-full overflow-hidden absolute -left-4">
        <img
          src="https://img.freepik.com/free-photo/man-holding-notebook-standing-outside_23-2147657168.jpg?ga=GA1.1.2112773774.1747647797&semt=ais_hybrid&w=740"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex justify-between items-center">
        <span>
          <span className="font-bold">Mshana, Moody A</span> posted at{" "}
          <span className="font-bold">13:00</span>
        </span>
        <div className="hover:bg-red-500/30 p-2 rounded-full cursor-pointer">
          <svg
            stroke="red-700"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            className="size-5 stroke-red-500"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
        </div>
      </div>
      <div className="flex w-full">
        <p className="bg-[#404040] p-3 rounded-xl text-white/60 w-[70%]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero
          molestias aperiam quis voluptates expedita minima obcaecati
          repellendus, ut animi cum? Voluptatem officia autem est delectus enim
          quia, explicabo officiis exercitationem quae quidem ips distinctio
          impedit suscipit illo atque aliquam ipsum.
        </p>
        {images && (
          <div className="w-[30%] flex gap-3 px-3">
            <div className="bg-red-900 w-[33%] rounded-xl overflow-hidden">
              <img
                src="https://img.freepik.com/free-photo/man-holding-notebook-standing-outside_23-2147657168.jpg?ga=GA1.1.2112773774.1747647797&semt=ais_hybrid&w=740"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="bg-red-900 w-[33%] rounded-xl overflow-hidden">
              <img
                src="https://img.freepik.com/free-photo/man-holding-notebook-standing-outside_23-2147657168.jpg?ga=GA1.1.2112773774.1747647797&semt=ais_hybrid&w=740"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="bg-red-900 w-[33%] rounded-xl overflow-hidden">
              <img
                src="https://img.freepik.com/free-photo/man-holding-notebook-standing-outside_23-2147657168.jpg?ga=GA1.1.2112773774.1747647797&semt=ais_hybrid&w=740"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityPost;
