import React from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-[#20272D] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-3 block uppercase">Get in Touch</span>
          <h1 className="text-4xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">
            Contact Preksha Engtech
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Reach out to our engineering team for CNC Turning and VMC Machining job work inquiries, drawing feasibility, or factory visits in Kathwada, Ahmedabad.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-6xl mx-auto">
            {/* Address */}
            <div className="bg-white p-7 rounded-xl text-center border-t-4 border-[#FF6A00] shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-[#FF6A00]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <MapPin className="w-7 h-7 text-[#FF6A00]" />
              </div>
              <h3 className="text-lg font-bold text-[#2B3137] mb-2 font-['Manrope',sans-serif]">Factory Address</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong>Preksha Engtech</strong><br/>
                10, Gopinath Industrial Estate,<br/>
                Kathwada-Singarva Road, Kathwada,<br/>
                Ahmedabad, Gujarat - 382430
              </p>
            </div>

            {/* Mobile / Phone */}
            <div className="bg-white p-7 rounded-xl text-center border-t-4 border-[#087FC4] shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-[#087FC4]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <Phone className="w-7 h-7 text-[#087FC4]" />
              </div>
              <h3 className="text-lg font-bold text-[#2B3137] mb-2 font-['Manrope',sans-serif]">Call Us Directly</h3>
              <p className="text-gray-600 text-sm mb-2">For urgent job work quotation:</p>
              <a href="tel:+918511356173" className="text-lg font-bold text-[#087FC4] hover:underline block">
                +91 85113 56173
              </a>
            </div>

            {/* WhatsApp */}
            <div className="bg-white p-7 rounded-xl text-center border-t-4 border-[#25D366] shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <MessageCircle className="w-7 h-7 text-[#25D366]" />
              </div>
              <h3 className="text-lg font-bold text-[#2B3137] mb-2 font-['Manrope',sans-serif]">WhatsApp Inquiries</h3>
              <p className="text-gray-600 text-sm mb-3">Share drawing PDF/STEP directly:</p>
              <a 
                href="https://wa.me/918511356173?text=Hello%20Preksha%20Engtech,%20I%20have%20a%20CNC/VMC%20job%20work%20inquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-bold text-[#25D366] hover:underline"
              >
                Chat: +91 85113 56173 &rarr;
              </a>
            </div>

            {/* Email & Hours */}
            <div className="bg-white p-7 rounded-xl text-center border-t-4 border-[#2B3137] shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-[#2B3137]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <Mail className="w-7 h-7 text-[#2B3137]" />
              </div>
              <h3 className="text-lg font-bold text-[#2B3137] mb-2 font-['Manrope',sans-serif]">Email &amp; Hours</h3>
              <a href="mailto:info@prekshaengtech.com" className="text-sm font-semibold text-[#087FC4] hover:underline block mb-2">
                info@prekshaengtech.com
              </a>
              <p className="text-xs text-gray-500 flex items-center justify-center">
                <Clock className="w-3.5 h-3.5 mr-1" /> Mon – Sat: 9:00 AM – 7:00 PM
              </p>
            </div>
          </div>

          {/* Form & Map Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
            {/* Form */}
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-lg border border-gray-100">
              <div className="mb-6">
                <span className="text-[#FF6A00] text-xs font-bold uppercase tracking-wider block">QUICK INQUIRY</span>
                <h2 className="text-2xl font-bold text-[#2B3137] font-['Manrope',sans-serif]">Send Job Work Requirements</h2>
                <p className="text-sm text-gray-500 mt-1">Fill out the form below to send your job work inquiry directly on WhatsApp.</p>
              </div>
              <ContactForm />
            </div>

            {/* Google Map */}
            <div className="h-full min-h-[480px] bg-gray-200 rounded-xl overflow-hidden relative shadow-md border border-gray-200 flex flex-col">
              <div className="bg-[#20272D] text-white p-4 text-sm flex items-center justify-between">
                <div>
                  <span className="font-bold">Preksha Engtech Factory</span>
                  <p className="text-xs text-gray-400">Kathwada Gopinath Industrial Estate, Ahmedabad</p>
                </div>
                <a 
                  href="https://maps.google.com/?q=10,+Gopinath+Industrial+Estate,+Kathwada-Singarva+Road,+Kathwada,+Ahmedabad,+Gujarat+382430"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs bg-[#087FC4] hover:bg-[#06639a] text-white px-3 py-1.5 rounded transition"
                >
                  Open in Maps
                </a>
              </div>
              <iframe 
                src="https://maps.google.com/maps?q=10,+Gopinath+Industrial+Estate,+Kathwada-Singarva+Road,+Kathwada,+Ahmedabad,+Gujarat+382430&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full flex-grow border-0 min-h-[400px]"
                allowFullScreen="" 
                loading="lazy"
                title="Preksha Engtech Google Maps Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
