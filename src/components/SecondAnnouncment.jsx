import { useState, useEffect, useRef } from "react";
import { FaArrowDown } from "react-icons/fa6";
import img1 from "../assets/images/1.jpg";
import img2 from "../assets/images/2.jpg";
import img3 from "../assets/images/3.jpg";
import img4 from "../assets/images/4.jpg";
import img5 from "../assets/images/5.jpg";
import Opening from "./Opening";

export default function SecondAnnouncement() {
  const images = [img1, img2, img3, img4, img5];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const openingRef = useRef(null); // 👈 ref untuk bagian Opening

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3500); // Ganti gambar setiap 3.5 detik

    return () => clearInterval(interval);
  }, [images.length]);

  // Fungsi untuk scroll ke bagian Opening
  const handleScrollToOpening = () => {
    if (openingRef.current) {
      openingRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative">
      <div className="h-screen w-full relative overflow-hidden">
        {/* Background Images with Zoom and Fade Animation */}
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-[3000ms] ease-in-out ${
              index === currentImageIndex
                ? "opacity-100 scale-110"
                : "opacity-0 scale-100"
            }`}
            style={{
              backgroundImage: `url(${img})`,
            }}
          />
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-stone-900/50 pointer-events-none"></div>

        {/* Content */}
        <div className="relative z-10">
          <div className="h-screen flex flex-col">
            <div className="h-1/4 flex flex-col items-center pt-23">
              <p className="text-white text-md font-bold">
                WEDDING ANNOUNCEMENT
              </p>
            </div>
            <div className="h-3/4 flex flex-col items-center pt-32">
              <h1 className="text-white text-4xl font-serif">TIFFANY & JARED</h1>
              <p className=" mt-2 text-white text-3xl noto-serif-100 noto-serif-italic">#TImetoshaRE</p>
            </div>

            {/* Tombol Scroll */}
            <div
              onClick={handleScrollToOpening}
              className="flex items-center space-x-2 text-white justify-end p-4 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <p>SCROLL TO BEGIN</p>
              <span>
                <FaArrowDown />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Target Scroll */}
      <div ref={openingRef} className="w-full">
        <Opening />
      </div>
    </div>
  );
}
