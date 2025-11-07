import { FaArrowDown } from "react-icons/fa6";
import background from "../assets/images/2.jpg";
import SecondAnnouncement from "./SecondAnnouncment";

export default function Announcement({ isOpened, onOpen }) {
  return (
    <div className="w-full min-h-screen flex flex-col items-center relative">
      {!isOpened ? (
        <div
          className="min-h-screen w-full bg-cover"
          style={{
            backgroundImage: `url(${background})`,
          }}
        >
          <div className="bg-stone-900/50 min-h-screen">
            <div className="h-1/4 flex flex-col items-center pt-23">
              <p className="text-white text-md font-bold">
                WEDDING ANNOUNCEMENT
              </p>
            </div>
            <div className="h-3/4 flex flex-col items-center pt-32">
              <h1 className="text-white text-4xl font-serif">
                TIFFANY & JARED
              </h1>
              <p className="italic mt-2 text-white text-3xl noto-serif-100 noto-serif-italic">#TImetoshaRE</p>
              <button
                onClick={onOpen}
                className="bg-white mt-20 hover:bg-white/70 py-1 px-10 transition-all noto-serif-100 noto-serif-italic cursor-pointer"
              >
                Open
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full">
          <SecondAnnouncement />
        </div>
      )}
    </div>
  );
}
