import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '918511356173';

const INITIAL_STATE = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '', // honeypot
};

const buildWhatsAppUrl = (data) => {
  const lines = [
    'Hello Preksha Engtech,',
    '*New Quick Inquiry from Website*',
    '',
    `*Name:* ${data.name.trim()}`,
    `*Email:* ${data.email.trim()}`,
    `*Phone:* ${data.phone.trim() || 'Not provided'}`,
    `*Subject:* ${data.subject.trim()}`,
    '*Message:*',
    data.message.trim(),
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
};

const ContactForm = () => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.website.trim()) {
      setError('Submission rejected.');
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setError('Please fill in your name, email, subject, and message.');
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(formData);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmittedUrl(whatsappUrl);
    setFormData(INITIAL_STATE);
  };

  if (submittedUrl) {
    return (
      <div className="p-8 rounded-lg bg-green-50 border border-green-200 text-center space-y-4">
        <div className="w-14 h-14 bg-[#25D366]/15 text-[#1f9d55] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137]">
          Inquiry Prepared for WhatsApp
        </h3>
        <p className="text-sm text-gray-600 max-w-md mx-auto">
          WhatsApp has been opened with your inquiry details. Simply press send in WhatsApp to deliver it directly to Preksha Engtech (+91 85113 56173).
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm px-5 py-2.5 rounded transition"
          >
            <MessageCircle className="w-4 h-4" /> Open WhatsApp Again
          </a>
          <button
            type="button"
            onClick={() => setSubmittedUrl('')}
            className="text-sm font-semibold text-[#087FC4] hover:underline"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 font-['Inter',sans-serif]">
      {/* Honeypot field hidden from human users */}
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {error && (
        <div role="alert" className="flex items-start gap-2.5 p-3.5 rounded bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
          <input
            type="text"
            name="name"
            required
            maxLength={120}
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#087FC4] focus:border-[#087FC4] outline-none transition-colors bg-gray-50 focus:bg-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            required
            maxLength={160}
            value={formData.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#087FC4] focus:border-[#087FC4] outline-none transition-colors bg-gray-50 focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <input
            type="tel"
            name="phone"
            maxLength={30}
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 85113 56173"
            className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#087FC4] focus:border-[#087FC4] outline-none transition-colors bg-gray-50 focus:bg-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
          <input
            type="text"
            name="subject"
            required
            maxLength={200}
            value={formData.subject}
            onChange={handleChange}
            placeholder="CNC / VMC Job Work Inquiry"
            className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#087FC4] focus:border-[#087FC4] outline-none transition-colors bg-gray-50 focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
        <textarea
          name="message"
          required
          maxLength={5000}
          rows="5"
          value={formData.message}
          onChange={handleChange}
          placeholder="Describe your component, quantity, material, or inquiry..."
          className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#087FC4] focus:border-[#087FC4] outline-none transition-colors bg-gray-50 focus:bg-white resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-3.5 rounded-sm font-['Manrope',sans-serif] font-bold transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
      >
        <MessageCircle className="w-5 h-5" /> Send Message via WhatsApp
      </button>
    </form>
  );
};

export default ContactForm;
