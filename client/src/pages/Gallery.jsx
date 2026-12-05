import React from 'react';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const galleryImages = [
    '/images/hero-machining.jpg',
    '/images/about.png',
    '/images/cnc-turning.svg',
    '/images/vmc-3-axis.svg',
    '/images/vmc-4-axis.svg',
    '/images/custom-components.svg',
    '/images/prototype-production.svg',
    '/images/products/cnc-turned-components.svg',
    '/images/products/vmc-machined-components.svg',
    '/images/products/custom-components.svg',
    '/images/cnc-turning.svg',
    '/images/about.png',
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-[#2B3137] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">Gallery</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Take a glimpse inside our modern manufacturing facility.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px]">
            {galleryImages.map((src, idx) => {
              let spanClasses = '';
              if (idx === 0) spanClasses = 'col-span-2 row-span-2';
              else if (idx === 3) spanClasses = 'col-span-2 row-span-1';
              else if (idx === 6) spanClasses = 'row-span-2';
              else if (idx === 8) spanClasses = 'col-span-2';

              return (
                <div key={idx} className={`rounded-xl overflow-hidden bg-gray-200 group relative ${spanClasses}`}>
                  <img 
                    src={src} 
                    alt={`Gallery Image ${idx + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     <span className="text-white font-semibold tracking-wider uppercase text-sm">View</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#20272D] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold mb-6">Have a project in mind?</h2>
          <Link to="/contact" className="inline-block bg-[#FF6A00] hover:bg-[#E55F00] text-white font-semibold py-3 px-8 rounded-md transition duration-300">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
