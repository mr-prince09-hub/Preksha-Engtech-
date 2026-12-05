import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Settings, Activity, ChevronDown, ChevronUp } from 'lucide-react';

const Prototype_Production = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: "What is considered a 'small to medium' production run?",
      answer: "We typically define small to medium runs as anywhere from 50 to a few thousand parts, depending on the complexity of the component."
    },
    {
      question: "How fast can you deliver a prototype?",
      answer: "Prototype delivery times depend on complexity and material availability, but we strive to offer rapid turnarounds to support your development cycle."
    },
    {
      question: "Does the cost per unit decrease from prototype to production?",
      answer: "Yes, once the programming and setup processes are established during the prototype phase, the per-unit cost significantly decreases for production volumes."
    },
    {
      question: "Can I make design changes after the prototype phase?",
      answer: "Absolutely. The purpose of prototyping is validation. We can adjust the CNC programs based on your testing feedback before commencing the production run."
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
            Prototype & Production Job Work
          </h1>
          <p className="text-[#AEB5B9] text-lg md:text-xl max-w-3xl mx-auto">
            Scalable manufacturing solutions from initial concept validation to reliable batch production.
          </p>
        </div>
      </section>

      {/* Positioning Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">Seamless Scaling</h2>
              <div className="w-20 h-1 bg-[#087FC4] mb-8"></div>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Navigating the transition from prototype to production can be challenging. We bridge this gap by offering a seamless workflow where the knowledge gained during prototyping directly informs and optimizes the production run.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We focus on small to medium volume production. This allows us to maintain strict quality control, offer flexible scheduling, and provide personalized attention to every batch of parts we manufacture.
              </p>
            </div>
            <div className="w-full lg:w-1/2 flex gap-6">
              <div className="flex-1 bg-gray-50 p-8 rounded-lg text-center shadow-sm border border-gray-100 flex flex-col justify-center">
                <Settings className="w-12 h-12 mx-auto text-[#087FC4] mb-4" />
                <h3 className="text-xl font-bold text-[#2B3137] mb-2">Prototyping</h3>
                <p className="text-gray-500 text-sm">Validating design and functionality.</p>
              </div>
              <div className="flex-1 bg-[#087FC4] text-white p-8 rounded-lg text-center shadow-md flex flex-col justify-center">
                <Activity className="w-12 h-12 mx-auto text-white mb-4" />
                <h3 className="text-xl font-bold mb-2">Production</h3>
                <p className="text-blue-100 text-sm">Consistent batch manufacturing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">The Development Lifecycle</h2>
            <div className="w-20 h-1 bg-[#087FC4] mx-auto"></div>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
            
            {[
              { title: "Consultation & Review", desc: "Understanding part requirements and manufacturability assessment." },
              { title: "Prototype Manufacturing", desc: "Producing initial units for physical testing and validation." },
              { title: "Client Testing & Feedback", desc: "You test the prototype in real-world conditions." },
              { title: "Process Optimization", desc: "Refining CNC programs and tooling for efficiency based on feedback." },
              { title: "Batch Production", desc: "Scaling up to required quantities with consistent quality control." }
            ].map((step, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-[#087FC4] text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  {idx + 1}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded shadow border border-gray-100">
                  <h3 className="font-bold text-[#2B3137] text-lg mb-1">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Production Examples</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-video bg-gray-200 rounded overflow-hidden">
                <img 
                  src="/images/prototype-production.svg" 
                  alt={`Production Batch ${i}`}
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

export default Prototype_Production;
