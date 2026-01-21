import { useState, useRef } from "react";
import { Plus, Minus } from "lucide-react";
import Footer from "../../Components/Footer";

const Accordion = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (id) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  const accordionData = [
    {
      id: "item-1",
      question: "Is NoCode the future of the web?",
      answer:
        "NoCode tools are growing fast and democratizing app building for non-developers. They are great for prototypes and MVPs but traditional dev still needed for complex systems.",
    },
    {
      id: "item-2",
      question: "How secure is NoCode?",
      answer:
        "Security depends on the platform — always check provider guarantees and best practices.",
    },
    {
      id: "item-3",
      question: "Can NoCode scale for businesses?",
      answer:
        "Many NoCode platforms can scale for small-to-medium needs, but architecture matters.",
    },
    {
      id: "item-4",
      question: "How fast can I build with NoCode?",
      answer:
        "You can iterate and launch prototypes in days or weeks instead of months.",
    },
    {
      id: "item-5",
      question: "Will NoCode replace developers?",
      answer:
        "No. Developers remain crucial for complex systems. It's a complementary tool.",
    },
    {
      id: "item-6",
      question: "Can NoCode scale for startups?",
      answer:
        "Yes, but hybrid or custom backend is often added for heavy workloads.",
    },
  ];

  const column1 = accordionData.slice(0, 3);
  const column2 = accordionData.slice(3, 6);

  // 🔥 REUSABLE ITEM FUNCTION
  const renderAccordionItem = (item) => {
    const contentRef = useRef(null);
    const isOpen = openItem === item.id;

    return (
      <div key={item.id} className="space-y-2">
        {/* CARD (Question Only) */}
        <div className="rounded-lg py-[2px] px-[1px] bg-gradient-to-r from-[#6daed9] via-[#31365c] to-[#6daed9]">
          <div className="bg-[#0a131c] rounded-[100px] px-4 py-4 sm:px-5 sm:py-5 md:px-6 md:py-6 lg:px-8 lg:py-6">
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex justify-between items-center"
            >
              <span className="text-gray-50 text-[12px] sm:text-lg md:text-xl lg:text-2xl font-sans">
                {item.question}
              </span>

              <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-8 lg:h-8 flex items-center justify-center bg-gray-800 rounded-[100px]">
                {isOpen ? (
                  <Minus className="text-[#6daed9] w-4 h-4 md:w-5 md:h-5" />
                ) : (
                  <Plus className="text-[#6daed9] w-4 h-4 md:w-5 md:h-5" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* CONTENT (Slide Down Separate Box) */}
        <div
          ref={contentRef}
          style={{
            maxHeight: isOpen ? contentRef.current?.scrollHeight + "px" : "0px",
          }}
          className="overflow-hidden transition-all duration-500"
        >
          <div className="p-[2px] rounded-xl bg-gradient-to-r from-[#6daed9] via-[#31365c] to-[#6daed9]">
            <div className="bg-[#0a131c] p-5 rounded-xl">
              <p className="text-gray-100 text-sm sm:text-base md:text-lg leading-relaxed">
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // -------------------------------------------------------

  return (
    <div className="bg-[#0a131c] bg-[url('/public/images/Fotter.png')] bg-cover bg-center bg-blend-color-dodge px-4 lg:px-0">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 py-20">
          <div className="space-y-6">
  {column1.map((item, i) => (
    <div
      key={i}
      data-aos="fade-down"
      data-aos-offset="300"
      data-aos-easing="ease-in-sine"
      data-aos-delay={i * 200} // column1 ka delay
    >
      {renderAccordionItem(item)}
    </div>
  ))}
</div>

<div className="space-y-6">
  {column2.map((item, i) => (
    <div
      key={i}
      data-aos="fade-down"
      data-aos-offset="300"
      data-aos-easing="ease-in-sine"
      data-aos-delay={i * 200 + 100} // column2 ka thoda delay aage
    >
      {renderAccordionItem(item)}
    </div>
  ))}
</div>

        </div>
      </div>

      {/* FULL WIDTH LINE OUTSIDE CONTAINER */}
      <div className="w-full h-[3px] bg-gradient-to-r from-[#6daed9] via-[#31365c] to-[#6daed9] shadow-[0_0_20px_#6daed9]"></div>

      <Footer />
    </div>
  );
};

export default Accordion;
