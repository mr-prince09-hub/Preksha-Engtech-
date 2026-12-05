import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const [menuState, setMenuState] = useState({
    path: location.pathname,
    mobileOpen: false,
    dropdown: null,
  });
  const dropdownRef = useRef(null);

  const isMobileMenuOpen = menuState.path === location.pathname ? menuState.mobileOpen : false;
  const activeDropdown = menuState.path === location.pathname ? menuState.dropdown : null;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuState((prev) => ({ ...prev, dropdown: null }));
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (name) => {
    setMenuState((prev) => ({
      path: location.pathname,
      mobileOpen: prev.path === location.pathname ? prev.mobileOpen : false,
      dropdown: prev.path === location.pathname && prev.dropdown === name ? null : name,
    }));
  };

  const toggleMobileMenu = () => {
    setMenuState((prev) => ({
      path: location.pathname,
      mobileOpen: prev.path === location.pathname ? !prev.mobileOpen : true,
      dropdown: null,
    }));
  };

  const closeMenus = () => {
    setMenuState({ path: location.pathname, mobileOpen: false, dropdown: null });
  };

  const services = [
    { name: 'CNC Turning', path: '/services/cnc-turning' },
    { name: '3 Axis VMC Machining', path: '/services/3-axis-vmc' },
    { name: '4 Axis VMC Machining', path: '/services/4-axis-vmc' },
    { name: 'Custom Component Manufacturing', path: '/services/custom-components' },
    { name: 'Prototype & Production Job Work', path: '/services/prototype-production' },
  ];

  const products = [
    { name: 'CNC Turned Components', path: '/products#cnc-turned-components' },
    { name: 'VMC Machined Components', path: '/products#vmc-machined-components' },
    { name: 'Custom Components', path: '/products#custom-components' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm font-['Inter',sans-serif]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center h-20">
          {/* Logo */}
          <Link to="/" onClick={closeMenus} className="flex-shrink-0 mr-6 xl:mr-10 flex items-center" aria-label="Preksha Engtech Home">
            <img
              src="/images/logo.png"
              alt="Preksha Engtech"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7 whitespace-nowrap" ref={dropdownRef}>
            <Link to="/" onClick={closeMenus} className="text-gray-800 hover:text-[#087FC4] font-medium transition-colors">Home</Link>
            <Link to="/about" onClick={closeMenus} className="text-gray-800 hover:text-[#087FC4] font-medium transition-colors">About Us</Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => toggleDropdown('services')}
                className="flex items-center text-gray-800 hover:text-[#087FC4] font-medium transition-colors"
              >
                Services <ChevronDown size={16} className="ml-1" />
              </button>
              {activeDropdown === 'services' && (
                <div className="absolute top-full left-0 w-64 bg-white shadow-lg border border-gray-100 py-2 mt-1 rounded-sm">
                  {services.map((service, index) => (
                    <Link
                      key={index}
                      to={service.path}
                      onClick={closeMenus}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#087FC4]"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => toggleDropdown('products')}
                className="flex items-center text-gray-800 hover:text-[#087FC4] font-medium transition-colors"
              >
                Products <ChevronDown size={16} className="ml-1" />
              </button>
              {activeDropdown === 'products' && (
                <div className="absolute top-full left-0 w-64 bg-white shadow-lg border border-gray-100 py-2 mt-1 rounded-sm">
                  {products.map((product, index) => (
                    <Link
                      key={index}
                      to={product.path}
                      onClick={closeMenus}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#087FC4]"
                    >
                      {product.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/industries" onClick={closeMenus} className="text-gray-800 hover:text-[#087FC4] font-medium transition-colors">Industries</Link>
            <Link to="/blog" onClick={closeMenus} className="text-gray-800 hover:text-[#087FC4] font-medium transition-colors">Blog</Link>
            <Link to="/contact" onClick={closeMenus} className="text-gray-800 hover:text-[#087FC4] font-medium transition-colors">Contact</Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center ml-auto">
            <Link
              to="/contact"
              onClick={closeMenus}
              className="bg-[#FF6A00] hover:bg-[#E55F00] text-white px-5 xl:px-6 py-2.5 rounded-sm font-medium transition-colors font-['Manrope',sans-serif] whitespace-nowrap"
            >
              INQUIRE NOW
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center ml-auto">
            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-label="Toggle navigation menu"
              className="text-gray-800 hover:text-[#087FC4] p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link to="/" onClick={closeMenus} className="block text-gray-800 font-medium py-2">Home</Link>
            <Link to="/about" onClick={closeMenus} className="block text-gray-800 font-medium py-2">About Us</Link>

            <div className="py-2">
              <div className="font-medium text-gray-800 mb-2">Services</div>
              <div className="pl-4 space-y-2 border-l-2 border-gray-100">
                {services.map((service, index) => (
                  <Link key={index} to={service.path} onClick={closeMenus} className="block text-sm text-gray-600">{service.name}</Link>
                ))}
              </div>
            </div>

            <div className="py-2">
              <div className="font-medium text-gray-800 mb-2">Products</div>
              <div className="pl-4 space-y-2 border-l-2 border-gray-100">
                {products.map((product, index) => (
                  <Link key={index} to={product.path} onClick={closeMenus} className="block text-sm text-gray-600">{product.name}</Link>
                ))}
              </div>
            </div>

            <Link to="/industries" onClick={closeMenus} className="block text-gray-800 font-medium py-2">Industries</Link>
            <Link to="/blog" onClick={closeMenus} className="block text-gray-800 font-medium py-2">Blog</Link>
            <Link to="/contact" onClick={closeMenus} className="block text-gray-800 font-medium py-2">Contact</Link>

            <div className="pt-4 border-t border-gray-100">
              <Link
                to="/contact"
                onClick={closeMenus}
                className="block text-center bg-[#FF6A00] text-white px-6 py-3 rounded-sm font-medium w-full"
              >
                INQUIRE NOW
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
