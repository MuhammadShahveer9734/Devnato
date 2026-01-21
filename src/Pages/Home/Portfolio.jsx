// import { Link } from "lucide-react";
import React, { useEffect, useRef } from "react";

const slidesTop = [
  { image: "/public/images/Port1.jpg" },
  { image: "/public/images/Port2.jpg" },
  { image: "/public/images/Port3.jpg" },
  { image: "/public/images/Port4.jpg" },
  { image: "/public/images/Port5.jpg" },
  { image: "/public/images/Port6.jpg" },
];

const slidesBottom = [
  { image: "/public/images/Port6.jpg" },
  { image: "/public/images/Port5.jpg" },
  { image: "/public/images/Port4.jpg" },
  { image: "/public/images/Port3.jpg" },
  { image: "/public/images/Port2.jpg" },
  { image: "/public/images/Port1.jpg" },
];

const Portfolio = () => {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  // Auto Scroll
  useEffect(() => {
    const autoScroll = (ref, reverse = false) => {
      let scrollAmount = 0;
      let speed = window.innerWidth < 768 ? 0.7 : 1.2; // mobile slower
      const element = ref.current;

      const scroll = () => {
        if (!element.matches(":hover")) {
          scrollAmount += reverse ? -speed : speed;

          if (scrollAmount >= element.scrollWidth / 2 || scrollAmount <= 0) {
            scrollAmount = reverse ? element.scrollWidth / 2 : 0;
          }
          element.scrollLeft = scrollAmount;
        }
        requestAnimationFrame(scroll);
      };
      scroll();
    };

    autoScroll(topRef, false);
    autoScroll(bottomRef, true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a131c] flex flex-col justify-center gap-8 py-20 overflow-hidden">
      {/* Floating Bulbs */}
      <div className="absolute inset-0">
        <div className="absolute w-72 sm:w-80 md:w-96 h-72 sm:h-80 md:h-96 bg-[#6daed9] rounded-full filter blur-3xl opacity-40 animate-orbit1 top-1/4 left-1/4"></div>
        <div className="absolute w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 bg-[#6daed9] rounded-full filter blur-3xl opacity-35 animate-orbit2 bottom-1/4 right-1/4"></div>
        <div className="absolute w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72 bg-[#6daed9] rounded-full filter blur-2xl opacity-30 animate-orbit3 top-1/2 left-1/2"></div>
      </div>

      {/* Heading */}
      <div className="w-[100%] text-center mb-12 px-2" data-aos="zoom-in" data-aos-offset="300">
        <h3 className="text-xl sm:text-2xl font-mono font-bold text-white">
          Our Work
        </h3>
        <h2 className="text-3xl sm:text-5xl font-[Audiowide] tracking-[3px] font-semibold mt-2 bg-gradient-to-r from-[#31365c] to-[#6daed9] bg-clip-text text-transparent">
          Portfolio
        </h2>
      </div>

      {/* TOP ROW */}
      <div
        ref={topRef}
        className="relative flex gap-4 w-full sm:w-[95%] md:w-[90%] mx-auto overflow-hidden rounded-3xl z-10" data-aos="fade-down" data-aos-offset="300" data-aos-easing="ease-in-sine"
      >
        {[...slidesTop, ...slidesTop].map((slide, i) => (
          <div
            key={i}
            className="
              relative 
              min-w-[220px] sm:min-w-[280px] md:min-w-[340px] lg:min-w-[400px]
              h-[150px] sm:h-[200px] md:h-[240px] lg:h-[260px]
              group overflow-hidden rounded-2xl"
          >
            <img
              src={slide.image}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent flex items-center p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-all duration-700 backdrop-blur-[2px]">
              <div className="text-white w-full">
                <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-mono font-bold mb-1 sm:mb-2">
                  Printing Media
                </h2>

                <h3 className="text-[10px] sm:text-xs md:text-sm font-semibold text-[#6daed9] mb-1 tracking-widest">
                  Short Detail Here
                </h3>

                <p className="text-[10px] sm:text-xs md:text-sm text-gray-300 leading-snug sm:leading-normal">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Excepturi, nisi praesentium? Doloremque excepturi
                </p>

                <div className="flex justify-between text-[10px] sm:text-xs md:text-sm font-medium pt-4 sm:pt-5">
                  <a href="#" className="text-[#cccccc]">
                    Visit Main Link
                  </a>
                  <a href="#" className="text-[#cccccc]">
                    More Info
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM ROW */}
      <div
        ref={bottomRef}
        className="relative flex gap-4 w-full sm:w-[95%] md:w-[90%] mx-auto overflow-hidden rounded-3xl z-10" data-aos="fade-up" data-aos-offset="300" data-aos-easing="ease-in-sine"
      >
        {[...slidesBottom, ...slidesBottom].map((slide, i) => (
          <div
            key={i}
            className="
              relative 
              min-w-[220px] sm:min-w-[280px] md:min-w-[340px] lg:min-w-[400px]
              h-[150px] sm:h-[200px] md:h-[240px] lg:h-[260px]
              group overflow-hidden rounded-2xl"
          >
            <img
              src={slide.image}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent flex items-center justify-end p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-all duration-700 backdrop-blur-[2px]">
              <div className="text-right text-white max-w-xs w-full">
                <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-mono font-bold mb-1 sm:mb-2">
                  Printing Media
                </h2>

                <h3 className="text-[10px] sm:text-xs md:text-sm font-semibold text-[#6daed9] mb-1 tracking-widest">
                  Short Detail Here
                </h3>

                <p className="text-[10px] sm:text-xs md:text-sm text-gray-300 leading-snug sm:leading-normal">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Excepturi, nisi praesentium? Doloremque excepturi
                </p>

                <div className="flex justify-between text-[10px] sm:text-xs md:text-sm font-medium pt-4 sm:pt-5">
                  <a href="#" className="text-[#cccccc]">
                    Visit Main Link
                  </a>
                  <a href="#" className="text-[#cccccc]">
                    More Info
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
