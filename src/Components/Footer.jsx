import { Link } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import React from "react";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative w-full bg-transparent text-white px-6 lg:px-0 overflow-hidden" >
      {/* Background Glow Effects */}
      {/* <div className="absolute top-0 left-0 w-72 h-72 bg-[#6daed9] opacity-20 blur-3xl rounded-full"></div> */}
      {/* <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#31365c] opacity-25 blur-3xl rounded-full"></div> */}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center gap-5 py-18" data-aos="fade-down"
      data-aos-offset="300"
      data-aos-easing="ease-in-sine">
        {/* Logo */}
        <a href="#">
        <img
          src="/public/images/logo.png"
          alt="Devnito"
          className="w-32 sm:w-36 md:w-40 lg:w-42 xl:w-44" data-aos="zoom-in" data-aos-offset="300"
        />
        </a>

        {/* Services */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center text-center gap-6 sm:gap-10 text-[16px] sm:text-base font-semibold font-mono mt-4">
  {[
    "IT Resource",
    "UI/UX Design",
    "Web Animation",
    "Digital Marketing",
    "Video Animation",
  ].map((item, index) => (
    <p
      key={index}
      className="relative group xl:text-lg lg:text-base md:text-base sm:text-base text-sm"
      data-aos="fade-down"
      data-aos-offset="300"
      data-aos-easing="ease-in-sine"
      data-aos-delay={index * 200} // stagger by index
    >
      {item}
    </p>
  ))}
</div>

        {/* Services 2 */}
        {/* <div className="flex flex-wrap justify-center gap-6 sm:gap-10 text-[14px] sm:text-base font-medium mt-4">
            {[
                "IT Resource",
                "UI/UX Design",
                "Web Animation",
                "Digital Marketing",
                "Video Animation",
            ].map((item, index) => (
            <p
            key={index}
            className="relative group text-[#6daed9] font-semibold transition-colors duration-500 hover:text-[#31365c]"
            >
            {item}

            <span className="absolute right-0 -top-[2px] w-full h-[2px] 
                bg-[linear-gradient(90deg,transparent,#31365c,#6daed9,transparent)] 
                bg-[length:300%_100%]
                opacity-0 group-hover:opacity-100
                rounded-lg
                transition-opacity duration-500 
                [animation:shimmer_3s_linear_infinite]">
            </span>

            <span className="absolute left-0 -bottom-[2px] w-full h-[2px] 
                bg-[linear-gradient(90deg,transparent,#31365c,#6daed9,transparent)] 
                bg-[length:300%_100%]
                opacity-0 group-hover:opacity-100
                rounded-lg
                transition-opacity duration-500 
                [animation:shimmer_3s_linear_infinite]">
            </span>
            </p>
        ))}
        </div> */}

        {/* Social Icons */}
        <div className="flex gap-4 mt-6 " >
          {/* Twitter */}
          <a
            href="https://x.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-10 h-10 rounded-full flex items-center justify-center 
  cursor-pointer shadow-lg group
  bg-gradient-to-br from-[#31365c] to-[#6daed9]
  animate-jello"

          >
            <span className="svgContainer">
              <FaTwitter className="text-gray-50 text-2xl" />
            </span>
            <span className="BG" />
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-10 h-10 rounded-full flex items-center justify-center 
  cursor-pointer shadow-lg group
  bg-gradient-to-br from-[#31365c] to-[#6daed9]
  animate-jello"
          >
            <span className="svgContainer">
              <FaFacebookF className="text-gray-50 text-2xl" />
            </span>
            <span className="BG" />
          </a>

          {/* Linkdin */}
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-10 h-10 rounded-full flex items-center justify-center 
  cursor-pointer shadow-lg group
  bg-gradient-to-br from-[#31365c] to-[#6daed9]
  animate-jello"
          >
            <span className="svgContainer">
              <FaLinkedinIn className="text-gray-50 text-2xl" />
            </span>
            <span className="BG" />
          </a>
        </div>

        {/* Copyright */}
        {/* <p className="text-gray-400 text-xs mt-6">
          © {new Date().getFullYear()} Devnito — All Rights Reserved.
        </p> */}
      </div>
      <div className="w-full h-[3px]  bg-gradient-to-r from-[#6daed9] via-[#31365c] to-[#6daed9] shadow-[0_0_20px_#6daed9]"></div>

      <div className="footer-copy text-center">
        <p className="text-gray-50 xl:text-2xl lg:text-xl md:text-lg sm:text-base text-sm py-5">
          © 2025 Devnito — <a href="https://alishykh.netlify.app/" target="_blank"> Designed & Developed by Muhammad Shahveer</a>.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
