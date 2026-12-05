import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowRight, PhoneCall } from 'lucide-react';

export default function QuoteCTA() {
  return (
    <section className="py-20 bg-[#20272D] text-white overflow-hidden relative border-t border-b border-white/10">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#151B20] transform skew-x-[-20deg] translate-x-32 hidden lg:block"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <div className="w-full lg:w-3/5">
            <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-4 block uppercase">FAST JOB WORK QUOTATION</span>
            <h2 className="text-3xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6 text-white leading-tight">
              Have a CNC or VMC <br className="hidden md:block"/>
              <span className="text-[#087FC4]">Job Work Requirement?</span>
            </h2>
            <p className="text-[#AEB5B9] text-base sm:text-lg mb-8 max-w-xl leading-relaxed">
              Send us your component drawings or technical specs. Preksha Engtech provides fast review, material guidance, and competitive job work rates for prototype and volume batches.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="inline-flex items-center justify-center bg-[#FF6A00] text-white px-8 py-4 rounded font-bold hover:bg-[#E55F00] transition-colors shadow-lg text-base">
                Send Job Work Inquiry <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href="tel:+918511356173" className="inline-flex items-center justify-center bg-transparent border-2 border-white/30 text-white px-6 py-4 rounded font-bold hover:border-white hover:bg-white/5 transition-colors text-base">
                <PhoneCall className="mr-2 w-5 h-5 text-[#5BB0E5]" /> Direct Call: 85113 56173
              </a>
            </div>
          </div>
          
          <div className="w-full lg:w-2/5">
            <div className="bg-white rounded-2xl p-8 shadow-2xl text-[#2B3137] transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center text-[#087FC4] mb-6">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-['Manrope',sans-serif] font-bold mb-4">Drawing &amp; RFQ Checklist</h3>
              <ul className="space-y-3.5 mb-8 text-sm sm:text-base">
                <li className="flex items-center gap-3 text-gray-700">
                  <ArrowRight className="w-4 h-4 text-[#FF6A00] flex-shrink-0" /> <span>2D Drawings (PDF, DWG, DXF) with Tolerances</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <ArrowRight className="w-4 h-4 text-[#FF6A00] flex-shrink-0" /> <span>3D CAD Models (STEP, IGES, Parasolid)</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <ArrowRight className="w-4 h-4 text-[#FF6A00] flex-shrink-0" /> <span>Raw Material (MS, SS, Al, Brass, EN)</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <ArrowRight className="w-4 h-4 text-[#FF6A00] flex-shrink-0" /> <span>Batch Quantity &amp; Expected Delivery Schedule</span>
                </li>
              </ul>
              <Link to="/contact" className="text-[#087FC4] font-bold hover:text-[#2B3137] transition-colors inline-flex items-center">
                Go to Quick Inquiry Form <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}