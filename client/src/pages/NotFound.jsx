import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, FileText } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] bg-gray-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100 text-center">
        <div className="w-16 h-16 bg-[#087FC4]/10 text-[#087FC4] rounded-full flex items-center justify-center mx-auto mb-6">
          <Compass className="w-8 h-8" />
        </div>
        <span className="text-[#FF6A00] font-bold uppercase tracking-widest text-xs block mb-2">
          Error 404
        </span>
        <h1 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          The page you are looking for may have been moved or does not exist. Explore our CNC &amp; VMC machining services or request a quote below.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-[#2B3137] hover:bg-black text-white font-semibold px-6 py-3 rounded transition"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-[#FF6A00] hover:bg-[#E55F00] text-white font-semibold px-6 py-3 rounded transition"
          >
            <FileText className="w-4 h-4 mr-2" /> Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
