import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Cog, Settings, Wrench, PhoneCall, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-[92vh] flex items-center bg-[#20272D] overflow-hidden">
      {/* Background Image & Overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/images/hero-machining.jpg")' }}
      >
        <div className="absolute inset-0 bg-[#20272D]/85 lg:bg-gradient-to-r lg:from-[#151B20] lg:via-[#20272D]/95 lg:to-[#20272D]/75"></div>
        {/* Subtle Grid Pattern Overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 py-16 lg:py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Content */}
          <div className="w-full lg:w-3/5 text-white">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-sm rounded text-[#FF6A00] font-['Inter',sans-serif] font-bold text-xs sm:text-sm tracking-wider uppercase mb-6 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse"></span>
              AHMEDABAD CNC &amp; VMC JOB WORK FACILITY
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-['Manrope',sans-serif] font-extrabold leading-tight mb-6">
              Precision CNC &amp; <span className="text-[#087FC4]">VMC Machining</span> Job Work
            </h1>
            
            <p className="text-[#AEB5B9] font-['Inter',sans-serif] text-base sm:text-lg md:text-xl mb-8 max-w-2xl leading-relaxed">
              <strong className="text-white">Preksha Engtech</strong> delivers high-precision CNC Turning and 3-Axis &amp; 4-Axis VMC Milling job work. We manufacture custom components directly from customer 2D/3D drawings with tight tolerances, superior finish, and fast delivery.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mb-10">
              <Link 
                to="/contact" 
                className="bg-[#FF6A00] hover:bg-[#E55F00] text-white px-7 py-4 rounded font-['Manrope',sans-serif] font-bold text-center transition-all flex items-center justify-center shadow-lg hover:shadow-[#FF6A00]/25 group text-sm sm:text-base"
              >
                <FileText size={19} className="mr-2" />
                Send Job Work Inquiry
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="tel:+918511356173" 
                className="border border-[#087FC4] bg-[#087FC4]/10 hover:bg-[#087FC4] text-white px-6 py-4 rounded font-['Manrope',sans-serif] font-bold text-center transition-all flex items-center justify-center text-sm sm:text-base"
              >
                <PhoneCall size={18} className="mr-2 text-[#5BB0E5]" />
                Call: 85113 56173
              </a>
            </div>
            
            {/* Feature Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-['Inter',sans-serif] text-xs sm:text-sm text-[#AEB5B9] border-t border-white/10 pt-6">
              <div className="flex items-center">
                <CheckCircle2 size={18} className="text-[#087FC4] mr-2 flex-shrink-0" />
                <span>Job Work As Per Drawing</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 size={18} className="text-[#087FC4] mr-2 flex-shrink-0" />
                <span>Tolerances up to ±0.01 mm</span>
              </div>
              <div className="flex items-center col-span-2 sm:col-span-1">
                <CheckCircle2 size={18} className="text-[#087FC4] mr-2 flex-shrink-0" />
                <span>Prototype to Batch Production</span>
              </div>
            </div>
          </div>

          {/* Right Content - Capability Card */}
          <div className="w-full lg:w-2/5 max-w-md">
            <div className="bg-[#20272D]/90 backdrop-blur-md border border-white/15 p-6 sm:p-8 rounded-xl shadow-2xl relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#087FC4] rounded-bl-full opacity-15"></div>
              
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[#FF6A00] text-xs font-bold uppercase tracking-wider block">PREKSHA ENGTECH</span>
                  <h3 className="text-white font-['Manrope',sans-serif] text-xl font-bold">Job Work Capabilities</h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-[#087FC4]/20 text-[#5BB0E5] border border-[#087FC4]/40 rounded">
                  Kathwada, GIDC
                </span>
              </div>
              
              <ul className="space-y-4">
                <li className="flex items-start p-3 rounded-lg bg-white/5 border border-white/5 hover:border-[#FF6A00]/40 transition-colors">
                  <div className="bg-[#FF6A00]/20 p-2.5 rounded mr-3.5 text-[#FF6A00] flex-shrink-0">
                    <Cog className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold font-['Manrope',sans-serif] text-base">CNC Turning Job Work</h4>
                    <p className="text-[#AEB5B9] text-xs font-['Inter',sans-serif] mt-0.5">Shafts, pins, bushings, threaded parts &amp; precision rotational parts.</p>
                  </div>
                </li>
                <li className="flex items-start p-3 rounded-lg bg-white/5 border border-white/5 hover:border-[#087FC4]/40 transition-colors">
                  <div className="bg-[#087FC4]/20 p-2.5 rounded mr-3.5 text-[#087FC4] flex-shrink-0">
                    <Settings className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold font-['Manrope',sans-serif] text-base">3-Axis VMC Milling Job Work</h4>
                    <p className="text-[#AEB5B9] text-xs font-['Inter',sans-serif] mt-0.5">Plates, housings, brackets, slots, hole patterns, face milling.</p>
                  </div>
                </li>
                <li className="flex items-start p-3 rounded-lg bg-white/5 border border-white/5 hover:border-[#FF6A00]/40 transition-colors">
                  <div className="bg-[#FF6A00]/20 p-2.5 rounded mr-3.5 text-[#FF6A00] flex-shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold font-['Manrope',sans-serif] text-base">4-Axis VMC Complex Machining</h4>
                    <p className="text-[#AEB5B9] text-xs font-['Inter',sans-serif] mt-0.5">Multi-sided rotary machining, helical milling, single-setup accuracy.</p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 pt-4 border-t border-white/10 text-center">
                <p className="text-xs text-gray-300 mb-2">Have a technical drawing or sample?</p>
                <Link
                  to="/contact"
                  className="text-xs font-bold text-[#FF6A00] hover:text-[#ff8533] uppercase tracking-wider inline-flex items-center"
                >
                  Send Inquiry for Immediate Review &rarr;
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce hidden md:flex">
        <span className="text-[#AEB5B9] text-[10px] font-['Inter',sans-serif] uppercase tracking-widest mb-1">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#087FC4] to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;