// import React, { useState, useEffect } from 'react';

// import { Shield, Users, Zap, ChevronRight, Sparkles } from 'lucide-react';

// const OurCompany = () => {
//   const [activePrinciple, setActivePrinciple] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);
//     const interval = setInterval(() => {
//       setActivePrinciple((prev) => (prev + 1) % 3);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   const principles = [
//     {
//       id: 0,
//       title: "Tailored Excellence",
//       icon: <Sparkles className="w-8 h-8" />,
//       description: "We deliver custom software and SaaS solutions that are specifically designed to meet the unique needs of your business.",
//       color: "from-purple-500 to-pink-500",
//       bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
//       borderColor: "border-purple-200"
//     },
//     {
//       id: 1,
//       title: "Transparent Collaboration",
//       icon: <Users className="w-8 h-8" />,
//       description: "We deliver custom software and SaaS solutions that are specifically designed to meet the unique needs of your business. Our team ensures excellence in every aspect of our services.",
//       color: "from-blue-500 to-cyan-500",
//       bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
//       borderColor: "border-blue-200"
//     },
//     {
//       id: 2,
//       title: "Clients Security",
//       icon: <Shield className="w-8 h-8" />,
//       description: "We deliver custom software and SaaS solutions that are specifically designed to meet the unique needs of your business. Our team ensures excellence in every aspect of our services.",
//       color: "from-green-500 to-emerald-500",
//       bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
//       borderColor: "border-green-200"
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header Section */}
//         <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
//           <div className="inline-flex items-center justify-center p-3 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 mb-6">
//             <Zap className="w-8 h-8 text-purple-600" />
//           </div>
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Our <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Company</span> Principles
//           </h1>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard for centuries.
//           </p>
          
//           {/* Service Highlight */}
//           <div className="mt-10 inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
//             <span className="font-bold">Cost-effective and Comprehensive IT Outsourcing Services</span>
//             <ChevronRight className="ml-2 w-5 h-5" />
//           </div>
//         </div>

//         {/* Principles Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
//           {principles.map((principle, index) => (
//             <div 
//               key={principle.id}
//               className={`relative cursor-pointer transition-all duration-500 ${activePrinciple === index ? 'scale-105' : 'scale-100'}`}
//               onClick={() => setActivePrinciple(index)}
//               onMouseEnter={() => setActivePrinciple(index)}
//             >
//               {/* Animated Background */}
//               <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${principle.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
//               {/* Principle Card */}
//               <div className={`relative h-full p-8 rounded-2xl ${principle.bgColor} border ${principle.borderColor} shadow-lg transition-all duration-500 hover:shadow-xl`}>
//                 {/* Icon Container */}
//                 <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${principle.color} text-white mb-6 transform transition-transform duration-500 ${activePrinciple === index ? 'rotate-12' : 'rotate-0'}`}>
//                   {principle.icon}
//                 </div>
                
//                 {/* Title */}
//                 <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
//                   {principle.title}
//                   {activePrinciple === index && (
//                     <span className="ml-2 inline-flex h-2 w-2 animate-ping rounded-full bg-gradient-to-r from-purple-600 to-blue-600 opacity-75"></span>
//                   )}
//                 </h3>
                
//                 {/* Description */}
//                 <p className="text-gray-700 leading-relaxed">
//                   {principle.description}
//                 </p>
                
//                 {/* Active Indicator */}
//                 {activePrinciple === index && (
//                   <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-t-full animate-pulse"></div>
//                 )}
//               </div>
              
//               {/* Floating Animation for Active Card */}
//               {activePrinciple === index && (
//                 <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full animate-bounce"></div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Detailed View Section */}
//         <div className={`bg-white rounded-2xl shadow-2xl p-8 border border-gray-200 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//           <div className="flex items-center mb-8">
//             <div className={`p-3 rounded-xl bg-gradient-to-r ${principles[activePrinciple].color} text-white mr-4`}>
//               {principles[activePrinciple].icon}
//             </div>
//             <div>
//               <h2 className="text-3xl font-bold text-gray-900">{principles[activePrinciple].title}</h2>
//               <p className="text-gray-600">Our Core Principle {activePrinciple + 1} of 3</p>
//             </div>
//           </div>
          
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             <div className="space-y-6">
//               <p className="text-lg text-gray-700 leading-relaxed">
//                 {principles[activePrinciple].description}
//               </p>
//               <div className="p-6 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100">
//                 <h4 className="font-bold text-gray-900 mb-2">Why This Matters:</h4>
//                 <p className="text-gray-700">
//                   This principle ensures that every solution we deliver is perfectly aligned with your business goals, driving growth and efficiency.
//                 </p>
//               </div>
//             </div>
            
