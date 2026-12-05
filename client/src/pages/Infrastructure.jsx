import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const Infrastructure = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-[#2B3137] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">Our Infrastructure</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">State-of-the-art facilities equipped for high-precision manufacturing.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">Machining Capabilities</h2>
            <p className="text-gray-600 text-lg">Our facility is equipped with modern machinery to ensure the highest level of accuracy, efficiency, and repeatability in our manufacturing processes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="bg-gray-50 p-8 rounded-lg border-t-4 border-[#087FC4] shadow-sm">
              <h3 className="text-2xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">CNC Lathes</h3>
              <ul className="space-y-4">
                <li className="flex items-center"><CheckCircle className="text-[#087FC4] mr-3 w-6 h-6"/> <span className="text-gray-700">High-speed turning operations</span></li>
                <li className="flex items-center"><CheckCircle className="text-[#087FC4] mr-3 w-6 h-6"/> <span className="text-gray-700">Tight tolerance maintenance</span></li>
                <li className="flex items-center"><CheckCircle className="text-[#087FC4] mr-3 w-6 h-6"/> <span className="text-gray-700">Automated bar feeding for efficiency</span></li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border-t-4 border-[#FF6A00] shadow-sm">
              <h3 className="text-2xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">VMC Machines</h3>
              <ul className="space-y-4">
                <li className="flex items-center"><CheckCircle className="text-[#FF6A00] mr-3 w-6 h-6"/> <span className="text-gray-700">3-Axis & 4-Axis Machining</span></li>
                <li className="flex items-center"><CheckCircle className="text-[#FF6A00] mr-3 w-6 h-6"/> <span className="text-gray-700">Complex milling operations</span></li>
                <li className="flex items-center"><CheckCircle className="text-[#FF6A00] mr-3 w-6 h-6"/> <span className="text-gray-700">High precision tooling setup</span></li>
              </ul>
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-8 text-center">Quality Equipment</h2>
            <div className="bg-[#20272D] text-white p-10 rounded-xl shadow-lg">
              <p className="mb-8 text-gray-300 text-lg text-center max-w-2xl mx-auto">We utilize advanced metrology equipment to guarantee every part meets stringent specifications.</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <li className="flex items-center bg-[#2B3137] p-4 rounded-lg"><CheckCircle className="text-[#087FC4] mr-3 w-6 h-6"/> Coordinate Measuring Machines (CMM)</li>
                <li className="flex items-center bg-[#2B3137] p-4 rounded-lg"><CheckCircle className="text-[#087FC4] mr-3 w-6 h-6"/> Profile Projectors</li>
                <li className="flex items-center bg-[#2B3137] p-4 rounded-lg"><CheckCircle className="text-[#087FC4] mr-3 w-6 h-6"/> Surface Roughness Testers</li>
                <li className="flex items-center bg-[#2B3137] p-4 rounded-lg"><CheckCircle className="text-[#087FC4] mr-3 w-6 h-6"/> Precision Gauges and Micrometers</li>
              </ul>
            </div>
          </div>

          <div>
             <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-8 text-center">Facility Overview</h2>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { src: '/images/hero-machining.jpg', alt: 'CNC & VMC Machining Bay' },
                  { src: '/images/about.png', alt: 'Precision Machining Workshop' },
                  { src: '/images/cnc-turning.svg', alt: 'CNC Turning Center' },
                  { src: '/images/vmc-3-axis.svg', alt: 'VMC Machining Center' },
                ].map((item, i) => (
                  <div key={i} className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative">
                    <img src={item.src} alt={item.alt} className="w-full h-full object-cover" onError={(e) => { e.target.src = '/images/placeholder.svg'; }} />
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#087FC4] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold mb-6">Schedule a Facility Visit</h2>
          <Link to="/contact" className="inline-block bg-[#FF6A00] hover:bg-[#E55F00] text-white font-semibold py-3 px-8 rounded-md transition duration-300">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Infrastructure;
