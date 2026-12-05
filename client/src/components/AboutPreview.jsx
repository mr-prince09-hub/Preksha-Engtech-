import React from 'react';
import { Link } from 'react-router-dom';
import { Settings2, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AboutPreview() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left: Image & Accent */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[600px] shadow-2xl">
              <img src="/images/about.png" alt="Preksha Engtech CNC Machining Facility" className="w-full h-full object-cover" />
            </div>
            
            {/* Accent Card */}
            <div className="absolute -bottom-8 -right-4 lg:bottom-12 lg:-right-12 bg-[#2B3137] text-white p-6 rounded-xl shadow-xl max-w-xs border-l-4 border-[#FF6A00]">
              <div className="flex items-start gap-4">
                <div className="bg-[#087FC4] p-3 rounded-lg text-white">
                  <Settings2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-['Manrope',sans-serif] font-bold text-lg leading-tight mb-1">JOB WORK FACILITY</h4>
                  <p className="text-[#AEB5B9] text-sm">CNC Turning &amp; 3/4-Axis VMC</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right: Content */}
          <div className="w-full lg:w-1/2 mt-12 lg:mt-0">
            <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-4 block uppercase">About Preksha Engtech</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6 leading-tight">
              Precision CNC &amp; VMC <span className="text-[#087FC4]">Job Work Solutions</span>
            </h2>
            
            <p className="text-xl text-gray-800 font-medium mb-6 leading-relaxed">
              Based in Kathwada, Ahmedabad, Preksha Engtech is a dedicated manufacturing partner providing precision CNC turning and 3-axis &amp; 4-axis VMC machining job work.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              We specialize in executing custom component job work strictly according to your 2D drawings, 3D CAD models, or physical samples. Whether you need initial prototype development, batch job work, or regular production machining, we ensure tight tolerances (up to ±0.01mm), superior surface finish, and on-time dispatch.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#087FC4] w-6 h-6 flex-shrink-0" />
                <span className="text-gray-800 font-semibold">Drawing-Based Custom Machining &amp; Job Work</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#087FC4] w-6 h-6 flex-shrink-0" />
                <span className="text-gray-800 font-semibold">Fast Quoting &amp; Reliable Batch Delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#087FC4] w-6 h-6 flex-shrink-0" />
                <span className="text-gray-800 font-semibold">Strict Dimensional Quality Inspection</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/about" className="inline-flex items-center justify-center bg-[#2B3137] text-white px-8 py-4 rounded font-bold hover:bg-black transition-colors shadow-lg">
                Company Profile
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center bg-[#FF6A00] text-white px-8 py-4 rounded font-bold hover:bg-[#E55F00] transition-colors shadow-lg">
                Send Job Work Inquiry <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}