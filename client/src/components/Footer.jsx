import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#20272D] text-[#AEB5B9] font-['Inter',sans-serif] pt-16 border-t border-white/10">
      <div className="container mx-auto px-4 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Company Info */}
          <div>
            <Link to="/" className="inline-block mb-6 bg-white rounded-md px-3 py-1.5">
              <img src="/images/logo.png" alt="Preksha Engtech" className="h-11 w-auto object-contain" />
            </Link>
            <p className="mb-6 text-sm leading-relaxed">
              Specialized CNC &amp; VMC machining job work unit. Providing high-precision CNC Turning and 3-Axis &amp; 4-Axis VMC Milling services for prototype, batch, and production job work.
            </p>
            <Link 
              to="/contact" 
              className="inline-block bg-[#FF6A00] hover:bg-[#E55F00] text-white px-6 py-2.5 rounded-sm font-medium transition-colors font-['Manrope',sans-serif] text-sm"
            >
              SEND JOB WORK INQUIRY
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-['Manrope',sans-serif] text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Machining Services', path: '/services' },
                { name: 'Machined Products', path: '/products' },
                { name: 'Industries Served', path: '/industries' },
                { name: 'Infrastructure & Machines', path: '/infrastructure' },
                { name: 'Quality Assurance', path: '/quality' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="flex items-center hover:text-[#087FC4] transition-colors text-sm">
                    <ChevronRight size={14} className="mr-2 text-[#FF6A00]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-['Manrope',sans-serif] text-lg font-semibold mb-6">Job Work Capabilities</h3>
            <ul className="space-y-3">
              {[
                { name: 'CNC Turning Job Work', path: '/services/cnc-turning' },
                { name: '3-Axis VMC Machining', path: '/services/3-axis-vmc' },
                { name: '4-Axis VMC Milling', path: '/services/4-axis-vmc' },
                { name: 'Custom Component Machining', path: '/services/custom-components' },
                { name: 'Prototype & Production Job Work', path: '/services/prototype-production' },
              ].map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="flex items-center hover:text-[#087FC4] transition-colors text-sm">
                    <ChevronRight size={14} className="mr-2 text-[#FF6A00]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-['Manrope',sans-serif] text-lg font-semibold mb-6">Factory Location</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-[#FF6A00] flex-shrink-0 mt-1" />
                <span className="text-sm leading-relaxed text-gray-300">
                  10, Gopinath Industrial Estate,<br />
                  Kathwada-Singarva Road, Kathwada,<br />
                  Ahmedabad, Gujarat - 382430, India
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-[#FF6A00] flex-shrink-0" />
                <a href="tel:+918511356173" className="hover:text-white transition-colors text-sm font-semibold text-white">
                  +91 85113 56173
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-[#FF6A00] flex-shrink-0" />
                <a href="mailto:info@prekshaengtech.com" className="hover:text-white transition-colors text-sm break-all">
                  info@prekshaengtech.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#151B20] py-6 border-t border-gray-800">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            &copy; {currentYear} Preksha Engtech. All Rights Reserved. Precision CNC &amp; VMC Job Work.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;