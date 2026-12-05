import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

const ROUTE_META = {
  '/': {
    title: 'Preksha Engtech | Precision CNC & VMC Machining Job Work',
    description: 'Preksha Engtech — CNC Turning, 3-Axis & 4-Axis VMC Machining job work in Kathwada, Ahmedabad, Gujarat.',
  },
  '/about': {
    title: 'About Us | Preksha Engtech',
    description: 'Learn about Preksha Engtech precision CNC & VMC job work workshop in Kathwada GIDC, Ahmedabad.',
  },
  '/services': {
    title: 'Machining Services | Preksha Engtech',
    description: 'CNC Turning, 3-Axis VMC, 4-Axis VMC, Custom Component Manufacturing, and Prototype & Production Job Work.',
  },
  '/services/cnc-turning': {
    title: 'CNC Turning Job Work | Preksha Engtech',
    description: 'High-precision CNC turning services for shafts, pins, bushings, and cylindrical components.',
  },
  '/services/3-axis-vmc': {
    title: '3-Axis VMC Machining | Preksha Engtech',
    description: 'Accurate 3-Axis Vertical Machining Center milling, drilling, and tapping job work.',
  },
  '/services/4-axis-vmc': {
    title: '4-Axis VMC Machining | Preksha Engtech',
    description: 'Multi-sided 4-Axis VMC rotary indexing machining in a single setup.',
  },
  '/services/custom-components': {
    title: 'Custom Component Manufacturing | Preksha Engtech',
    description: 'Drawing-based custom CNC & VMC component job work tailored to client tolerances.',
  },
  '/services/prototype-production': {
    title: 'Prototype & Production Job Work | Preksha Engtech',
    description: 'Scalable CNC and VMC job work from single prototype validation to batch production.',
  },
  '/products': {
    title: 'Machined Products | Preksha Engtech',
    description: 'CNC turned components, VMC machined parts, and custom drawing-based components.',
  },
  '/industries': {
    title: 'Industries Served | Preksha Engtech',
    description: 'Precision CNC & VMC components for Automotive, Engineering, Automation, and Industrial Machinery.',
  },
  '/infrastructure': {
    title: 'Infrastructure & Machines | Preksha Engtech',
    description: 'CNC Turning Centers, 3-Axis & 4-Axis VMC machines, and inspection instruments.',
  },
  '/quality': {
    title: 'Quality Assurance | Preksha Engtech',
    description: 'Strict dimensional inspection and process control at Preksha Engtech.',
  },
  '/gallery': {
    title: 'Facility Gallery | Preksha Engtech',
    description: 'View our CNC turning, VMC machining setup, and manufactured components.',
  },
  '/blog': {
    title: 'Blog & Insights | Preksha Engtech',
    description: 'Technical guides on CNC turning, VMC machining, materials, and precision manufacturing.',
  },
  '/contact': {
    title: 'Contact Us | Preksha Engtech',
    description: 'Contact Preksha Engtech at 10, Gopinath Industrial Estate, Kathwada, Ahmedabad or call +91 85113 56173.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Preksha Engtech',
    description: 'Privacy and CAD drawing confidentiality policy for Preksha Engtech.',
  },
  '/terms': {
    title: 'Terms of Service | Preksha Engtech',
    description: 'Commercial and service terms for Preksha Engtech CNC & VMC machining job work.',
  },
};

function MainLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] || {
      title: 'Preksha Engtech | CNC & VMC Machining Job Work',
      description: 'Precision CNC Turning & VMC Machining job work in Kathwada, Ahmedabad, Gujarat.',
    };
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }

    if (hash) {
      const targetId = hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <TopBar />
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default MainLayout;
