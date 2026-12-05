import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
// import { products } from '../data/products';

const Products = () => {
  const productList = [
    { id: 'cnc-turned-components', title: 'CNC Turned Components', desc: 'High precision turned parts for various industries.', img: '/images/products/cnc-turned-components.svg' },
    { id: 'vmc-machined-components', title: 'VMC Machined Parts', desc: 'Complex geometries handled with 3-axis and 4-axis VMCs.', img: '/images/products/vmc-machined-components.svg' },
    { id: 'custom-components', title: 'Custom Components', desc: 'Tailored solutions based on client drawings.', img: '/images/products/custom-components.svg' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#2B3137] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">Product Categories</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Discover our range of precision-manufactured components.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {productList.map((prod) => (
              <div key={prod.id} id={prod.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-shadow scroll-mt-24">
                <img src={prod.img} alt={prod.title} className="w-full h-64 object-cover" onError={(e) => { e.target.src = '/images/placeholder.svg'; }} />
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">{prod.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow">{prod.desc}</p>
                  <Link to="/contact" className="inline-flex items-center text-[#087FC4] font-semibold hover:text-[#2B3137] transition mt-auto">
                    Inquire Now <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#20272D] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold mb-6">Need a custom component?</h2>
          <Link to="/contact" className="inline-block bg-[#FF6A00] hover:bg-[#E55F00] text-white font-semibold py-3 px-8 rounded-md transition duration-300">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Products;
