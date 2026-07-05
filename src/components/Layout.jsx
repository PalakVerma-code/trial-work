import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import Marquee from './Marquee.jsx';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col font-inter relative">
      {/* Persistent Global Background */}
      <div className="fixed inset-0 z-[-1] bg-[#f8f9fa] w-full h-full" style={{ backgroundImage: 'linear-gradient(to right, #ebebeb 1px, transparent 1px), linear-gradient(to bottom, #ebebeb 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-50/50 via-purple-50/30 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-40 -left-40 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <Navbar />
      <main className="flex-grow pt-24 overflow-hidden">
        <Outlet />
      </main>
      <Marquee />
      <Footer />
    </div>
  );
}
