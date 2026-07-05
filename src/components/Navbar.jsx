import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Prebuilt', path: '/prebuilt' },
    { name: 'Customized', path: '/customized' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:py-6`}
    >
      <div className={`max-w-7xl mx-auto flex justify-between md:justify-center items-center transition-all duration-300`}>
        {/* Mobile Header */}
        <div className="md:hidden flex justify-between items-center w-full bg-white/80 backdrop-blur-md rounded-full px-6 py-3 border border-gray-200 shadow-sm">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white">
              <Hexagon size={20} className="fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tighter font-sora text-gray-900 uppercase">
              FORGELINE
            </span>
          </Link>
          <button
            className="text-gray-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Capsule Nav */}
        <nav className={`hidden md:grid grid-cols-3 items-center rounded-full px-12 py-4 border border-gray-200 bg-white/90 backdrop-blur-md shadow-sm min-w-[700px] transition-all duration-300 ${scrolled ? 'py-3 shadow-md bg-white' : ''}`}>
          <div className="flex justify-center space-x-12">
            <Link to="/prebuilt" className={`font-medium hover:text-blue-600 transition-colors ${location.pathname === '/prebuilt' ? 'text-blue-600' : 'text-gray-600'}`}>Prebuilt</Link>
            <Link to="/customized" className={`font-medium hover:text-blue-600 transition-colors ${location.pathname === '/customized' ? 'text-blue-600' : 'text-gray-600'}`}>Customized</Link>
          </div>
          
          <div className="flex justify-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white">
                <Hexagon size={20} className="fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tighter font-sora text-gray-900 uppercase">
                FORGELINE
              </span>
            </Link>
          </div>

          <div className="flex justify-center space-x-12">
            <Link to="/about" className={`font-medium hover:text-blue-600 transition-colors ${location.pathname === '/about' ? 'text-blue-600' : 'text-gray-600'}`}>About Us</Link>
            <Link to="/contact" className={`font-medium hover:text-blue-600 transition-colors ${location.pathname === '/contact' ? 'text-blue-600' : 'text-gray-600'}`}>Contact Us</Link>
          </div>
        </nav>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-6 right-6 bg-white shadow-xl rounded-2xl border border-gray-100 p-6 flex flex-col gap-4 overflow-hidden backdrop-blur-md">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-lg font-medium ${
                location.pathname === link.path ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
