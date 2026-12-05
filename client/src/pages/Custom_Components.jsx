import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, FileCode, CheckCircle, Truck, ClipboardCheck, ChevronDown, ChevronUp } from 'lucide-react';

const Custom_Components = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: "What file formats do you accept for custom component drawings?",
      answer: "We accept various CAD formats including .STEP, .IGES, .DXF, .DWG, as well as standard PDF drawings with dimensional callouts."
    },
    {
      question: "Can you help optimize a design for manufacturability?",
      answer: "Yes, our engineers can review your drawings and suggest minor modifications to improve manufacturability and reduce costs without compromising function."
    },
    {
      question: "Is there a minimum order quantity (MOQ) for custom parts?",
      answer: "No, we cater to both single prototype requests and batch production runs. However, per-unit costs typically decrease with larger quantities."
    },
    {
      question: "How do you ensure the final part matches my drawing?",
      answer: "We implement strict quality control procedures, including first-article inspection and final measurements using calibrated precision instruments to ensure compliance with your specifications."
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
            Custom Component Manufacturing
          </h1>
          <p className="text-[#AEB5B9] text-lg md:text-xl max-w-3xl mx-auto">
            Bringing your precise specifications and engineering drawings to life with exceptional quality.
          </p>
        </div>
      </section>

      {/* Explanation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">Built to Your Exact Specifications</h2>
            <div className="w-20 h-1 bg-[#087FC4] mx-auto mb-8"></div>
            <p className="text-gray-600 text-lg max-w-4xl mx-auto leading-relaxed">
              We specialize in manufacturing bespoke mechanical components directly from client drawings. Whether you require complex geometries, specific material properties, or specialized finishes, our experienced team ensures that the final product meets your exact design intent and functional requirements.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
               <h3 className="font-bold text-[#2B3137] text-xl mb-3 border-b-2 border-gray-100 pb-2">Machinery Spares</h3>
               <p className="text-gray-600 text-sm">Replacement parts and custom modifications for industrial machinery.</p>
             </div>
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
               <h3 className="font-bold text-[#2B3137] text-xl mb-3 border-b-2 border-gray-100 pb-2">Jigs & Fixtures</h3>
               <p className="text-gray-600 text-sm">Custom tooling for assembly and inspection processes.</p>
             </div>
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
               <h3 className="font-bold text-[#2B3137] text-xl mb-3 border-b-2 border-gray-100 pb-2">Automotive Parts</h3>
               <p className="text-gray-600 text-sm">Specialized components for automotive and transportation sectors.</p>
             </div>
             <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
               <h3 className="font-bold text-[#2B3137] text-xl mb-3 border-b-2 border-gray-100 pb-2">Special Purpose</h3>
               <p className="text-gray-600 text-sm">Unique parts designed for specific scientific or industrial applications.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Our Manufacturing Workflow</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">A systematic approach from concept to delivery.</p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8">
            <div className="flex flex-col items-center text-center w-full md:w-1/5">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 border border-gray-100">
                <FileCode className="text-[#087FC4] w-8 h-8" />
              </div>
              <h4 className="font-bold text-[#2B3137]">Drawing Receipt</h4>
            </div>
            <div className="hidden md:block text-gray-300"><ChevronRight className="w-8 h-8" /></div>
            
            <div className="flex flex-col items-center text-center w-full md:w-1/5">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 border border-gray-100">
                <ClipboardCheck className="text-[#087FC4] w-8 h-8" />
              </div>
              <h4 className="font-bold text-[#2B3137]">Review & Quote</h4>
            </div>
            <div className="hidden md:block text-gray-300"><ChevronRight className="w-8 h-8" /></div>

            <div className="flex flex-col items-center text-center w-full md:w-1/5">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 border border-gray-100">
                <CheckCircle className="text-[#087FC4] w-8 h-8" />
              </div>
              <h4 className="font-bold text-[#2B3137]">Machining</h4>
            </div>
            <div className="hidden md:block text-gray-300"><ChevronRight className="w-8 h-8" /></div>

            <div className="flex flex-col items-center text-center w-full md:w-1/5">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 border border-gray-100">
                <Truck className="text-[#087FC4] w-8 h-8" />
              </div>
              <h4 className="font-bold text-[#2B3137]">QC & Delivery</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Component Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square bg-gray-100 rounded overflow-hidden">
                <img 
                  src="/images/custom-components.svg" 
                  alt={`Custom Component ${i}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-5 bg-white hover:bg-gray-50 transition-colors text-left"
                >
                  <span className="font-semibold text-lg text-[#2B3137]">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="text-[#087FC4]" /> : <ChevronDown className="text-gray-400" />}
                </button>
                {openFaq === index && (
                  <div className="p-5 bg-gray-50 border-t border-gray-200 text-gray-600">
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

export default Custom_Components;
