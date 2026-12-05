import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck } from 'lucide-react';

const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#20272D] text-white py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-[#FF6A00] text-sm font-bold uppercase tracking-wider mb-3">
            <FileCheck className="w-4 h-4" /> Commercial &amp; Service Terms
          </div>
          <h1 className="text-3xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-300 text-sm">
            Preksha Engtech • CNC &amp; VMC Machining Job Work Services
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-100 space-y-8 text-gray-700 leading-relaxed">
          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              1. Quotations &amp; Technical Specifications
            </h2>
            <p>
              All quotations provided through this website or via direct email/phone are estimates based on the drawings, material specifications, tolerances, and batch quantities supplied at the time of inquiry. Final commercial pricing and lead times are confirmed upon review of final approved 2D/3D drawings or physical samples.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              2. Customer-Supplied Drawings &amp; Raw Material
            </h2>
            <p>
              Customers are responsible for ensuring submitted engineering drawings contain accurate dimensions, tolerances, thread callouts, and surface finish notes. Where raw material is supplied by the customer on a job-work basis, material grade consistency and timely arrival govern the machining schedule.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              3. Intellectual Property &amp; Confidentiality
            </h2>
            <p>
              Preksha Engtech respects customer ownership of all CAD files, technical drawings, and custom component designs submitted for quotation or production. Submitted files are used solely to evaluate and execute your job work orders.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              4. Acceptable Website Use
            </h2>
            <p>
              You agree not to misuse quote or contact forms, attempt automated scraping or spam submissions, or upload malicious files. Form submissions are subject to file type restrictions (up to 25 MB) and rate limiting.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              5. Governing Jurisdiction
            </h2>
            <p>
              These terms are governed by the laws of India, with jurisdiction in Ahmedabad, Gujarat. For questions, contact us at <strong>info@prekshaengtech.com</strong> or <strong>+91 85113 56173</strong>.
            </p>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <Link to="/contact" className="text-[#087FC4] font-semibold hover:underline">
              Contact Us for Inquiries &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
