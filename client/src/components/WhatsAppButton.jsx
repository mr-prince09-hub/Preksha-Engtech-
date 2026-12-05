import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/918511356173?text=Hello%20Preksha%20Engtech%2C%20I%20have%20a%20CNC%2FVMC%20machining%20job%20work%20inquiry."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 transform hover:-translate-y-1 group flex items-center justify-center border-2 border-white/20"
      aria-label="Send Job Work Inquiry on WhatsApp"
    >
      <MessageCircle size={28} />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-3 bg-[#20272D] text-white text-xs sm:text-sm font-['Inter',sans-serif] font-medium px-3.5 py-1.5 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
        WhatsApp Job Work Inquiry: 8511356173
      </span>
    </a>
  );
};

export default WhatsAppButton;
