import React, { useRef, useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Convert "2k+" --> 2000
const parseValue = (str) => {
  if (!str) return 0;
  const clean = str.replace("+", "").toLowerCase();
  return clean.endsWith("k")
    ? parseFloat(clean.replace("k", "")) * 1000
    : parseInt(clean);
};

// CountUp Hook
const useCountUp = (end, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let val = 0;
    const inc = end / (duration / 16);
    const timer = setInterval(() => {
      val += inc;
      if (val >= end) {
        val = end;
        clearInterval(timer);
      }
      setCount(Math.floor(val));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, start]);
  return count;
};

// Stat Card Component
const StatBox = ({ title, value, images, delay }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(parseValue(value), 2000, visible);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="rounded-[20px] p-[2px] bg-gradient-to-r from-[#31365c] to-[#6daed9] w-[170px]"
      data-aos="fade-down"
      data-aos-offset="300"
      data-aos-easing="ease-in-sine"
      data-aos-delay={delay} // staggered delay
    >
      <div className="p-4 bg-[#0a131c] rounded-[20px] shadow-xl h-full">
        <h3 className="text-md sm:text-lg text-gray-50 font-mono font-bold">
          {title}
        </h3>
        {value && (
          <h3 className="text-3xl font-bold mt-1 text-transparent bg-transparent [-webkit-text-stroke:1px_#f9fafb]">
            {count.toLocaleString()}+
          </h3>
        )}
        {images && (
          <div className="flex items-center gap-1 mt-3 justify-center">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="member"
                className="rounded-full border-2 border-[#0e131f]"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Stats Data
const stats = [
  { title: "Total Clients", value: "2k+" },
  { title: "Total Revenue", value: "2k+" },
  { title: "Total Orders", value: "25k+" },
  { title: "Artists", value: "12k+" },
  { title: "3.5 ETH", value: "", images: ["/public/images/Progress.png"] },
];

// Main Component
const Progress = () => {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  return (
    <section className="relative py-20 bg-[#0e131f] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Background Animations */}
        <div className="absolute inset-0">
          <div className="absolute w-62 sm:w-70 md:w-86 h-62 sm:h-70 md:h-86 bg-[#6daed9] rounded-full filter blur-3xl opacity-30 animate-orbit1 top-1/4 left-1/4"></div>
          <div className="absolute w-54 sm:w-62 md:w-70 h-54 sm:h-62 md:h-70 bg-[#6daed9] rounded-full filter blur-3xl opacity-25 animate-orbit2 bottom-1/1 right-1/4"></div>
          <div className="absolute w-46 sm:w-54 md:w-62 h-46 sm:h-54 md:h-62 bg-[#6daed9] rounded-full filter blur-3xl opacity-20 animate-orbit3 bottom-1/2 right-1/4"></div>
        </div>

        {/* Section Title */}
        <div className="text-center mb-12 px-2 w-[100%]" data-aos="zoom-in" data-aos-offset="300">
          <h2 className="leading-loose text-3xl tracking-[3px] sm:text-5xl font-[Audiowide] font-semibold mt-2 bg-gradient-to-r from-[#31365c] to-[#6daed9] bg-clip-text text-transparent">
            Progress & Its Indicators
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="mt-16 flex flex-wrap justify-center gap-5">
          {stats.map((item, index) => (
            <StatBox key={index} {...item} delay={index * 200} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Progress;
