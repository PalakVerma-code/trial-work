import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import Accordion from '../components/Accordion.jsx';
import { ArrowRight, Code, Zap, Shield, Smartphone } from 'lucide-react';

export default function Home() {
  const faqs = [
    {
      question: "What is your typical project timeline?",
      answer: "Prebuilt solutions can be launched within 1-2 weeks. Customized projects typically take between 8-12 weeks depending on the complexity of features and design requirements."
    },
    {
      question: "Who owns the code after delivery?",
      answer: "You do. Once the final payment is cleared, full intellectual property rights and source code for custom projects are transferred to you. For prebuilt solutions, you receive a perpetual license."
    },
    {
      question: "Do you offer post-launch support?",
      answer: "Yes, we offer ongoing maintenance and support packages to ensure your application remains secure, up-to-date, and fully functional as your business grows."
    },
    {
      question: "How does your pricing work?",
      answer: "We offer fixed-price contracts for clearly defined custom projects and predictable subscription models for prebuilt SaaS tools. Contact us for a detailed proposal."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-transparent text-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h1 className="text-[56px] md:text-[80px] leading-[1.1] font-bold tracking-tighter mb-8 font-sora text-gray-900">
                Crafting the digital architecture of <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">tomorrow.</span>
              </h1>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-10 font-medium">
                We forge high-performance web and mobile applications with surgical precision. From turnkey SaaS solutions to bespoke enterprise systems.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/customized" className="bg-black text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wide hover:shadow-xl hover:-translate-y-1 transition-all text-center">
                  START A PROJECT
                </Link>
                <Link to="/prebuilt" className="bg-transparent border border-gray-300 text-gray-900 px-8 py-4 rounded-full text-sm font-semibold tracking-wide hover:border-gray-500 hover:bg-gray-50 transition-all text-center">
                  VIEW WORK
                </Link>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-12 flex items-center justify-center gap-4">
                <div className="flex -space-x-3">
                  <img src="/src/assets/images/avatar_1_1783236460452.jpg" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" referrerPolicy="no-referrer" />
                  <img src="/src/assets/images/avatar_2_1783236475121.jpg" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" referrerPolicy="no-referrer" />
                  <img src="/src/assets/images/avatar_3_1783236491889.jpg" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" referrerPolicy="no-referrer" />
                </div>
                <p className="text-sm font-medium text-gray-500">
                  Trusted by <span className="text-gray-900 font-bold">1.3L+</span> Audience
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Moving Logo Belt Section */}
      <section className="py-12 border-b border-gray-200 overflow-hidden relative" style={{ backgroundImage: 'linear-gradient(to right, #f8f9fa 1px, transparent 1px), linear-gradient(to bottom, #f8f9fa 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#f8f9fa] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#f8f9fa] to-transparent z-10 pointer-events-none"></div>
        <div className="flex whitespace-nowrap animate-marquee w-max opacity-60 hover:opacity-100 transition-opacity duration-500 relative z-0" style={{ animationDuration: '40s' }}>
          {[1, 2].map((set) => (
             <div key={set} className="flex items-center gap-20 px-10 text-gray-400 font-black">
                <span className="italic font-serif text-4xl text-[#999]">ceya*</span>
                <span className="tracking-tighter text-4xl text-[#999]">minitpe.</span>
                <span className="font-light tracking-widest text-5xl text-[#aaa]">plom</span>
                <span className="flex items-center gap-2 text-[#999]"><span className="font-black text-5xl">D⋈</span> <span className="text-xs font-normal uppercase leading-tight text-left">Daily<br/>Objects</span></span>
                <span className="font-serif tracking-widest text-3xl text-[#aaa]">MURZBAN</span>
                <span className="italic font-serif text-4xl text-[#999]">ceya*</span>
                <span className="font-script text-4xl font-light italic text-[#bbb]">Momentz</span>
                <span className="lowercase font-serif tracking-widest text-3xl text-[#999]">greenfeels</span>
                <span className="font-mono text-4xl font-light text-[#aaa]">STREET9</span>
                <span className="font-bold tracking-tight text-2xl text-[#999]">TWINLEAVES</span>
                <span className="font-black italic text-4xl text-[#aaa]">Pluto<span className="text-[#ccc]">pe</span></span>
             </div>
          ))}
        </div>
      </section>

      {/* Split Section: Prebuilt vs Customized */}
      <section className="py-32 px-6 lg:px-12 bg-transparent text-center relative z-10">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="inline-block px-4 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold mb-6">Features</div>
            <h2 className="text-4xl md:text-[56px] font-bold mb-20 max-w-4xl mx-auto leading-tight font-sora text-gray-900">Streamline Business with our Flexible Options</h2>
          </Reveal>
          
          <div className="grid md:grid-cols-2 gap-12 text-left">
            {/* Custom Path */}
            <div className="bg-white/80 backdrop-blur-md p-6 md:p-10 rounded-[16px] border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300">
              <Reveal delay={100}>
                <div className="aspect-[4/3] bg-amber-50 rounded-[12px] mb-8 overflow-hidden relative">
                   <img src="/src/assets/images/grocery_app_1783233220409.jpg" className="w-full h-full object-cover" alt="Custom Development" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-2xl font-bold mb-3 font-sora text-gray-900">Custom Development</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  Tailor-made applications designed from the ground up to match your exact business logic and brand identity.
                </p>
              </Reveal>
            </div>
            
            {/* Prebuilt Path */}
            <div className="bg-white/80 backdrop-blur-md p-6 md:p-10 rounded-[16px] border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300">
              <Reveal delay={200}>
                <div className="aspect-[4/3] bg-emerald-50 rounded-[12px] mb-8 overflow-hidden relative">
                   <img src="/src/assets/images/food_delivery_app_1783233232669.jpg" className="w-full h-full object-cover" alt="SaaS Prebuilt" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-2xl font-bold mb-3 font-sora text-gray-900">SaaS Prebuilt Options</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  Launch instantly with our production-ready SaaS templates and applications. Perfect for startups.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 lg:px-12 bg-transparent text-center">
        <Reveal>
          <div className="inline-block px-4 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold mb-6">Client Testimonials</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-gray-900">Happy Clients Testimonials</h2>
        </Reveal>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { img: "/src/assets/images/test_video_1_1783236502633.jpg", name: "Muktesh Narula", co: "DOVESOFT" },
            { img: "/src/assets/images/test_video_2_1783236513457.jpg", name: "Shriya Sadneni", co: "MURZBAN" },
            { img: "/src/assets/images/test_video_3_1783236530242.jpg", name: "Yash Goswami", co: "BITEBEE FOUNDER" }
          ].map((test, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="relative aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer border border-gray-100 shadow-sm max-w-sm mx-auto">
                <img src={test.img} alt={test.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80"></div>
                
                {/* Play Icon */}
                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white">
                  <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
                
                {/* Mute Icon */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" clipRule="evenodd" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
                </div>
                
                <div className="absolute bottom-6 left-6 text-left">
                  <h4 className="font-bold text-white text-lg">{test.name}</h4>
                  <p className="text-[10px] text-gray-300 font-semibold tracking-wider uppercase mt-1">{test.co}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 lg:px-12 bg-transparent mt-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-gray-900">Frequently Asked Questions</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-[16px] border border-gray-200 shadow-sm">
              <Accordion items={faqs} />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
