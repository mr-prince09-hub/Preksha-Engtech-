import React from 'react';
import { useParams, Link } from 'react-router-dom';
import DOMPurify from 'dompurify';
import { Calendar, User, ArrowLeft, ArrowRight, FileQuestion } from 'lucide-react';
import blogPosts from '../data/blog.js';

const BlogDetails = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[65vh] bg-gray-50 flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-md border border-gray-100 text-center">
          <div className="w-14 h-14 bg-[#087FC4]/10 text-[#087FC4] rounded-full flex items-center justify-center mx-auto mb-5">
            <FileQuestion className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3">
            Article Not Found
          </h1>
          <p className="text-gray-600 text-sm mb-6">
            The requested article could not be found. Browse our latest CNC &amp; VMC machining guides instead.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center justify-center bg-[#087FC4] hover:bg-[#0668A1] text-white font-semibold px-6 py-2.5 rounded transition"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Articles
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const safeContent = DOMPurify.sanitize(post.content);

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#2B3137] text-white py-20">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Link to="/blog" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
          </Link>
          <div className="text-[#FF6A00] font-bold tracking-wider uppercase mb-4 text-sm">{post.category}</div>
          <h1 className="text-3xl md:text-5xl font-['Manrope',sans-serif] font-bold mb-6 leading-tight">{post.title}</h1>
          <div className="flex items-center justify-center gap-6 text-gray-400 text-sm">
            <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {post.date}</span>
            <span className="flex items-center"><User className="w-4 h-4 mr-2" /> {post.author || 'Preksha Engtech Technical Team'}</span>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-auto max-h-[500px] object-cover rounded-xl mb-12 shadow-md"
            onError={(e) => { e.target.src = '/images/placeholder.svg'; }}
          />

          <div
            className="prose prose-lg max-w-none text-gray-700 prose-headings:font-['Manrope',sans-serif] prose-headings:text-[#2B3137] prose-a:text-[#087FC4]"
            dangerouslySetInnerHTML={{ __html: safeContent }}
          />

          <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#2B3137] mb-6 font-['Manrope',sans-serif]">Explore Our Services</h3>
            <p className="mb-6 text-gray-600">Interested in CNC turning or VMC job work for your components?</p>
            <Link to="/services" className="text-white bg-[#087FC4] hover:bg-blue-700 font-semibold px-6 py-3 rounded-md inline-flex items-center transition">
              View Machining Services <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-10 text-center">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedPosts.map((rp) => (
              <Link to={`/blog/${rp.slug}`} key={rp.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 block hover:shadow-md transition">
                <span className="text-xs font-bold text-[#FF6A00] uppercase tracking-wider mb-3 block">{rp.category}</span>
                <h3 className="text-xl font-['Manrope',sans-serif] font-bold text-[#2B3137] mb-3 leading-snug">{rp.title}</h3>
                <span className="text-sm text-gray-500 flex items-center"><Calendar className="w-3 h-3 mr-1.5" /> {rp.date}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#20272D] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-['Manrope',sans-serif] font-bold mb-6">Need Precision Components?</h2>
          <Link to="/contact" className="inline-block bg-[#FF6A00] hover:bg-[#E55F00] text-white font-semibold py-3 px-8 rounded-md transition duration-300">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
