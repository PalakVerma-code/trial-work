import React from 'react';
import Reveal from '../components/Reveal.jsx';
import Accordion from '../components/Accordion.jsx';
import { ExternalLink, CheckCircle2, Play } from 'lucide-react';

export default function Prebuilt() {
  const products = [
    {
      name: "Multivendor Grocery Ecosystem",
      image: "/src/assets/images/grocery_app_1783233220409.jpg",
      points: [
        { title: "The Launch", desc: "Get a native customer app, delivery boy app, store panel, and super admin dashboard out of the box." },
        { title: "The Automation", desc: "Automated dispatching, live order tracking, and AI-driven smart catalog management." },
        { title: "The Growth", desc: "Integrated payment gateways, surge pricing capabilities, and detailed revenue analytics." }
      ]
    },
    {
      name: "Food Delivery Platform",
      image: "/src/assets/images/food_delivery_app_1783233232669.jpg",
      points: [
        { title: "The Launch", desc: "Complete suite: User App, Restaurant App, Rider App, and Master Admin Web Portal." },
        { title: "The Automation", desc: "Real-time kitchen syncing, automated driver routing, and dynamic delivery fee calculation." },
        { title: "The Growth", desc: "Built-in loyalty programs, push notification marketing, and granular sales reporting." }
      ]
    },
    {
      name: "Ride Sharing Solution",
      image: "/src/assets/images/ride_sharing_app_1783233243879.jpg",
      points: [
        { title: "The Launch", desc: "Passenger App and Driver App with a centralized web-based dispatch and admin control center." },
        { title: "The Automation", desc: "Live GPS mapping, automated matching algorithms, and dynamic fare estimation." },
        { title: "The Security", desc: "SOS features, driver background check workflows, and secure in-app cashless payments." }
      ]
    },
    {
      name: "Modern E-commerce Suite",
      image: "/src/assets/images/ecommerce_app_1783233256258.jpg",
      points: [
        { title: "The Launch", desc: "Responsive web storefront, native mobile shopping app, and inventory management backend." },
        { title: "The Automation", desc: "Automated cart abandonment emails, real-time stock syncing, and smart recommendations." },
        { title: "The Growth", desc: "Multi-currency support, global tax handling, and deep social media commerce integration." }
      ]
    }
  ];

  const testimonials = [
    { name: "James Carter", title: "CEO, FreshCart", quote: "The multivendor grocery solution saved us 6 months of development. We launched in weeks and the system handles thousands of daily orders flawlessly." },
    { name: "Aisha Rahman", title: "Founder, SwiftBites", quote: "Incredible value. The food delivery ecosystem had every feature we needed to compete with the big players on day one." },
    { name: "Michael Chang", title: "Director, UrbanRide", quote: "The routing algorithms and real-time tracking in the ride-sharing platform are top-notch. Highly recommend Forgeline." }
  ];

  const faqs = [
    { question: "What is the delivery timeline for these prebuilt ecosystems?", answer: "Deployment is incredibly fast. Depending on your branding and server setup requirements, we can have your entire ecosystem live in 1 to 3 weeks." },
    { question: "Do I own the source code?", answer: "Yes, you receive full access to the source code for the prebuilt modules you purchase, allowing you to host it independently and modify it as you see fit." },
    { question: "Can these prebuilt solutions be customized further?", answer: "Absolutely. Our prebuilt ecosystems act as a robust foundation. Our team can build custom features, unique UI/UX, or third-party integrations on top of them." },
    { question: "What kind of post-delivery support do you offer?", answer: "We offer 3 months of complimentary bug-fixing and technical support post-launch, with optional long-term maintenance contracts available." }
  ];

  return (
    <div className="pb-20 w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full flex flex-col min-h-[70vh] sm:min-h-[75vh] md:min-h-screen justify-center overflow-hidden bg-transparent">
        
        {/* Floating Objects */}
        <img src="/src/assets/images/geometric_cube_1783239140889.jpg" alt="Floating Cube" className="absolute top-1/4 left-4 md:left-12 lg:left-32 w-24 md:w-48 lg:w-64 mix-blend-multiply animate-[float_6s_ease-in-out_infinite]" referrerPolicy="no-referrer" />
        <img src="/src/assets/images/geometric_sphere_1783239155718.jpg" alt="Floating Sphere" className="absolute top-1/3 right-4 md:right-12 lg:right-32 w-24 md:w-48 lg:w-64 mix-blend-multiply animate-[float_8s_ease-in-out_infinite_reverse]" referrerPolicy="no-referrer" />

        <Reveal>
          <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-[1.1] font-sora text-black">
              Skip the long wait and <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">high costs.</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto font-medium">
              We help businesses go digital faster without sacrificing quality. Launch your platform in weeks with our production-ready software ecosystems.
            </p>
            <div className="flex gap-4 justify-center">
               <button className="bg-black text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                 Explore Products
               </button>
               <button className="bg-white border border-gray-200 text-black px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:border-gray-400 transition-all shadow-sm">
                 Talk to Sales
               </button>
            </div>
          </div>
        </Reveal>

        {/* Marquee */}
        <div className="absolute bottom-0 w-full overflow-hidden bg-black py-4">
           <div className="flex whitespace-nowrap animate-marquee w-max text-white/50 text-2xl md:text-3xl font-black uppercase tracking-widest items-center">
              {[...Array(6)].map((_, i) => (
                 <div key={i} className="flex items-center gap-12 px-6">
                    <span>Developer</span>
                    <span className="text-white">×</span>
                    <span>Prebuilt</span>
                    <span className="text-white">×</span>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* Product Catalog */}
      <section className="px-6 lg:px-12 py-20 bg-transparent border-t border-gray-200 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10">
            {products.map((product, index) => (
              <Reveal key={index} delay={100 * index}>
                <div className="bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 border border-gray-100 group">
                  <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="bg-white text-black p-4 rounded-full hover:scale-110 transition-transform shadow-lg">
                          <Play size={24} className="ml-1" />
                       </button>
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-10">
                    <div className="inline-block px-3 py-1 bg-white border border-gray-200 text-gray-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">SaaS Prebuilt</div>
                    <h3 className="text-2xl font-bold font-sora mb-6 text-black">{product.name}</h3>
                    
                    <div className="space-y-4 mb-8">
                      {product.points.map((point, i) => (
                        <div key={i} className="flex gap-3">
                          <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-semibold text-gray-900 text-sm">{point.title}</h4>
                            <p className="text-sm text-gray-500 mt-1 leading-relaxed">{point.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button className="w-full py-4 bg-gray-900 text-white font-medium rounded-xl hover:bg-black transition-colors flex items-center justify-center gap-2 group cursor-pointer shadow-md">
                      View Live Demo <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-6 lg:px-12 py-32 max-w-7xl mx-auto relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-sora text-gray-900">Happy Clients Testimonials</h2>
          </div>
        </Reveal>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <Reveal key={index} delay={index * 100}>
              <div className="p-8 border border-gray-200 rounded-[16px] bg-white/80 backdrop-blur-md shadow-sm h-full flex flex-col">
                <div className="aspect-video bg-gray-100 rounded-[12px] border border-gray-200 mb-6 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                   <Play size={32} className="text-gray-900 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all z-10" />
                   <div className="absolute inset-0 bg-gradient-to-tr from-gray-200/40 to-transparent"></div>
                </div>
                <p className="text-gray-600 mb-6 flex-grow italic text-sm leading-relaxed">
                  "{test.quote}"
                </p>
                <div>
                  <h4 className="font-bold text-gray-900 font-sora">{test.name}</h4>
                  <p className="text-[10px] text-blue-600 font-semibold uppercase tracking-wider">{test.title}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 lg:px-12 py-24 bg-transparent border-t border-gray-200 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center font-sora text-gray-900">Got Questions?</h2>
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
