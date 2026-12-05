import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import products from '../data/products';

export default function ProductsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-4 block uppercase">Featured Products</span>
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137]">
              Precision <span className="text-[#087FC4]">Components</span> We Manufacture
            </h2>
          </div>
          <Link to="/products" className="hidden md:inline-flex items-center text-[#2B3137] font-bold hover:text-[#087FC4] transition-colors mt-6 md:mt-0">
            View All Products <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products?.slice(0, 6).map((product, index) => (
            <div key={product.id || index} className="group flex flex-col bg-gray-50 rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                <img 
                  src={product.image || '/images/placeholder.svg'} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-[#2B3137] text-xs font-bold px-3 py-1 rounded uppercase tracking-wide">
                  {product.category || 'Component'}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 right-4 text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-3xl">
                  {(index + 1).toString().padStart(2, '0')}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow bg-white">
                <h3 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3 group-hover:text-[#087FC4] transition-colors">{product.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow line-clamp-2">{product.description}</p>
                <Link to={`/products#${product.id}`} className="inline-flex items-center text-[#087FC4] font-semibold group-hover:text-[#FF6A00] transition-colors">
                  View Details <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          )) || (
            <div className="col-span-full text-center py-10 text-gray-500">
              No products found in data.
            </div>
          )}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link to="/products" className="inline-flex items-center justify-center bg-[#2B3137] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#087FC4] transition-colors">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}