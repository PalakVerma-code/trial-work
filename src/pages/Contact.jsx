import React, { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted: ", formData);
    alert("Message received! We will be in touch shortly.");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="px-6 lg:px-12 py-20 max-w-7xl mx-auto relative z-10 pb-32">
      <Reveal>
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Info & Form */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight font-sora text-gray-900">
              Start a <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Conversation.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed max-w-md font-medium">
              Whether you need a custom platform or want to deploy our prebuilt solutions, we're ready to help you build the future.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white/80 backdrop-blur-md p-8 rounded-[16px] border border-gray-200 shadow-sm">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2 text-gray-900">Full Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/50 border border-gray-300 rounded-[8px] px-4 py-3 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2 text-gray-900">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/50 border border-gray-300 rounded-[8px] px-4 py-3 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors"
                  placeholder="jane@company.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2 text-gray-900">Project Details</label>
                <textarea 
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-white/50 border border-gray-300 rounded-[8px] px-4 py-3 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors resize-none"
                  placeholder="Tell us about your goals..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full md:w-auto px-10 py-4 bg-gray-900 text-white font-medium rounded-full shadow-sm hover:-translate-y-[2px] hover:bg-black hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right Column: Contact Details & Map */}
          <div className="flex flex-col gap-12 pt-4 md:pt-32">
            <div className="space-y-8 bg-white/80 backdrop-blur-md p-8 rounded-[16px] border border-gray-200 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-[8px] text-blue-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-sora font-semibold text-lg text-gray-900">Email Us</h4>
                  <a href="mailto:hello@forgeline.dev" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">hello@forgeline.dev</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-[8px] text-blue-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-sora font-semibold text-lg text-gray-900">Call Us</h4>
                  <p className="text-gray-600 font-medium">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-[8px] text-blue-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-sora font-semibold text-lg text-gray-900">Headquarters</h4>
                  <p className="text-gray-600 font-medium leading-relaxed">100 Forge Avenue, Suite 400<br/>San Francisco, CA 94107</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="flex-grow min-h-[300px] bg-gray-100 rounded-[16px] border border-gray-200 overflow-hidden relative shadow-inner">
              <div className="absolute inset-0 flex items-center justify-center opacity-30">
                <div className="text-center">
                  <MapPin size={48} className="mx-auto mb-2 text-gray-400" />
                  <span className="font-sora font-semibold text-gray-500">Interactive Map Placeholder</span>
                </div>
              </div>
              {/* Grid pattern overlay */}
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(var(--tw-colors-gray-300) 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
            </div>
          </div>

        </div>
      </Reveal>
    </div>
  );
}
