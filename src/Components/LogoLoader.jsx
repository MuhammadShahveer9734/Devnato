// Components/LogoLoader.jsx
import React from "react";
// import "./LogoLoader.css";

const LogoLoader = () => {
  return (
    <div className="fixed inset-0 bg-black flex justify-center items-center z-[99999]">
      <div className="loader-wrapper relative flex justify-center items-center w-40 h-40">

        {"Loading".split("").map((char, i) => (
          <span
            key={i}
            className="loader-letter text-white text-xl font-light"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {char}
          </span>
        ))}

        <div className="loader absolute top-0 left-0 w-full h-full rounded-full"></div>
      </div>
    </div>
  );
};

export default LogoLoader;
