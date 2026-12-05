import React from 'react';
import { Factory, Settings, Cog, Wrench, Boxes, Car, Cpu } from 'lucide-react';
import industries from '../data/industries';

const industryIcons = {
  Car: Car,
  Factory: Factory,
  Settings: Settings,
  Cog: Cog,
  Cpu: Cpu,
  Wrench: Wrench,
  Boxes: Boxes
};

export default function IndustriesSection() {
  return (
    <section className="py-24 bg-[#2B3137] text-white relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-4 block uppercase">Industries We Serve</span>
          <h2 className="text-3xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">
            Versatile Solutions for <span className="text-[#087FC4]">Every Sector</span>
          </h2>
          <p className="text-[#AEB5B9] text-lg">
            Delivering high-quality machined components across diverse industrial applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {industries?.slice(0, 5).map((industry, index) => {
            const Icon = industryIcons[industry.icon] || Factory;
            return (
              <div key={index} className="group relative overflow-hidden rounded-xl bg-[#20272D] border border-gray-700 hover:border-[#087FC4] transition-colors duration-300">
                <div className="absolute inset-0 z-0">
                  <img src={industry.image || '/images/placeholder.svg'} alt={industry.title} className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-500" onError={(e) => { e.target.style.display = 'none'; }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#20272D] via-[#20272D]/80 to-transparent"></div>
                </div>
                
                <div className="relative z-10 p-6 flex flex-col items-center text-center h-full">
                  <div className="w-14 h-14 rounded-full bg-[#2B3137] border border-gray-600 flex items-center justify-center text-[#FF6A00] mb-4 group-hover:scale-110 group-hover:bg-[#087FC4] group-hover:text-white group-hover:border-[#087FC4] transition-all duration-300 shadow-lg">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-['Manrope',sans-serif] font-bold text-white mb-2">{industry.title}</h3>
                  <p className="text-[#AEB5B9] text-sm text-balance">
                    {industry.description}
                  </p>
                </div>
              </div>
            );
          }) || (
            <div className="col-span-full text-center text-[#AEB5B9]">
              Industry data not available.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}