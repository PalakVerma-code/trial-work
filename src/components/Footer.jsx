import React from 'react';
import { Link } from 'react-router-dom';
import { Hexagon } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-transparent border-t border-gray-200 pt-16 pb-8 px-6 lg:px-12 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto mb-16 pb-12 border-b border-gray-200">
        <div className="max-w-xl">
          <h3 className="text-2xl font-bold font-sora mb-4 text-gray-900">Stay Updated.</h3>
          <p className="text-gray-600 text-sm mb-6">Join our newsletter to receive the latest updates on our products, exclusive offers, and technical insights.</p>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
            <input type="email" placeholder="Enter your email address" required className="flex-grow bg-white/50 backdrop-blur-sm border border-gray-300 rounded-full px-6 py-3 outline-none focus:border-blue-600 transition-colors text-sm" />
            <button type="submit" className="bg-black text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white">
              <Hexagon size={20} className="fill-current" />
            </div>
            <span className="text-2xl font-bold tracking-tighter font-sora text-gray-900 uppercase">
              FORGELINE
            </span>
          </Link>
          <p className="text-gray-600 text-sm max-w-sm mt-4 leading-relaxed">
            We forge digital experiences that elevate brands and drive real results. Partner with us for your next web or app project.
          </p>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-gray-900">Quick Links</h4>
          <ul className="flex flex-col gap-3">
            <li><Link to="/" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">Home</Link></li>
            <li><Link to="/prebuilt" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">Prebuilt</Link></li>
            <li><Link to="/customized" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">Customized</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-gray-900">Company</h4>
          <ul className="flex flex-col gap-3">
            <li><Link to="/about" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">Contact</Link></li>
            <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto h-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
        <span>
          Forgeline &copy; {new Date().getFullYear()}
        </span>
        <div className="flex gap-8">
          <span>London, UK</span>
          <span>San Francisco, CA</span>
        </div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
