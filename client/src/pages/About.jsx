import React from 'react';
import { Link } from 'react-router-dom';
import { Target, CheckCircle2, Clock, ChevronRight, MapPin, Phone, FileText } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-[#20272D] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-[#FF6A00] font-semibold uppercase tracking-wider mb-4">About Preksha Engtech</div>
          <h1 className="text-4xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">
            Precision CNC &amp; VMC Job Work Excellence
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
            We are a precision machining and job work facility based in Kathwada, Ahmedabad, dedicated to delivering drawing-accurate CNC turned and VMC machined components.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/images/about.png" alt="Preksha Engtech Machining Workshop" className="w-full rounded-lg shadow-xl" onError={(e) => { e.target.src = '/images/placeholder.svg'; }} />
            </div>
            <div>
              <span className="text-[#FF6A00] font-bold tracking-wider text-sm mb-3 block uppercase">Factory &amp; Capabilities</span>
              <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-6">
                Reliable Job Work Partner in Ahmedabad
              </h2>
              <p className="text-gray-600 mb-5 leading-relaxed">
                <strong>Preksha Engtech</strong> specializes in manufacturing precision components using modern CNC Turning Centers and 3-Axis &amp; 4-Axis Vertical Machining Centers (VMC). Our facility in Kathwada GIDC is equipped to handle everything from urgent prototypes to large batch production job work.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We work with diverse engineering materials including Mild Steel, Alloy Steels (EN series), Stainless Steel (SS304, SS316), Aluminum, Brass, and engineering plastics, ensuring high repeatability and customer satisfaction.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start"><CheckCircle2 className="text-[#087FC4] mt-1 mr-3 flex-shrink-0" /><span className="text-gray-700">Strict adherence to customer drawing dimensions &amp; tolerances (±0.01 mm)</span></li>
                <li className="flex items-start"><CheckCircle2 className="text-[#087FC4] mt-1 mr-3 flex-shrink-0" /><span className="text-gray-700">High speed, accurate 3-axis and 4-axis multi-sided VMC milling</span></li>
                <li className="flex items-start"><CheckCircle2 className="text-[#087FC4] mt-1 mr-3 flex-shrink-0" /><span className="text-gray-700">Fair job work pricing with dependable delivery timelines</span></li>
              </ul>
              
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-gray-700 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF6A00] flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Factory Location:</strong> 10, Gopinath Industrial Estate, Kathwada-Singarva Road, Kathwada, Ahmedabad, Gujarat - 382430
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-[#20272D] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#FF6A00] font-bold uppercase tracking-wider text-sm block mb-3">Our Core Principles</span>
            <h2 className="text-3xl font-['Manrope',sans-serif] font-bold">Built for Customer Trust &amp; Quality</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#2B3137] p-8 rounded-lg border border-white/5">
              <Target className="w-12 h-12 text-[#FF6A00] mb-6" />
              <h3 className="text-xl font-['Manrope',sans-serif] font-bold mb-4">Drawing &amp; Requirement Focused</h3>
              <p className="text-gray-400 text-sm leading-relaxed">We thoroughly review 2D/3D drawings before starting machining, eliminating errors and setup variations.</p>
            </div>
            <div className="bg-[#2B3137] p-8 rounded-lg border border-white/5">
              <CheckCircle2 className="w-12 h-12 text-[#087FC4] mb-6" />
              <h3 className="text-xl font-['Manrope',sans-serif] font-bold mb-4">Precision &amp; Quality Assured</h3>
              <p className="text-gray-400 text-sm leading-relaxed">In-process inspection using precision verniers, micrometers, height gauges, and bore gauges for flawless fitment.</p>
            </div>
            <div className="bg-[#2B3137] p-8 rounded-lg border border-white/5">
              <Clock className="w-12 h-12 text-[#FF6A00] mb-6" />
              <h3 className="text-xl font-['Manrope',sans-serif] font-bold mb-4">Responsive &amp; On-Time</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Direct communication with our technical team and transparent scheduling for batch deliveries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-center text-[#2B3137] mb-14">Our Machining Services</h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {[
              { title: 'CNC Turning Job Work', desc: 'Precise cylindrical shafts, pins, bushings, threaded and tapered components', link: '/services/cnc-turning' },
              { title: '3-Axis VMC Machining', desc: 'Precision milling, drilling, pocketing, slotting, and profiling', link: '/services/3-axis-vmc' },
              { title: '4-Axis VMC Machining', desc: 'Multi-sided indexing and complex angled machining in a single clamping', link: '/services/4-axis-vmc' },
              { title: 'Custom Component Job Work', desc: 'Tailored manufacturing directly from engineering drawings or samples', link: '/services/custom-components' },
              { title: 'Prototype to Batch Production', desc: 'From 1-off prototype validation to regular volume job work production', link: '/services/prototype-production' },
            ].map((cap, idx) => (
              <Link 
                to={cap.link} 
                key={idx} 
                className="flex items-center justify-between p-6 bg-white border border-gray-200 shadow-sm rounded-lg hover:border-[#087FC4] hover:shadow-md transition group"
              >
                <div>
                  <h4 className="text-lg font-bold text-[#2B3137] group-hover:text-[#087FC4] transition-colors">{cap.title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{cap.desc}</p>
                </div>
                <ChevronRight className="text-[#087FC4] group-hover:translate-x-1 transition-transform flex-shrink-0 ml-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#087FC4] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-['Manrope',sans-serif] font-bold mb-6">Need CNC or VMC Job Work for Your Factory?</h2>
          <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto">Send your drawings or contact Preksha Engtech today. We provide prompt quotes and free technical feasibility review.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center justify-center bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold py-3.5 px-8 rounded shadow-lg transition">
              <FileText className="mr-2 w-5 h-5" /> Send Job Work Inquiry
            </Link>
            <a href="tel:+918511356173" className="inline-flex items-center justify-center bg-white text-[#2B3137] hover:bg-gray-100 font-bold py-3.5 px-8 rounded shadow-lg transition">
              <Phone className="mr-2 w-5 h-5 text-[#087FC4]" /> Call: +91 85113 56173
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;