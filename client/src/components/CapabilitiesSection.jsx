import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Maximize, Rotate3D, ArrowRight, Check } from 'lucide-react';

const capabilities = [
  {
    id: 'cnc-turning',
    number: '01',
    title: 'CNC Turning',
    description: 'High-precision cylindrical component manufacturing with tight tolerances. Ideal for shafts, pins, connectors, and custom round parts.',
    icon: Rotate3D,
    points: ['Tolerances up to ±0.01mm', 'Various material capabilities', 'High volume production'],
    image: '/images/cnc-turning.svg',
    link: '/services/cnc-turning'
  },
  {
    id: 'vmc-3axis',
    number: '02',
    title: '3-Axis VMC Machining',
    description: 'Versatile milling operations for prismatic parts, slots, holes, and complex surface profiles with exceptional accuracy.',
    icon: Maximize,
    points: ['Complex geometries', 'Rapid prototyping', 'Excellent surface finish'],
    image: '/images/vmc-3-axis.svg',
    link: '/services/3-axis-vmc'
  },
  {
    id: 'vmc-4axis',
    number: '03',
    title: '4-Axis VMC Machining',
    description: 'Advanced multi-sided machining in a single setup. Reduces handling time and increases precision for complex cylindrical or angled features.',
    icon: Cpu,
    points: ['Multi-sided machining', 'Reduced setup time', 'Complex angled features'],
    image: '/images/vmc-4-axis.svg',
    link: '/services/4-axis-vmc'
  }
];

export default function CapabilitiesSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-4 block uppercase">Our Capabilities</span>
          <h2 className="text-3xl md:text-5xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">
            Advanced <span className="text-[#087FC4]">Machining</span> Capabilities
          </h2>
          <p className="text-gray-600 text-lg">
            Equipped with state-of-the-art machinery to deliver precision components that meet exact specifications.
          </p>
        </div>

        <div className="space-y-16">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div key={cap.id} className="flex flex-col lg:flex-row gap-12 items-center bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-shadow duration-300">
                <div className="w-full lg:w-5/12 h-64 lg:h-auto relative overflow-hidden self-stretch">
                  <img src={cap.image} alt={cap.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-0 left-0 bg-[#087FC4] text-white p-4 font-['Manrope',sans-serif] font-bold text-3xl rounded-br-2xl">
                    {cap.number}
                  </div>
                </div>
                
                <div className="w-full lg:w-7/12 p-8 lg:p-12 lg:pl-0">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-blue-50 text-[#087FC4] mb-6">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">{cap.title}</h3>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {cap.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {cap.points.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="mt-1 bg-green-100 rounded-full p-1">
                          <Check className="w-4 h-4 text-green-600" />
                        </div>
                        <span className="text-gray-700 font-medium">{point}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link to={cap.link} className="inline-flex items-center text-[#FF6A00] font-bold hover:text-[#2B3137] transition-colors group/link">
                    Explore Capability <ArrowRight className="ml-2 w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}