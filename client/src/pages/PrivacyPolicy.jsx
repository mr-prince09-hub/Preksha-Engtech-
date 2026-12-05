import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#20272D] text-white py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-[#FF6A00] text-sm font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4" /> Legal &amp; Data Protection
          </div>
          <h1 className="text-3xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-300 text-sm">
            Effective for Preksha Engtech • Kathwada, Ahmedabad, Gujarat
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-100 space-y-8 text-gray-700 leading-relaxed">
          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              1. Information We Collect
            </h2>
            <p>
              When you submit a contact inquiry, request a CNC/VMC job work quote, or subscribe to updates on Preksha Engtech, we collect the contact and technical details you provide—such as your name, company name, email address, phone number, component specifications, and attached engineering drawings (PDF, DWG, DXF, STEP, IGES, ZIP, or image files).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              2. Confidentiality of Customer Drawings &amp; CAD Files
            </h2>
            <p>
              All 2D drawings, 3D CAD models, and part specifications shared with Preksha Engtech are treated as strictly confidential customer intellectual property. Uploaded CAD files are stored in private, non-public server storage accessible only to authorized Preksha Engtech personnel for feasibility review, tooling estimation, and manufacturing execution. We never sell, publish, or share your drawings with third parties except where required for authorized subcontracted processes with your prior approval.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              3. How We Use Your Data
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Evaluating technical feasibility and preparing CNC/VMC job work quotations.</li>
              <li>Communicating with you regarding inquiries, tolerances, delivery timelines, and order status.</li>
              <li>Improving website reliability, preventing spam/abuse, and fulfilling legal obligations.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              4. Data Retention &amp; Deletion Requests
            </h2>
            <p>
              We retain inquiry records and attached CAD files only as long as necessary to provide quotes, execute ongoing job work orders, or maintain standard business records. You may request deletion of your contact records or uploaded drawings at any time by contacting us.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
              5. Contact Information
            </h2>
            <p>
              <strong>Preksha Engtech</strong><br />
              10, Gopinath Industrial Estate, Kathwada-Singarva Road, Kathwada, Ahmedabad, Gujarat - 382430, India<br />
              Phone: +91 85113 56173 • Email: info@prekshaengtech.com
            </p>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <Link to="/contact" className="text-[#087FC4] font-semibold hover:underline">
              Contact Us Regarding Privacy &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
