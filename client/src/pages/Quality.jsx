import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Search, Activity } from 'lucide-react';

const Quality = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-[#2B3137] text-white py-20 relative">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">Quality Assurance</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Uncompromising commitment to precision and excellence in every component we deliver.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
             <ShieldCheck className="w-20 h-20 text-[#087FC4] mx-auto mb-6" />
             <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">Our Quality Approach</h2>
             <p className="text-gray-600 text-lg">Quality is built into our process from the very first step. We adhere to rigorous standards to ensure consistency, reliability, and precision.</p>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
             
             <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-[#087FC4] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold">
                   1
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-lg bg-gray-50 shadow-sm border border-gray-100">
                   <h3 className="font-bold text-[#2B3137] text-xl mb-2 font-['Manrope',sans-serif]">Raw Material Inspection</h3>
                   <p className="text-gray-600">Thorough verification of incoming materials against mill test certificates and specifications.</p>
                </div>
             </div>

             <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-[#087FC4] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold">
                   2
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-lg bg-gray-50 shadow-sm border border-gray-100">
                   <h3 className="font-bold text-[#2B3137] text-xl mb-2 font-['Manrope',sans-serif]">In-Process Inspection</h3>
                   <p className="text-gray-600">Continuous monitoring during manufacturing runs to maintain dimensional accuracy and tolerances.</p>
                </div>
             </div>

             <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-[#087FC4] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold">
                   3
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-lg bg-gray-50 shadow-sm border border-gray-100">
                   <h3 className="font-bold text-[#2B3137] text-xl mb-2 font-['Manrope',sans-serif]">Final Quality Check</h3>
                   <p className="text-gray-600">Comprehensive final inspection before packaging to guarantee compliance with customer drawings.</p>
                </div>
             </div>

          </div>
        </div>
      </section>

      <section className="py-20 bg-[#20272D] text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-center mb-12">Quality Parameters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             <div className="flex items-start p-8 bg-[#2B3137] rounded-xl shadow-lg border border-gray-700">
                <Search className="w-10 h-10 text-[#FF6A00] mr-5 shrink-0" />
                <div>
                   <h4 className="text-xl font-bold mb-3 font-['Manrope',sans-serif]">Dimensional Accuracy</h4>
                   <p className="text-gray-400">Ensuring all parts meet the exact specifications down to tight micro-tolerances.</p>
                </div>
             </div>
             <div className="flex items-start p-8 bg-[#2B3137] rounded-xl shadow-lg border border-gray-700">
                <Activity className="w-10 h-10 text-[#FF6A00] mr-5 shrink-0" />
                <div>
                   <h4 className="text-xl font-bold mb-3 font-['Manrope',sans-serif]">Surface Finish</h4>
                   <p className="text-gray-400">Strict adherence to required surface roughness (Ra) values for optimal performance.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">Need certified precision components?</h2>
          <Link to="/contact" className="inline-block bg-[#087FC4] hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-md transition duration-300">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Quality;
