import React, { useState } from "react";
import {
  FaLaptopCode,
  FaVideo,
  FaNetworkWired,
  FaFigma,
  FaStore,
} from "react-icons/fa";
import { GiArtificialIntelligence } from "react-icons/gi";
import { MdOutlineCampaign } from "react-icons/md";
import { TbDeviceMobileCode, TbWorldShare } from "react-icons/tb";

const steps = [
  {
    id: 1,
    icon: <TbWorldShare className="text-2xl" />,
    title: "Digital Branding & Communication",
    desc: "Climb the ladder of success by accumulating more leads and sales with our digital marketing services. We’ll help you achieve substantial ROI through SEO, social media marketing, and Google Ads with our tried strategies.",
    subheading: "Creating Branding & Communication Agency for Curious Minds:",
    services: [
      "Social Media Marketing (SMM)",
      "Search Engine Optimization (SEO)",
      "Content Marketing",
      "Public Relation (PR)",
      "Social Media Optimization (SMO)",
      "Conversion Rate Optimization (CRO)",
      "Online Reputation Management (ORM)",
      "Online Translation Services",
      "Pay Per Click (PPC)",
      "Email Marketing",
      "App Store Optimization (ASO)",
    ],
  },
  {
    id: 2,
    icon: <FaLaptopCode className="text-2xl" />,
    title: "Web Development",
    desc: "Get an edge over your competitors and boost your profitability with magnetic web experiences. Whether it's custom web development or WordPress, we deliver responsive, secure, and high-performance websites.",
    subheading: "We provide the following Web Development Services in the UAE:",
    services: [
      "Wordpress Development",
      "Sitecore Development",
      "ASP.NET Development",
      "Ibexa DXP",
      "Angular js Development",
      "SharePoint Development",
      "PHP Development",
      "CMS Development",
      "Laravel Development",
      "Website Maintenance Services",
      "Enterprise Development",
      "Joomla Development",
      "Drupal Development",
      "Python Web App Development",
    ],
  },
  {
    id: 3,
    icon: <FaVideo className="text-2xl" />,
    title: "Video Animation",
    desc: "Create bewitching videos for your brand and enthrall your prospective customers. Digital Gravity is the best video production company in Dubai you can choose to make yourself look and sound awesome. We create everything you need from explainer videos to sales videos, product videos, branding videos, and a lot more in exactly the way you envisioned them.",
    subheading:
      "Compelling, Aesthetically Appealing & Immersive Video Animation:",
    services: [
      "Explainer Video Production",
      "3D Architectural Walkthrughts",
      "Whiteboard Animation Video",
      "Product Demo Animation",
      "Medical Animation Studio",
      "Video Game Trailer",
      "Character Animation Video",
    ],
  },
  {
    id: 4,
    icon: <MdOutlineCampaign className="text-2xl" />,
    title: "Digital Marketing",
    desc: "Climb the ladder of success by accumulating more leads and sales with our digital marketing services. We will help you achieve a substantial ROI in a little time with search engine optimization, social media marketing, and Google ads with our tried and tested strategies.",
    subheading:
      "Communicable & Captivating Digital Marketing Services in the UAE:",
    services: [
      "Social Media Marketing (SMM)",
      "Search Engine Optimization (SEO)",
      "Content Marketing",
      "Public Reaction (PR)",
      "Social Media Optimization (SMO)",
      "Conversion Rate Optimization (CRO)",
      "Online Reputation Management (ORM)",
      "Online Translation Services",
      "Pay Per Click (PPC)",
      "Email Marketing",
      "App Store Optimization (ASO)",
    ],
  },
  {
    id: 5,
    icon: <FaNetworkWired className="text-2xl" />,
    title: "IT Resource",
    desc: "We are an IT outsourcing company in Dubai offering an extended range of services including End User Support, Application Investment, Cloud & Infrastructure expertise. Our on-demand IT staff outsourcing solution in Dubai specializes exclusively for digital transformation with Custom Software Development, Software Testing & QA, Cloud Computing, Mobile & Web Development, Maintenance & Support, Blockchain Consulting, Data Science, Internet of Things, UI/UX Design, MVP Development, Nearshore/Offshore Software Development.",
    subheading: "Cost-effective and Comprehensive IT Outsourcing Services:",
    services: [
      "Hire Mobile App Developer",
      "Hire Scrum Master in Dubai",
      "Hire AWS Resources in Dubai",
      "Hire QA Resources in Dubai",
      "Hire Node.js Developer in Dubai",
      "Hire Azure Developer in Dubai",
      "Hire React JS Developers in Dubai",
      "Hire React Native Developers in Dubai",
      "Hire Sharepoint Developers in Dubai",
      "Hire Dynamics 365 Developers in Dubai",
      "Hire Project Managers in Dubai",
      "Hire Dot Net Developers in Dubai",
      "Hire RPA in Dubai",
      "3D Google Maps Integration",
      "MarTech Consulting",
      "Digital Cloud Transformation Solutions",
    ],
  },
  {
    id: 6,
    icon: <FaFigma className="text-2xl" />,
    title: "UI/UX Design",
    desc: "Get bespoke user experience that meet all your design needs. We take pride in crafting stunning user interfaces that make it fun for your audience to intract with your brand and come back in the future for more. Whether it's a mobile app or a website, Digital Gravity's team of UX/UI designers is the best you can hire for UX/UI design services in Dubai.",
    subheading:
      "A Creative UI/UX Design Agency in Dubai with Business Centric Approach:",
    services: [
      "PSD To Responnsive HTML",
      "UX Design Workshop",
      "Responsive Web Design",
      "UX Design",
      "Landing Page Design",
      "UX Audit",
      "Graphic Design",
    ],
  },
  {
    id: 7,
    icon: <TbDeviceMobileCode className="text-2xl" />,
    title: "Mobile App Development",
    desc: "Leverage the power of mobile solutions and create a personalized marketing channel for your audience. Digital Gravity offers comprehensive mobile app development services for iOS and Android devices. In the form of native and cross-platform applications, we carve out interfaces that win hearts and accelerate your growth.",
    subheading:
      "Innovative & Ingenious Mobile App Development Solutions in Dubai:",
    services: [
      "Hybrid Apps",
      "Android App Development",
      "IOS App Development",
      "React Native Apps",
      "Flutter Apps",
      "Progressive Web Apps",
      "Ruby on Rails (ROR) Development",
    ],
  },
  {
    id: 8,
    icon: <FaStore className="text-2xl" />,
    title: "E-Commerce Web Development",
    desc: "Robust, sales-driven, and inituitive eCommerce solutions for online business yearning to scale in a competitive digital landscape. Digital Gravity is recognized as the top eCommerce web development company in Dubai with a team of tech-savvy professionals, who can integrate both simple and complex features into your online store.",
    subheading:
      "You can recieve the following Ecommerce Web Development Services:",
    services: [
      "Woo Commerce Development",
      "Big Commerce Development",
      "Miraki Development",
      "Shopify Ecommerce Development",
      "Magento Ecommerce Development",
      "Shopify Plus Ecommerce Development",
    ],
  },
  {
    id: 9,
    icon: <GiArtificialIntelligence className="text-2xl" />,
    title: "Emerging Tech Development",
    desc: "Emerging technology is a team generally used to describe a new technology, but it may also refer to the continuing development of an existing technology; It can have slightly different meaning when used in different areas, such as media, business, science, or education.",
    subheading:
      "Emerging technology include a variety of technologies such as:",
    services: [
      "Educational Technology",
      "Biotechnology",
      "Quantum Computing",
      "Advanced Artificial Intelligence (AAI)",
      "Information Technology",
      "Robotics",
      "Neurotechnology",
      "Nanotechnology",
      "Climate Intervention Technologies",
      "Communication",
    ],
  },
];

