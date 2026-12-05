import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import services from '../data/services';

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-4 block">OUR SERVICES</span>
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137]">
              CNC & VMC <span className="text-[#087FC4]">Machining Services</span>
            </h2>
          </div>
          <Link to="/services" className="hidden md:inline-flex items-center text-[#087FC4] font-semibold hover:text-[#2B3137] transition-colors mt-6 md:mt-0">
            View All Services <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services?.slice(0, 5).map((service, index) => (
            <div key={index} className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full bg-white">
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img 
                  src={service.image || '/images/placeholder.svg'} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B3137]/80 to-transparent"></div>
                <div className="absolute top-4 left-4 bg-[#FF6A00] text-white w-10 h-10 flex items-center justify-center font-bold rounded">
                  {(index + 1).toString().padStart(2, '0')}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-xl font-['Manrope',sans-serif] font-bold">{service.title}</h3>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
                <Link to={service.link || `/services#${service.id}`} className="inline-flex items-center text-[#087FC4] font-semibold group-hover:text-[#FF6A00] transition-colors">
                  Explore Service <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          )) || <div className="col-span-full py-8 text-center text-gray-500">Service data not available</div>}
        </div>
        <div className="mt-8 text-center md:hidden">
          <Link to="/services" className="inline-flex items-center justify-center bg-[#2B3137] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#087FC4] transition-colors">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}