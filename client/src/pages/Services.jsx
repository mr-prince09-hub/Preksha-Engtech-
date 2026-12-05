import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';
import services from '../data/services';

const servicesData = [
  {
    ...services[0],
    features: ['High precision & repeatability', 'Complex geometries', 'Various materials supported']
  },
  {
    ...services[1],
    features: ['Efficient material removal', 'Excellent surface finish', 'Cost-effective for many parts']
  },
  {
    ...services[2],
    features: ['Multi-sided machining', 'Reduced setup time', 'Higher positional accuracy']
  },
  {
    ...services[3],
    features: ['Built to exact specifications', 'Strict quality control', 'Wide range of applications']
  },
  {
    ...services[4],
    features: ['Rapid prototyping', 'Scalable production', 'Consistent quality']
  }
];

const Services = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#2B3137] text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/grid-pattern.svg')] bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B3137] to-[#20272D] opacity-90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#087FC4] font-semibold tracking-wider uppercase text-sm mb-4 block">Our Expertise</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-['Manrope',sans-serif] font-bold mb-6">
            Precision Machining Services
          </h1>
          <p className="text-[#AEB5B9] text-lg md:text-xl max-w-3xl mx-auto">
            Delivering high-quality CNC and VMC machining solutions with unyielding precision and reliability.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">What We Do</h2>
            <div className="w-20 h-1 bg-[#087FC4] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Preksha Engtech specializes in precision CNC Turning and 3-Axis &amp; 4-Axis VMC Machining job work. Located in Kathwada, Ahmedabad, our facility provides reliable drawing-based component manufacturing and job work for engineering and manufacturing industries.
            </p>
          </div>

          {/* Services List */}
          <div className="space-y-16">
            {servicesData.map((service, index) => (
              <div key={service.id} id={service.id} className={`flex flex-col lg:flex-row gap-10 items-center scroll-mt-24 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-lg overflow-hidden shadow-xl aspect-video bg-gray-200">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/images/placeholder.svg';
                      }}
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-lg"></div>
                  </div>
                </div>
                <div className="w-full lg:w-1/2 space-y-6">
                  <h3 className="text-2xl md:text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137]">{service.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className="w-6 h-6 text-[#087FC4] mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <Link 
                      to={service.link}
                      className="inline-flex items-center text-[#087FC4] font-semibold hover:text-[#066196] transition-colors"
                    >
                      View Service Details <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className="bg-[#2B3137] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#087FC4] font-semibold tracking-wider uppercase text-sm mb-4 block">Ready to start?</span>
          <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold text-white mb-6">
            Get a Quote for Your Project
          </h2>
          <p className="text-[#AEB5B9] text-lg mb-10">
            Share your requirements and drawings with us. Our team will review and provide a competitive quote promptly.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-[#FF6A00] text-white font-bold rounded hover:bg-[#E55F00] transition-colors text-lg"
          >
            Contact Us <ChevronRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;