//             <div className="relative">
//               {/* Animated Progress Indicator */}
//               <div className="mb-8">
//                 <div className="flex justify-between mb-2">
//                   <span className="text-gray-700">Principle Impact</span>
//                   <span className="font-bold text-gray-900">{(activePrinciple + 1) * 33}%</span>
//                 </div>
//                 <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
//                   <div 
//                     className={`h-full bg-gradient-to-r ${principles[activePrinciple].color} rounded-full transition-all duration-1000`}
//                     style={{ width: `${(activePrinciple + 1) * 33}%` }}
//                   ></div>
//                 </div>
//               </div>
              
//               {/* Navigation Dots */}
//               <div className="flex space-x-4 justify-center mt-12">
//                 {principles.map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setActivePrinciple(index)}
//                     className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                       activePrinciple === index 
//                         ? `bg-gradient-to-r ${principles[activePrinciple].color} scale-125` 
//                         : 'bg-gray-300 hover:bg-gray-400'
//                     }`}
//                     aria-label={`View principle ${index + 1}`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer Note */}
//         <div className="mt-12 text-center text-gray-600">
//           <p className="text-sm">Every principle guides our commitment to delivering exceptional value to our clients.</p>
//           <div className="mt-4 flex justify-center space-x-6">
//             <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
//             <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
//             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurCompany;




import { useEffect, useState } from "react"
import { Award, Handshake, ShieldCheck } from "lucide-react"

// Feature Card Component
function FeatureCard({ icon: Icon, title, description, index }) {
  return (
    <div
      className="
        group relative p-6 rounded-2xl bg-card border border-border
        hover:shadow-xl hover:border-primary/20 transition-all duration-500
        hover:-translate-y-1
      "
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <h3 className="relative text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
        {title}
      </h3>

      <p className="relative text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>

      <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
    </div>
  )
}

// Features data
const features = [
  {
    icon: Award,
    title: "Tailored Excellence",
    description:
      "We deliver custom software and SaaS solutions specifically designed to meet the unique needs of your business.",
  },
  {
    icon: Handshake,
    title: "Transparent Collaboration",
    description:
      "Our team ensures excellence in every aspect of our services through open communication and partnership.",
  },
  {
    icon: ShieldCheck,
    title: "Client Security",
    description:
      "We prioritize the security of your data and systems, implementing robust measures to protect your business.",
  },
]

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <main className="min-h-screen">
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Our Foundation
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Our Company
              <span className="block text-primary">Principles</span>
            </h2>

            <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
              Building trust through innovation and commitment to excellence.
            </p>
          </div>

          {/* Content */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Image */}
            <div
              className={`flex justify-center transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            >
              <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px]">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin-slow" />
                <div className="absolute inset-4 rounded-full border border-primary/20 animate-spin-reverse" />
                <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/5 to-accent/5" />

                <div className="absolute inset-8 rounded-full overflow-hidden bg-background shadow-xl border">
                  <img
                    src="/images/image03.png"
                    alt="Company principles"
                    className="w-full h-full object-contain p-4"
                  />
                </div>
              </div>
            </div>

            {/* Text */}
            <div
              className={`space-y-8 transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <h3 className="text-3xl font-bold">Our Principle</h3>

              <p className="text-muted-foreground text-lg">
                We focus on quality, transparency, innovation, and long-term partnerships.
              </p>

              <ul className="space-y-3">
                {["Strategic Planning", "Quality Delivery", "Support", "Innovation"].map(
                  (item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {i + 1}
                      </span>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Cards */}
          <div
            className={`grid md:grid-cols-3 gap-6 transition-all duration-1000 delay-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

