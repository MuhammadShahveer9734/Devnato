import React from "react";
import { Link } from "react-router-dom";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Transition,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { IoLogoWhatsapp, IoMdMail } from "react-icons/io";

const navigation = [
  { name: "Home", href: "/", current: true },
  { name: "About", href: "/about", current: false },
  { name: "Services", href: "/services", current: false },
  { name: "Case Studies", href: "/case-studies", current: false },
  { name: "Careers-Blog", href: "/careers-blog", current: false },
  { name: "Details", href: "/details", current: false },
  { name: "FAQ's", href: "/faqs", current: false },
];

function Navbar() {
  return (
    <>
      <style>
        {`
        @keyframes jello {
          0% { transform: scale3d(1,1,1); }
          30% { transform: scale3d(0.75,1.25,1); }
          40% { transform: scale3d(1.25,0.75,1); }
          50% { transform: scale3d(0.85,1.15,1); }
          65% { transform: scale3d(1.05,0.95,1); }
          75% { transform: scale3d(0.95,1.05,1); }
          100% { transform: scale3d(1,1,1); }
        }
        .animate-jello:hover {
          animation: jello 1s both;
        }
      `}
      </style>
      <Disclosure
        as="nav"
        className="bg-transparent fixed top-0 left-0 w-full z-50 backdrop-blur-sm lg:backdrop-blur-none"
      >
        {({ open }) => (
          <>
            <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
              <div className="flex items-center justify-between h-20 relative ">
                {/* LOGO */}
                <Link to="/" className="flex items-center">
                  <img
                    src="/images/logo.png"
                    alt="Logo"
                    className="w-32 sm:w-36 md:w-40 lg:w-42 xl:w-44"
                  />
                </Link>

                {/* NAVIGATION (DESKTOP) */}
                <div className="hidden lg:flex justify-center ">
                  <ul className="flex items-center gap-8 text-[#6daed9] backdrop-blur-md py-2 px-6 rounded-full">
                    {navigation.map((item) => (
                      <li key={item.name}>
                        <Link
                          to={item.href}
                          className="relative group text-[#6daed9] font-bold font-mono transition-colors duration-500 hover:text-[#31365c]"
                        >
                          {item.name}
                          <span className="absolute right-0 -top-[1px] w-full h-[2px] bg-[linear-gradient(90deg,transparent,#31365c,#6daed9,transparent)] bg-[length:300%_100%] opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-500 [animation:shimmer_3s_linear_infinite]"></span>
                          <span className="absolute left-0 -bottom-[2px] w-full h-[2px] bg-[linear-gradient(90deg,transparent,#31365c,#6daed9,transparent)] bg-[length:300%_100%] opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-500 [animation:shimmer_3s_linear_infinite]"></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* RIGHT SIDE ICONS (DESKTOP) */}
                <div className="hidden lg:flex items-center gap-5">
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/923153192989"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-10 h-10 rounded-full flex items-center justify-center cursor-pointer shadow-lg group bg-gradient-to-br from-[#31365c] to-[#6daed9] animate-jello"
                  >
                    <span className="svgContainer">
                      <IoLogoWhatsapp className="text-gray-50 text-2xl" />
                    </span>
                    <span className="BG" />
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:alishykh710@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-10 h-10 rounded-full flex items-center justify-center cursor-pointer shadow-lg group bg-gradient-to-br from-[#31365c] to-[#6daed9] animate-jello"
                  >
                    <span className="svgContainer">
                      <IoMdMail className="text-gray-50 text-2xl" />
                    </span>
                    <span className="BG" />
                  </a>
                </div>

                {/* MOBILE MENU BUTTON */}
                <div className="lg:hidden flex items-center absolute right-0 inset-y-0">
                  <DisclosureButton className="p-2 text-[#6daed9] hover:bg-[#6daed9]/10 rounded-md transition-all duration-300">
                    {open ? (
                      <XMarkIcon className="size-7 md:size-8" />
                    ) : (
                      <Bars3Icon className="size-7 md:size-8" />
                    )}
                  </DisclosureButton>
                </div>
              </div>
            </div>

            {/* MOBILE MENU */}
            <Transition
              show={open}
              enter="transition ease-out duration-500 transform"
              enterFrom="-translate-y-10 opacity-0"
              enterTo="translate-y-0 opacity-100"
              leave="transition ease-in duration-400 transform"
              leaveFrom="translate-y-0 opacity-100"
              leaveTo="-translate-y-10 opacity-0"
            >
              <DisclosurePanel className="lg:hidden h-[710px] px-4 pb-5 backdrop-blur-sm flex justify-center text-center">
                <div className="flex flex-col gap-3 text-[#6daed9] mt-15">
                  {/* Animated Mobile Links */}
                  {navigation.map((item, index) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      style={{ animationDelay: `${index * 0.1}s` }}
                      className="relative group text-[#6daed9] font-bold transition-colors duration-500 hover:text-[#31365c] animate-slideIn"
                    >
                      {item.name}
                      <span className="absolute right-0 -top-[1px] w-full h-[2px] bg-[linear-gradient(90deg,transparent,#31365c,#6daed9,transparent)] bg-[length:300%_100%] opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-500 [animation:shimmer_3s_linear_infinite]"></span>
                      <span className="absolute left-0 -bottom-[2px] w-full h-[2px] bg-[linear-gradient(90deg,transparent,#31365c,#6daed9,transparent)] bg-[length:300%_100%] opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-500 [animation:shimmer_3s_linear_infinite]"></span>
                    </Link>
                  ))}

                  {/* MOBILE ICONS */}
                  <div className="flex justify-center gap-4 mt-3 animate-fadeIn">
                    <a
                      href="https://wa.me/923153192989"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative w-10 h-10 rounded-full flex items-center justify-center cursor-pointer shadow-lg group bg-gradient-to-br from-[#31365c] to-[#6daed9] animate-jello"
                    >
                      <span className="svgContainer">
                        <IoLogoWhatsapp className="text-white text-2xl" />
                      </span>
                      <span className="BG" />
                    </a>

                    <a
                      href="mailto:alishykh710@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative w-10 h-10 rounded-full flex items-center justify-center cursor-pointer shadow-lg group bg-gradient-to-br from-[#31365c] to-[#6daed9] animate-jello"
                    >
                      <span className="svgContainer">
                        <IoMdMail className="text-white text-2xl" />
                      </span>
                      <span className="BG" />
                    </a>
                  </div>
                </div>
              </DisclosurePanel>
            </Transition>
          </>
        )}
      </Disclosure>
    </>
  );
}

export default Navbar;