const CertifiedExcellence = () => {
  const [active, setActive] = useState(1);

  return (
    <div className="bg-gray-50 px-4 sm:px-6 py-16 flex flex-col items-center">
      {/* 🌟 Heading */}
      <div className="text-center mb-12 px-2 w-[100%]" data-aos="zoom-in" data-aos-offset="300">
        <h3 className="text-xl sm:text-2xl font-mono font-bold text-gray-800">
          Services We Offer
        </h3>
        <h2 className="text-3xl sm:text-5xl font-[Audiowide] tracking-[3px] font-semibold mt-2 bg-gradient-to-r from-[#31365c] to-[#6daed9] bg-clip-text text-transparent">
          Certified Excellence
        </h2>
      </div>

      {/* 🌈 Step Section */}
      <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-7xl gap-10 lg:gap-20">
        {/* LEFT SIDE */}
        <div className="relative flex items-center justify-center w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[420px] md:h-[420px]" data-aos="fade-up" data-aos-offset="300" data-aos-easing="ease-in-sine">
          {/* Outer Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-[#6daed9]/40"></div>

          {/* Inner Ring */}
          <div className="absolute inset-[30px] sm:inset-[35px] md:inset-[40px] rounded-full border-2 border-[#31365c]/30"></div>

          {steps.map((step, index) => {
            const angle = (index / steps.length) * 2 * Math.PI;
            const radius =
              window.innerWidth < 640
                ? 120
                : window.innerWidth < 1024
                ? 150
                : 170;
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);
            return (
              <button
                key={step.id}
                onClick={() => setActive(step.id)}
                className={`absolute flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full text-white transition-all duration-300 shadow-md ${
                  active === step.id
                    ? "bg-gradient-to-r from-[#31365c] to-[#6daed9] scale-110 shadow-lg"
                    : "bg-gradient-to-r from-gray-400 to-gray-500 hover:scale-105"
                }`}
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                {step.icon}
              </button>
            );
          })}

          {/* Center Rectangle Card */}
          <div className="absolute flex flex-col items-center justify-center">
            <div className="bg-white border-2 border-[#6daed9]/50 shadow-md rounded-xl w-[160px] sm:w-[200px] md:w-[220px]  h-[80px] sm:h-[90px] flex items-center justify-center text-center transition-all duration-500">
              <h2 className="text-sm sm:text-base md:text-lg font-bold text-[#31365c] leading-snug px-3">
                {steps[active - 1].title}
              </h2>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - DYNAMIC CONTENT */}
        <div
          key={active}
          className="bg-white shadow-md rounded-2xl p-6 sm:p-8 md:p-10 w-full max-w-[700px] transition-all duration-500 animate-fadeIn border-l-4 border-[#6daed9]" data-aos="fade-down" data-aos-offset="300" data-aos-easing="ease-in-sine"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#31365c] mb-4 border-l-4 border-[#6daed9] pl-3">
            {steps[active - 1].title}
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">
            {steps[active - 1].desc}
          </p>

          <h3 className="text-base sm:text-lg font-semibold text-[#31365c] mb-3">
            {steps[active - 1].subheading}
          </h3>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-gray-700 text-[13px] sm:text-[14px]">
            {steps[active - 1].services.map((service, i) => (
              <li key={i}>• {service}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CertifiedExcellence;
