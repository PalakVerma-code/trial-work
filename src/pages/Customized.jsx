import React from 'react';
import Reveal from '../components/Reveal.jsx';
import Accordion from '../components/Accordion.jsx';
import { ArrowRight, Code, Globe } from 'lucide-react';

export default function Customized() {
  const projects = [
    {
      name: "Tradescribe: Trading Platform",
      category: "Application",
      image: "/src/assets/images/fintech_ui_1783232791307.jpg",
      points: [
        { title: "The Core Purpose", desc: "An AI-backed algorithmic trading platform providing real-time market sentiment analysis and execution." },
        { title: "Key Integration", desc: "Seamless multi-broker API support with heavy-duty CSV batch uploading for historical backtesting." },
        { title: "User Experience", desc: "Interactive, customizable data dashboards with dark-mode optimized charts that reduce eye strain for day traders." },
        { title: "Optimization / Results", desc: "WebSocket-driven live data feeds ensuring millisecond latency and lightning-fast trade execution." }
      ]
    },
    {
      name: "Aura: Luxury Fashion",
      category: "Website",
      image: "/src/assets/images/ecommerce_app_1783233256258.jpg",
      points: [
        { title: "The Core Purpose", desc: "A high-end digital storefront designed to mirror the exclusivity and bespoke service of a physical luxury boutique." },
        { title: "Key Integration", desc: "Global inventory synchronization with headless Shopify and seamless multi-currency checkout." },
        { title: "User Experience", desc: "Elegant, minimalist navigation with fluid micro-interactions and cinematic product showcases." },
        { title: "Optimization / Results", desc: "Next-gen image optimization and a mobile-first headless architecture achieving a 99/100 Lighthouse performance score." }
      ]
    },
    {
      name: "EcoThread: Sustainable Retail",
      category: "Website",
      image: "/src/assets/images/sustainable_retail_1783233619544.jpg",
      points: [
        { title: "The Core Purpose", desc: "A sustainable clothing retail platform emphasizing supply chain transparency and eco-friendly shopping." },
        { title: "Key Integration", desc: "Interactive supply chain mapping and real-time carbon footprint calculators embedded at checkout." },
        { title: "User Experience", desc: "Warm, earthy visual design with intuitive filtering by sustainability metrics and organic material types." },
        { title: "Optimization / Results", desc: "Edge-cached static generation for instantaneous page loads and an SEO-friendly semantic structure driving organic traffic." }
      ]
    }
  ];

  const faqs = [
    { question: "How long does it take to deliver a custom development project?", answer: "Custom development timelines vary based on complexity, features, and scale. Typically, a bespoke web application takes anywhere from 8 to 16 weeks from initial architecture planning to final launch. We provide a precise roadmap during the discovery phase." },
    { question: "Do you provide the complete source code after development?", answer: "Yes. Once the project is completed and the final milestone is settled, full intellectual property rights and the complete, unencrypted source code are transferred directly to you." },
    { question: "What’s the difference between a pre-built and a custom development project?", answer: "Pre-built solutions are ready-made, modular ecosystems perfect for launching quickly with standard industry features. Custom development is engineered from scratch, designed to accommodate unique business logic, highly specific integrations, and bespoke branding that off-the-shelf software cannot support." },
    { question: "Do you provide maintenance and support after delivery?", answer: "Absolutely. We offer comprehensive post-launch support and maintenance retainers. This ensures your custom software remains secure, updated with the latest technological standards, and scales seamlessly as your user base grows." },
    { question: "What technologies do you use for development?", answer: "We utilize a modern, scalable tech stack tailored to your specific needs. This typically includes React, Next.js, and Tailwind CSS for the frontend, alongside Node.js, Python, or Go for the backend, supported by robust databases like PostgreSQL and cloud infrastructure on AWS or Google Cloud." }
  ];

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="px-6 lg:px-12 py-24 max-w-7xl mx-auto border-b border-forgeline-border">
        <Reveal>
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-[72px] font-bold mb-8 leading-[0.9] font-sora tracking-tighter">
              Customized Development <br />
              <span className="text-forgeline-accent">From Scratch.</span>
            </h1>
            <p className="text-xl text-forgeline-text-sec leading-relaxed max-w-2xl">
              We build tailor-made software solutions designed specifically for your business needs, engineered flawlessly from the first line of code to the final launch.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Portfolio / Projects Showcase */}
      <section className="px-6 lg:px-12 py-24 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="mb-16">
              <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-forgeline-text-sec mb-4">Portfolio</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-sora tracking-tight">Our Top Projects</h3>
            </div>
          </Reveal>

          <div className="space-y-24">
            {projects.map((project, index) => (
              <Reveal key={index} delay={100}>
                <div className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
                  {/* Image Container */}
                  <div className="w-full lg:w-1/2 relative group">
                    <div className="absolute inset-0 bg-forgeline-accent/10 translate-x-4 translate-y-4 rounded-[4px] -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6"></div>
                    <div className="aspect-[4/3] rounded-[4px] border border-forgeline-border overflow-hidden relative shadow-sm">
                      <img src={project.image} alt={project.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                      
                      {/* Category Badge */}
                      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-[2px] flex items-center gap-2 border border-forgeline-border/50">
                        {project.category === "Website" ? <Globe size={14} className="text-forgeline-accent" /> : <Code size={14} className="text-forgeline-teal" />}
                        <span className="text-[10px] font-bold uppercase tracking-widest text-forgeline-text">[{project.category}]</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="w-full lg:w-1/2">
                    <h3 className="text-3xl font-bold font-sora mb-8 text-forgeline-text">{project.name}</h3>
                    
                    <div className="space-y-6 mb-10">
                      {project.points.map((point, i) => (
                        <div key={i} className="border-l-2 border-forgeline-border pl-6 hover:border-forgeline-accent transition-colors">
                          <h4 className="font-bold text-sm text-forgeline-text uppercase tracking-wider mb-2">{String(i + 1).padStart(2, '0')} // {point.title}</h4>
                          <p className="text-forgeline-text-sec text-sm leading-relaxed">{point.desc}</p>
                        </div>
                      ))}
                    </div>

                    <button className="bg-forgeline-text text-white px-8 py-4 rounded-[4px] text-sm font-semibold tracking-wide hover:bg-forgeline-accent transition-all flex items-center gap-2 group cursor-pointer shadow-sm">
                      View Website <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 lg:px-12 py-32 max-w-7xl mx-auto border-t border-forgeline-border">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-forgeline-text-sec mb-4">Information</h2>
              <h3 className="text-4xl font-bold font-sora tracking-tight mb-6">Frequently Asked Questions</h3>
              <p className="text-forgeline-text-sec text-sm leading-relaxed max-w-sm">
                Everything you need to know about our custom development process, timelines, and post-launch support.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <Accordion items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
