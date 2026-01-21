import React from 'react';

const AboutHero = () => {
  return (
    <>

      {/* Hero Section */}
      <section className="min-h-screen relative overflow-hidden flex items-center justify-center">

  {/* Background Image (BLURRED) */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 blur-[2px]"
    style={{
      backgroundImage: "url('/images/Slider7.png')",
    }}
  ></div>

        <div className="max-w-7xl mx-auto px-2 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Text */}
          <div className="text-center lg:text-left space-y-8 pl-[64px] pt-[25px]">
          <div className="inline-block bg-white rounded-[20px] p-3 m-0 ">
                <h3
                  className="lg:text-4xl md:text-[34px] sm:text-[30px] text-[25px] font-sans font-bold text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #31365c, #6daed9)",
                  }}
                >
                  About
                </h3>
              </div>
              <h2 className=" font-[Audiowide] uppercase m-0 text-white lg:text-[4rem] md:text-[45px] sm:text-[42px] text-[39px] font-semibold">
                Devnito
              </h2>
            <p className="mb-2 text-white max-w-2xl">
               DevNito is a leading provider of IT export services, offering custom software and SaaS solutions to businesses worldwide. With a focus on tailored excellence, transparent collaboration, and client-centricity, we aim to elevate your business to new heights.
            </p>
            <button className="relative overflow-hidden px-6 py-2 mt-2 border-2 border-[#6daed9] text-[#fff] font-semibold rounded-lg group">
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white font-mono">
                  CONTECT US
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#31365c] to-[#6daed9] transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></span>
              </button>
          </div>

          {/* Right Illustrations */}
          <div className="relative flex justify-center items-center">
            {/* Astronaut */}
            <img 
              src="/public/images/About-Header3.png" 
              alt="Astronaut"
              className="absolute top-0 left-0 w-100 shadow-2xl shadow-cyan-500/50 rounded-2xl animate-float z-1"
            />
            {/* Rocket */}
            <img 
              src="/public/images/About-Header2.png" 
              alt="Rocket"
              className="absolute top-0 right-0 w-30 animate-float-slow"
            />
            {/* Data Chart */}
            <img 
              src="/public/images/About-Header4.png" 
              alt="Data Chart"
              className="absolute bottom-0 right-10 w-64 shadow-2xl shadow-orange-500/50 rounded-2xl animate-float "
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutHero;