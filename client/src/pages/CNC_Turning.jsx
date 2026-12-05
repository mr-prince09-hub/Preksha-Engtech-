import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

const CNC_Turning = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: "What materials can be machined using CNC turning?",
      answer: "We can machine a wide variety of materials including aluminum, stainless steel, brass, copper, mild steel, and various engineering plastics like Delrin and Nylon."
    },
    {
      question: "What tolerances can you achieve with CNC turning?",
      answer: "Our advanced CNC turning centers can achieve tight tolerances depending on the material and part geometry, ensuring high precision for critical applications."
    },
    {
      question: "What is the maximum size capacity for turning?",
      answer: "We handle a range of sizes from small precision pins to larger cylindrical components. Please contact us with your specific dimensions for capability confirmation."
    },
    {
      question: "Do you offer secondary operations?",
      answer: "Yes, we provide secondary operations such as milling, drilling, tapping, and surface finishing to deliver complete components."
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
            CNC Turning
          </h1>
          <p className="text-[#AEB5B9] text-lg md:text-xl max-w-3xl mx-auto">
            High-precision cylindrical machining for complex components requiring tight tolerances and superior finishes.
          </p>
        </div>
      </section>

      {/* What is CNC Turning */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">What is CNC Turning?</h2>
              <div className="w-20 h-1 bg-[#087FC4] mb-6"></div>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                CNC (Computer Numerical Control) Turning is a highly precise manufacturing process where material is rotated while a cutting tool is fed parallel and perpendicular to the axis of rotation. This process removes material to create cylindrical parts with exact specifications.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our CNC turning centers are equipped to handle complex profiles, threading, boring, and grooving operations. The automation ensures consistency across batches, making it ideal for both custom single parts and production runs.
              </p>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="/images/cnc-turning.svg" 
                  alt="CNC Turning Machine" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Applications</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Common components manufactured using our CNC turning services.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {['Shafts', 'Pins', 'Bushings', 'Couplings', 'Threaded Components', 'Spacers', 'Fittings', 'Custom Fasteners'].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex items-center space-x-4">
                <CheckCircle className="text-[#087FC4] w-6 h-6 flex-shrink-0" />
                <span className="text-gray-800 font-semibold text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Machining Workflow */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Machining Workflow</h2>
            <div className="w-20 h-1 bg-[#087FC4] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-200 -z-10"></div>
            {[
              { title: "Review & Programming", desc: "Analyzing drawings and creating optimal CNC toolpaths." },
              { title: "Setup & Tooling", desc: "Machine preparation and precision tool loading." },
              { title: "Machining", desc: "Automated turning process with continuous monitoring." },
              { title: "Inspection", desc: "Final quality checks against specifications." }
            ].map((step, idx) => (
              <div key={idx} className="bg-white text-center relative">
                <div className="w-24 h-24 mx-auto bg-gray-50 rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-6 text-2xl font-bold text-[#087FC4]">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-[#2B3137] mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Component Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
            {[
              '/images/cnc-turning.svg',
              '/images/products/cnc-turned-components.svg',
              '/images/custom-components.svg',
              '/images/products/custom-components.svg',
              '/images/prototype-production.svg',
              '/images/about.png',
            ].map((src, i) => (
              <div key={i} className="aspect-square bg-gray-200 rounded overflow-hidden">
                <img 
                  src={src} 
                  alt={`Turned Component ${i + 1}`}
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

export default CNC_Turning;
