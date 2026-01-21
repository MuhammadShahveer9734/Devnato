import React from "react";

const logos = [
  { src: "/images/Clints1.png", alt: "Logo 1" },
  { src: "/images/Clints2.png", alt: "Logo 2" },
  { src: "/images/Clints3.png", alt: "Logo 3" },
  { src: "/images/Clints4.png", alt: "Logo 4" },
  { src: "/images/Clints5.png", alt: "Logo 5" },
  { src: "/images/Clints6.png", alt: "Logo 6" },
];

export default function Clints() {
  return (
    <section className="w-full py-20 bg-gray-50 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-80" />
      </div>

      {/* Heading */}
      <div
        className="w-full text-center mb-12 px-4"
        data-aos="zoom-in"
        data-aos-offset="300"
      >
        <h2 className="text-3xl sm:text-5xl font-[Audiowide] tracking-[3px] font-semibold mt-2 bg-gradient-to-r from-[#31365c] to-[#6daed9] bg-clip-text text-transparent">
          Our Clients
        </h2>
        <p className="text-lg sm:text-xl font-medium text-gray-800 mt-4 max-w-2xl mx-auto">
          We are ready to uplift your brand like many others in the past!
        </p>
      </div>

      {/* Logos Slider */}
      <div
        className="relative max-w-6xl mx-auto overflow-hidden flex items-center h-70"
        data-aos="fade-down"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
      >
        <div className="flex animate-slider gap-8 hover:pause">
          {/* Repeat logos twice for infinite loop */}
          {[...logos, ...logos].map((logo, i) => (
            <Hexagon key={i} src={logo.src} alt={logo.alt} index={i} />
          ))}
        </div>
      </div>

      <div
        className="flex justify-center mt-8"
        data-aos="zoom-in"
        data-aos-offset="300"
      >
        <button className="relative overflow-hidden px-8 py-2 border-2 border-[#6daed9] text-[#31365c] font-semibold rounded-lg group">
          <span className="relative z-10 transition-colors duration-500 group-hover:text-white font-mono">
            Read More
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-[#31365c] to-[#6daed9] transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
        </button>
      </div>
    </section>
  );
}

function Hexagon({ src, alt, index }) {
  return (
    <div className="group relative aspect-[1.15/1] flex-shrink-0 w-36 sm:w-48">
      <div className="absolute inset-0 bg-white rounded-4xl shadow-lg group-hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 border border-gray-200">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain p-6 drop-shadow-md filter grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110"
        />
      </div>
    </div>
  );
}
