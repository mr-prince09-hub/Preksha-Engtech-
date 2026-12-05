import React from 'react';
import { Link } from 'react-router-dom';
import { Settings, Car, Cpu, Factory, Hammer } from 'lucide-react';

const Industries = () => {
  const industryList = [
    { title: 'Automotive', icon: Car, image: '/images/products/cnc-turned-components.svg', desc: 'Precision parts for engines, transmissions, and suspension systems.' },
    { title: 'Engineering', icon: Settings, image: '/images/cnc-turning.svg', desc: 'Heavy-duty components for engineering applications.' },
    { title: 'Automation', icon: Cpu, image: '/images/products/vmc-machined-components.svg', desc: 'Intricate parts for robotics and automated assembly lines.' },
    { title: 'Industrial Machinery', icon: Factory, image: '/images/vmc-3-axis.svg', desc: 'Durable components for large-scale industrial machinery.' },
    { title: 'General Manufacturing', icon: Hammer, image: '/images/prototype-production.svg', desc: 'Versatile machining solutions for varied manufacturing needs.' }
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-[#2B3137] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">Industries We Serve</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Providing precision components across diverse industrial sectors.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {industryList.map((ind, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2">
                  <div className="bg-[#20272D] h-72 rounded-xl w-full flex items-center justify-center relative overflow-hidden shadow-lg">
                     <img src={ind.image} alt={ind.title} className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" onError={(e) => { e.target.style.display = 'none'; }} />
                     <ind.icon className="w-24 h-24 text-[#087FC4] relative z-10" />
                  </div>
                </div>
                <div className="w-full md:w-1/2 md:px-8">
                  <h3 className="text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">{ind.title}</h3>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#087FC4] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold mb-6">Partner with us for your industry needs</h2>
          <Link to="/contact" className="inline-block bg-[#FF6A00] hover:bg-[#E55F00] text-white font-semibold py-3 px-8 rounded-md transition duration-300">
            Send an Enquiry
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Industries;
