import React from "react";

const Faqs = () => {
  return (
    <div class="faq-header mx-auto text-center py-20  px-4" data-aos="zoom-in" data-aos-offset="300">
  {/* Title */}
  <h2 class="text-3xl tracking-[3px] sm:text-5xl font-mono font-bold text-gray-800 relative inline-block">
    FAQ’s
  </h2>

   {/* Subtitle  */}
  <p class="mt-3 text-3xl tracking-[3px] sm:text-5xl font-[Audiowide] font-semibold text-gray-800 text-center leading-snug tracking-tight sm:tracking-normal md:tracking-[1px] lg:tracking-[3px]">
    <span class="bg-gradient-to-r from-[#31365c] to-[#6daed9] bg-clip-text text-transparent">
      Frequently&nbsp;
    </span>
    Asked Questions
  </p>
</div>

  );
};

export default Faqs;
