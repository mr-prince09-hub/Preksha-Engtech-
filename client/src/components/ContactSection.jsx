import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight, MessageCircle } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-4 block uppercase">Get in Touch</span>
          <h2 className="text-3xl md:text-5xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">
            Contact <span className="text-[#087FC4]">Preksha Engtech</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Looking for CNC Turning or VMC Machining job work in Ahmedabad? Contact our engineering team today for technical consultation and competitive quotes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-[#087FC4] flex items-center justify-center flex-shrink-0 group-hover:bg-[#087FC4] group-hover:text-white transition-colors duration-300">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-2">Our Factory Address</h3>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Preksha Engtech</strong><br />
                  10, Gopinath Industrial Estate,<br />
                  Kathwada-Singarva Road, Kathwada,<br />
                  Ahmedabad, Gujarat - 382430, India
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-[#087FC4] flex items-center justify-center flex-shrink-0 group-hover:bg-[#087FC4] group-hover:text-white transition-colors duration-300">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-2">Mobile / WhatsApp</h3>
                <p className="text-gray-600 leading-relaxed">
                  <a href="tel:+918511356173" className="text-lg font-bold text-[#087FC4] hover:underline block">
                    +91 85113 56173
                  </a>
                  <span className="text-xs text-gray-500">Available Mon – Sat (9:00 AM – 7:00 PM)</span>
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-[#087FC4] flex items-center justify-center flex-shrink-0 group-hover:bg-[#087FC4] group-hover:text-white transition-colors duration-300">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-2">Email for Drawing / RFQ</h3>
                <p className="text-gray-600 leading-relaxed">
                  <a href="mailto:info@prekshaengtech.com" className="text-[#087FC4] hover:underline">
                    info@prekshaengtech.com
                  </a>
                </p>
              </div>
            </div>
          </div>
          
          {/* Right: CTA Card */}
          <div className="bg-[#20272D] p-10 rounded-2xl text-center shadow-xl relative overflow-hidden text-white">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
             
             <span className="text-[#FF6A00] font-bold uppercase tracking-wider text-xs mb-3 block">QUICK JOB WORK QUOTE</span>
             <h3 className="text-2xl sm:text-3xl font-['Manrope',sans-serif] font-bold text-white mb-4 relative z-10">
               Have Drawings Ready?
             </h3>
             <p className="text-[#AEB5B9] mb-8 relative z-10 text-sm sm:text-base leading-relaxed">
               Share your CAD files, drawings, or sample details. We provide fast quotation with material, tooling, and cycle time estimates.
             </p>
             
             <div className="space-y-3 relative z-10">
               <Link to="/contact" className="inline-flex items-center justify-center bg-[#FF6A00] text-white px-8 py-4 rounded font-bold hover:bg-[#E55F00] transition-colors w-full shadow-lg">
                 Go to Quick Inquiry Form <ArrowRight className="ml-2 w-5 h-5" />
               </Link>
               <a 
                 href="https://wa.me/918511356173?text=Hello%20Preksha%20Engtech,%20I%20have%20a%20CNC/VMC%20job%20work%20requirement."
                 target="_blank"
                 rel="noopener noreferrer"
                 className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-3.5 rounded font-bold transition-colors w-full shadow"
               >
                 <MessageCircle className="mr-2 w-5 h-5" /> Chat on WhatsApp: 8511356173
               </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}