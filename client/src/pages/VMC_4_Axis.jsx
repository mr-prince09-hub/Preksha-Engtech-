import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Layers, Box, Maximize, Target, ChevronDown, ChevronUp } from 'lucide-react';

const VMC_4_Axis = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: "What is the advantage of 4-axis over 3-axis machining?",
      answer: "The primary advantage is the ability to machine parts on multiple sides without manually repositioning the workpiece. This significantly reduces setup time and increases positional accuracy between features on different faces."
    },
    {
      question: "How does the 4th axis work?",
      answer: "In a 4-axis VMC, a rotary table is added to the standard X, Y, and Z axes. This allows the workpiece to rotate along the X-axis (usually), exposing different sides to the cutting spindle."
    },
    {
      question: "Is 4-axis machining more expensive?",
      answer: "While the hourly machine rate may be slightly higher, 4-axis machining often reduces total part cost by eliminating multiple setups and reducing manual labor required for complex parts."
    },
    {
      question: "What geometries are best suited for 4-axis?",
      answer: "Cylindrical parts with features on the circumference, parts requiring holes or slots on multiple angles, and continuous cam shapes are ideal candidates for 4-axis machining."
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#2B3137] text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/images/hero-machining.jpg')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B3137] to-[#20272D] opacity-90"></div>
        <div className="absolute inset-0 opacity-10 bg-[url('/images/grid-pattern.svg')] bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#087FC4] font-semibold tracking-wider uppercase text-sm mb-4 block">Service Details</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-['Manrope',sans-serif] font-bold mb-6">
            4-Axis VMC Machining
          </h1>
          <p className="text-[#AEB5B9] text-lg md:text-xl max-w-3xl mx-auto">
            Advanced multi-sided machining reducing setups and ensuring superior accuracy for complex geometries.
          </p>
        </div>
      </section>

      {/* Overview & Applications */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">Overview</h2>
              <div className="w-20 h-1 bg-[#087FC4] mb-6"></div>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Our 4-Axis Vertical Machining Centers incorporate a rotary table, introducing a fourth axis of rotation. This enables the cutting tool to access multiple sides of a workpiece without the need for manual refixturing.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                By maintaining a single setup, we eliminate the positional errors that can occur when moving parts between fixtures. This results in tighter tolerances, faster production times, and the capability to produce highly complex components.
              </p>
            </div>
            <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
               <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <Layers className="w-10 h-10 mx-auto text-[#087FC4] mb-3" />
                  <h4 className="font-bold text-[#2B3137]">Multi-face Milling</h4>
               </div>
               <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <Target className="w-10 h-10 mx-auto text-[#087FC4] mb-3" />
                  <h4 className="font-bold text-[#2B3137]">High Accuracy</h4>
               </div>
               <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <Box className="w-10 h-10 mx-auto text-[#087FC4] mb-3" />
                  <h4 className="font-bold text-[#2B3137]">Complex Profiles</h4>
               </div>
               <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <Maximize className="w-10 h-10 mx-auto text-[#087FC4] mb-3" />
                  <h4 className="font-bold text-[#2B3137]">Fewer Setups</h4>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-side Explanation */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">The Multi-Side Advantage</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg mb-12">
            Instead of clamping a part, machining the top, unclamping, rotating, and reclamping, a 4-axis machine automatically rotates the part to expose the needed face.
          </p>
          <div className="aspect-video max-w-4xl mx-auto bg-gray-200 rounded-lg overflow-hidden shadow-md">
             {/* Placeholder for an infographic or video of 4-axis rotation */}
              <img 
                src="/images/vmc-4-axis.svg" 
                alt="4 Axis Mechanism Diagram" 
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
              />
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Process Steps</h2>
            <div className="w-20 h-1 bg-[#087FC4] mx-auto"></div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start space-y-8 md:space-y-0 md:space-x-8">
            <div className="flex-1 bg-white p-6 shadow-sm border border-gray-100 rounded">
              <div className="text-[#087FC4] font-black text-2xl mb-2">1. Programming</div>
              <p className="text-gray-600">Advanced CAM software generates synchronous rotary toolpaths.</p>
            </div>
            <div className="flex-1 bg-white p-6 shadow-sm border border-gray-100 rounded">
              <div className="text-[#087FC4] font-black text-2xl mb-2">2. Rotary Setup</div>
              <p className="text-gray-600">Part is mounted in a chuck or fixture on the 4th axis indexer.</p>
            </div>
            <div className="flex-1 bg-white p-6 shadow-sm border border-gray-100 rounded">
              <div className="text-[#087FC4] font-black text-2xl mb-2">3. Continuous Machining</div>
              <p className="text-gray-600">Simultaneous or indexed machining across multiple faces.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Component Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              '/images/vmc-4-axis.svg',
              '/images/products/vmc-machined-components.svg',
              '/images/custom-components.svg',
              '/images/products/custom-components.svg',
            ].map((src, i) => (
              <div key={i} className="aspect-square bg-gray-200 rounded overflow-hidden">
                <img 
                  src={src} 
                  alt={`VMC 4-Axis Component ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-5 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                >
                  <span className="font-semibold text-lg text-[#2B3137]">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="text-[#087FC4]" /> : <ChevronDown className="text-gray-400" />}
                </button>
                {openFaq === index && (
                  <div className="p-5 bg-white border-t border-gray-200 text-gray-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className="bg-[#2B3137] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#087FC4] font-semibold tracking-wider uppercase text-sm mb-4 block">Ready to start?</span>
          <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-white mb-6">
            Get a Quote for Your Project
          </h2>
          <p className="text-[#AEB5B9] text-lg mb-10">
            Share your requirements and drawings with us. Our team will review and provide a competitive quote promptly.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-[#FF6A00] text-white font-bold rounded hover:bg-[#E55F00] transition-colors text-lg"
          >
            Get a Quote <ChevronRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default VMC_4_Axis;
