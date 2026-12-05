import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

const VMC_3_Axis = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: "What is 3-Axis VMC machining?",
      answer: "3-Axis Vertical Machining Center (VMC) machining involves a cutting tool that moves across the X, Y, and Z axes to remove material from a workpiece, making it ideal for milling flat or relatively simple 3D shapes."
    },
    {
      question: "What types of materials can be milled?",
      answer: "We process a vast array of materials including aluminum, steel alloys, stainless steel, cast iron, brass, copper, and engineering plastics."
    },
    {
      question: "When should I choose 3-axis over 4-axis machining?",
      answer: "3-axis machining is the most cost-effective choice for parts that don't require machining on multiple sides or complex continuous undercuts. If the part can be machined from a single orientation or easily repositioned, 3-axis is typically preferred."
    },
    {
      question: "What kind of surface finishes can be achieved?",
      answer: "We can achieve very fine surface finishes directly from the machine, and can accommodate specific finish requirements through proper tooling and speed/feed optimization."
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
            3-Axis VMC Machining
          </h1>
          <p className="text-[#AEB5B9] text-lg md:text-xl max-w-3xl mx-auto">
            Versatile milling solutions for flat parts, enclosures, and brackets with precision and efficiency.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">Service Overview</h2>
              <div className="w-20 h-1 bg-[#087FC4] mb-6"></div>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Our 3-Axis Vertical Machining Centers provide reliable, high-speed milling for a wide range of industrial applications. The cutting tool moves along three axes (X, Y, and Z), allowing for efficient material removal on flat or contoured surfaces.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                This process is highly effective for operations like face milling, profile milling, drilling, tapping, and counterboring. It offers an excellent balance of speed, precision, and cost-effectiveness for many standard component designs.
              </p>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="/images/vmc-3-axis.svg" 
                  alt="3 Axis VMC" 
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
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Ideal components for 3-axis milling operations.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Housings', 'Brackets', 'Plates', 'Fixtures', 'Enclosures', 'Heatsinks'].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow border border-gray-100 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="text-[#087FC4] w-6 h-6" />
                </div>
                <span className="text-gray-800 font-semibold text-lg">{item}</span>
              </div>
            ))}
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
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { step: "01", title: "CAD/CAM Setup", desc: "Generating toolpaths from models." },
              { step: "02", title: "Workholding", desc: "Securing material on the table." },
              { step: "03", title: "Milling", desc: "Executing precision material removal." },
              { step: "04", title: "Finishing", desc: "Deburring and surface treatment." }
            ].map((item, idx) => (
              <div key={idx} className="p-6">
                <div className="text-4xl font-black text-gray-200 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-[#2B3137] mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Component Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
            {[
              '/images/vmc-3-axis.svg',
              '/images/products/vmc-machined-components.svg',
              '/images/custom-components.svg',
              '/images/products/custom-components.svg',
              '/images/prototype-production.svg',
              '/images/about.png',
            ].map((src, i) => (
              <div key={i} className="aspect-square bg-gray-200 rounded overflow-hidden">
                <img 
                  src={src} 
                  alt={`VMC 3-Axis Component ${i + 1}`}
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

export default VMC_3_Axis;
