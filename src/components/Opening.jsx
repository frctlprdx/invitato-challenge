import { useState } from "react";
import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

import img1 from "../assets/images/1.jpg";
import img2 from "../assets/images/2.jpg";
import img3 from "../assets/images/3.jpg";
import img4 from "../assets/images/4.jpg";
import img5 from "../assets/images/5.jpg";

export default function Opening() {
  const images = [img1, img2, img3, img4, img5];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Variants baru tanpa efek naik-turun
  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 150 : -150,
      opacity: 0,
      position: "absolute",
    }),
    center: {
      x: 0,
      opacity: 1,
      position: "relative",
      transition: { duration: 0.5, ease: "easeOut" },
    },
    exit: (dir) => ({
      x: dir > 0 ? -150 : 150,
      opacity: 0,
      position: "absolute",
      transition: { duration: 0.4, ease: "easeIn" },
    }),
  };

  return (
    <div className="relative z-10 w-full">
      {/* Header Section */}
      <div className="w-full flex flex-col items-center text-center space-y-6 py-12 px-4">
        <p className="text-sm tracking-wider">
          DEAR MR-MRS-MS, <br /> FAMILY & FRIENDS
        </p>
        <h1 className="text-4xl font-serif leading-relaxed">
          Welcome to <br /> Tiffany & Jared's <br /> Wedding Website
        </h1>
        <p className="pt-2 italic text-gray-600 max-w-lg text-base">
          Together with joyful hearts and the grace of God, we joyfully announce
          the upcoming of our marriage.
        </p>
      </div>

      {/* Carousel Section */}
      <div className="w-full max-w-4xl mx-auto px-4 py-8">
        <div className="relative">
          {/* Image Container */}
          <div className="flex gap-4 justify-center items-center overflow-hidden">
            {/* Previous Image (Smaller) */}
            <div className="w-1/4 opacity-60 block relative h-90">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.img
                  key={currentIndex - 1}
                  src={
                    images[
                      currentIndex === 0 ? images.length - 1 : currentIndex - 1
                    ]
                  }
                  alt="Previous"
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Current Image (Larger) */}
            <div className="w-full md:w-3/4 relative h-96">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.img
                  key={currentIndex}
                  src={images[currentIndex]}
                  alt="Current"
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute top-0 left-0 w-full h-full object-cover shadow-xl"
                />
              </AnimatePresence>
            </div>

            {/* Next Image (Smaller) */}
            <div className="w-1/4 opacity-60 block relative h-90">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.img
                  key={currentIndex + 1}
                  src={
                    images[
                      currentIndex === images.length - 1 ? 0 : currentIndex + 1
                    ]
                  }
                  alt="Next"
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-end gap-4 mt-6 mr-6 ">
            <button
              onClick={goToPrevious}
              className="cursor-pointer border px-6 py-1 transition-all duration-300 flex items-center justify-center"
              aria-label="Previous image"
            >
              <FaArrowLeftLong className="text-xl" />
            </button>
            <button
              onClick={goToNext}
              className="cursor-pointer border px-6 py-1 transition-all duration-300 flex items-center justify-center"
              aria-label="Next image"
            >
              <FaArrowRightLong className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
