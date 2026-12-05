import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-[#20272D] text-[#AEB5B9] text-xs sm:text-sm py-2 font-['Inter',sans-serif] border-b border-white/10">
      <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-5 sm:space-x-6">
          <a href="tel:+918511356173" className="flex items-center text-white hover:text-[#087FC4] transition-colors font-semibold">
            <Phone size={15} className="mr-2 text-[#FF6A00]" />
            +91 85113 56173
          </a>
          <a href="mailto:info@prekshaengtech.com" className="hidden sm:flex items-center hover:text-[#087FC4] transition-colors">
            <Mail size={15} className="mr-2 text-[#087FC4]" />
            info@prekshaengtech.com
          </a>
        </div>
        <div className="flex items-center text-xs sm:text-sm">
          <span className="hidden lg:inline-block mr-4 text-xs font-semibold px-2 py-0.5 rounded bg-[#087FC4]/20 text-[#5BB0E5] border border-[#087FC4]/40">
            CNC &amp; VMC Job Work Specialist
          </span>
          <div className="flex items-center">
            <MapPin size={15} className="mr-1.5 text-[#FF6A00]" />
            <span>Kathwada, Ahmedabad, Gujarat - 382430</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;