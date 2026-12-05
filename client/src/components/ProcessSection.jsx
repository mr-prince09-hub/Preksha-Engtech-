import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, FileText, Cog, CheckCircle2, SearchCheck, Truck, ArrowRight } from 'lucide-react';

const steps = [
  { id: 1, title: 'Inquiry', icon: ClipboardList, desc: 'Client requirement evaluation' },
  { id: 2, title: 'Drawing', icon: FileText, desc: 'CAD design & planning' },
  { id: 3, title: 'Machining', icon: Cog, desc: 'CNC/VMC manufacturing' },
  { id: 4, title: 'Quality Check', icon: CheckCircle2, desc: 'In-process inspection' },
  { id: 5, title: 'Inspection', icon: SearchCheck, desc: 'Final dimensional checks' },
  { id: 6, title: 'Delivery', icon: Truck, desc: 'Secure packaging & dispatch' }
];

export default function ProcessSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-4 block uppercase">Our Process</span>
          <h2 className="text-3xl md:text-5xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">
            How We <span className="text-[#087FC4]">Work</span>
          </h2>
          <p className="text-gray-600 text-lg">
            A streamlined manufacturing process ensuring precision, quality, and timely delivery.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-200 z-0"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4 relative z-10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="flex flex-col items-center text-center group">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-white border-4 border-gray-100 flex items-center justify-center text-[#2B3137] group-hover:border-[#087FC4] group-hover:text-[#087FC4] transition-colors duration-300 shadow-md relative z-10">
                      <Icon className="w-10 h-10" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#FF6A00] text-white flex items-center justify-center font-bold text-sm z-20 shadow-sm border-2 border-white">
                      {step.id}
                    </div>
                  </div>
                  <h3 className="text-lg font-['Manrope',sans-serif] font-bold text-[#2B3137] mt-6 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-tight px-2">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 text-center">
          <Link to="/contact" className="inline-flex items-center justify-center bg-[#2B3137] text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-[#FF6A00] transition-colors shadow-lg">
            Send Your Requirement <ArrowRight className="ml-3 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}