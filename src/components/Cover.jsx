import { useEffect, useRef, useState } from "react";
import Coverbg from "../assets/images/1.jpg";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdMusicOff } from "react-icons/md";
import { MdMusicNote } from "react-icons/md";
import music from "../assets/music/So Far, So Good.mp3"; // pastikan path-nya benar

export default function Cover({ isOpened, onOpen }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);

  // 🎵 Mainkan musik otomatis saat isOpened aktif
  useEffect(() => {
    if (isOpened) {
      const audio = new Audio(music);
      audio.loop = true;
      audio.volume = 0.6;
      audio.play().catch((err) => console.warn("Autoplay dicegah:", err));
      audioRef.current = audio;

      return () => {
        audio.pause();
        audio.currentTime = 0;
      };
    }
  }, [isOpened]);

  // 🎚️ Fungsi toggle play/pause
  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <div
      className="w-full h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${Coverbg})`,
      }}
    >
      <div className="flex flex-col h-full py-11 px-10 space-y-6 bg-stone-800/50">
        <p className="tracking-widest text-white text-md font-bold">
          WEDDING ANNOUNCEMENT
        </p>
        <h1 className="text-white text-7xl font-serif ">
          TIFFANY & <br /> JARED
        </h1>
        <p className="text-white text-sm noto-serif-200 noto-serif-italic leading-[2.0]">
          "Aku ingin mencintaimu dengan sederhana; dengan kata yang tak sempat
          diucapkan kayu kepada api yang menjadikannya abu. Aku ingin
          mencintaimu dengan sederhana; dengan isyarat yang tak sempat
          disampaikan awan kepada hujan yang menjadikannya tiada."
          <br /> – Sapardi Djoko Damono
        </p>
        {!isOpened ? (
          <div></div>
        ) : (
          <div className="absolute bottom-0 left-0 p-3 flex gap-1">
            <div className="h-8 w-8 bg-gray-200/60 rounded-full items-center justify-center flex cursor-pointer text-white">
              <RxHamburgerMenu />
            </div>
            <div
              onClick={toggleMusic}
              className="h-8 w-8 bg-gray-200/60 rounded-full items-center justify-center flex cursor-pointer text-white"
            >
              {isPlaying ? <MdMusicNote /> : <MdMusicOff />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
