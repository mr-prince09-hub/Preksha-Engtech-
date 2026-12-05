import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import blogPosts from '../data/blog.js';
import { apiRequest } from '../utils/api';

const Blog = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subMessage, setSubMessage] = useState({ type: '', text: '' });
  const categories = ['All', 'CNC Machining', 'VMC Machining', 'Manufacturing', 'Components'];

  const posts = blogPosts;
  const filteredPosts = activeFilter === 'All' ? posts : posts.filter((p) => p.category === activeFilter);
  const featuredPost = posts[0];

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!subscriberEmail.trim()) return;
    setSubmitting(true);
    setSubMessage({ type: '', text: '' });

    try {
      const res = await apiRequest('/api/subscribers', {
        method: 'POST',
        body: JSON.stringify({ email: subscriberEmail.trim() }),
      });
      setSubMessage({ type: 'success', text: res.message || 'Subscribed successfully!' });
      setSubscriberEmail('');
    } catch (err) {
      setSubMessage({ type: 'error', text: err.message || 'Unable to subscribe right now.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#2B3137] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6">Blog &amp; Insights</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Latest news, tips, and insights from the machining industry.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Featured Post */}
          {activeFilter === 'All' && featuredPost && (
            <div className="mb-16 bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100">
              <div className="md:w-1/2">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover min-h-[350px]"
                  onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
                />
              </div>
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <span className="text-[#FF6A00] font-bold uppercase tracking-wider text-sm mb-3">{featuredPost.category}</span>
                <h2 className="text-3xl lg:text-4xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-4">{featuredPost.title}</h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">{featuredPost.excerpt}</p>
                <div className="flex items-center text-sm text-gray-500 mb-8">
                  <Calendar className="w-4 h-4 mr-2" /> {featuredPost.date}
                </div>
                <Link to={`/blog/${featuredPost.slug}`} className="inline-flex items-center text-[#087FC4] font-semibold hover:text-blue-700 transition">
                  Read Full Article <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-full font-medium transition-colors border ${activeFilter === cat ? 'bg-[#087FC4] text-white border-[#087FC4]' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                  onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
                />
                <div className="p-6 flex-grow flex flex-col">
                  <span className="text-xs font-bold text-[#FF6A00] uppercase tracking-wider mb-2">{post.category}</span>
                  <h3 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500 flex items-center"><Calendar className="w-4 h-4 mr-1.5" /> {post.date}</span>
                    <Link to={`/blog/${post.slug}`} className="text-[#087FC4] text-sm font-bold hover:underline">Read More</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#20272D] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold mb-6">Stay Updated</h2>
          <p className="mb-8 text-gray-400 max-w-xl mx-auto">Subscribe to our newsletter for the latest industry updates.</p>
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              value={subscriberEmail}
              onChange={(e) => setSubscriberEmail(e.target.value)}
              placeholder="Your Email Address"
              className="w-full px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#087FC4]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#087FC4] hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 px-6 rounded-md transition duration-300 whitespace-nowrap"
            >
              {submitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          {subMessage.text && (
            <p className={`mt-4 text-sm inline-flex items-center gap-1.5 ${subMessage.type === 'success' ? 'text-[#25D366]' : 'text-red-400'}`}>
              {subMessage.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              {subMessage.text}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
