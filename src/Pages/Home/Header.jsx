import React, { useEffect } from "react";
// import { IoArrowBackOutline, IoArrowForwardOutline } from "react-icons/io5";
import { TbArrowBadgeLeft, TbArrowBadgeRight } from "react-icons/tb";

const slides = [
  { img: "/images/Slider1.png", title: "BRANDS" },
  { img: "/images/Slider2.png", title: "BRANDS" },
  { img: "/images/Slider3.png", title: "BRANDS" },
  { img: "/images/Slider4.png", title: "BRANDS" },
  { img: "/images/Slider5.png", title: "BRANDS" },
  { img: "/images/Slider6.png", title: "BRANDS" },
  { img: "/images/Slider7.png", title: "BRANDS" },
  { img: "/images/Slider8.png", title: "BRANDS" },
];

const Navbar = () => {
  useEffect(() => {
    const slider = document.querySelector(".slider");

    function activate(e) {
      const items = document.querySelectorAll(".item");
      if (e.target.matches(".next")) slider.append(items[0]);
      if (e.target.matches(".prev")) slider.prepend(items[items.length - 1]);
    }

    document.addEventListener("click", activate, false);
    return () => document.removeEventListener("click", activate);
  }, []);

  return (
    <main className="relative w-full h-screen shadow-md overflow-hidden grid place-items-center " >
      <ul className="slider list-none" >
        {slides.map((slide, idx) => (
          <li 
            key={idx}
            className="item"
            style={{ backgroundImage: `url('${slide.img}')` }}
          >
            <div className="content">
              <div className="inline-block bg-white rounded-[20px] p-3 mb-1 ">
                <h3
                  className="lg:text-4xl md:text-[34px] sm:text-[30px] text-[25px] font-sans font-bold text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #31365c, #6daed9)",
                  }}
                >
                  CONNECTING
                </h3>
              </div>
              <h2 className=" text-#6daed9 title lg:text-[4rem] md:text-[45px] sm:text-[42px] text-[39px] font-semibold">
                {slide.title}
              </h2>
              <h3 className=" text-#6daed9 font-mono lg:text-5xl md:text-[45px] sm:text-[42px] text-[39px]">
                WITH
              </h3>
              <h3 className=" text-#6daed9 font-mono font-bold lg:text-[35px] md:text-[32px] sm:text-[29px] text-[29px]">
                GLOBAL AUDIENCES
              </h3>
              <button className="relative overflow-hidden px-6 py-2 mt-2 border-2 border-[#6daed9] text-[#31365c] font-semibold rounded-lg group">
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white font-mono">
                  Talk to our expert
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#31365c] to-[#6daed9] transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
              </button>
            </div>
          </li>
        ))}
      </ul>

      <nav className="nav absolute left-1/2 -translate-x-1/2 z-10 select-none flex gap-4">
        <TbArrowBadgeLeft
          className="btn prev text-white text-4xl p-2 rounded-full cursor-pointer
               bg-gradient-to-r from-[#31365c]/70 to-[#6daed9]/70
               border border-white/30 backdrop-blur-sm
               hover:from-[#31365c]/90 hover:to-[#6daed9]/90
               hover:scale-110 hover:shadow-lg transition-all duration-300"
        />
        <TbArrowBadgeRight
          className="btn next text-white text-4xl p-2 rounded-full cursor-pointer
               bg-gradient-to-r from-[#31365c]/70 to-[#6daed9]/70
               border border-white/30 backdrop-blur-sm
               hover:from-[#31365c]/90 hover:to-[#6daed9]/90
               hover:scale-110 hover:shadow-lg transition-all duration-300"
        />
      </nav>
    </main>
  );
};

export default Navbar;
