import React from 'react';
import Reveal from '../components/Reveal.jsx';

export default function About() {
  const team = [
    { name: "Marcus Reed", role: "Technical Director" },
    { name: "Elena Rostova", role: "Lead Designer" },
    { name: "Julian Vance", role: "Senior Engineer" },
    { name: "Chloe Chen", role: "Product Manager" },
    { name: "David Kim", role: "Frontend Developer" },
    { name: "Sarah Al-Fayed", role: "Backend Architect" },
    { name: "Thomas Wright", role: "UX Researcher" },
    { name: "Maya Patel", role: "QA Lead" }
  ];

  return (
    <div className="pb-20">
      {/* Mission Section */}
      <section className="px-6 lg:px-12 py-20 max-w-7xl mx-auto">
        <Reveal>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight font-sora text-gray-900">
                Built on <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Craftsmanship.</span>
              </h1>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-medium">
                <p>
                  Founded in 2021, Forgeline Agency emerged from a simple observation: the digital world is cluttered with templated mediocrity. We set out to build a firm that prioritizes architectural integrity and bespoke design over quick fixes.
                </p>
                <p>
                  We are a collective of engineers, designers, and strategists who treat code as craft. Whether we are deploying one of our battle-tested prebuilt modules or architecting a complex custom platform from scratch, our standard remains uncompromisingly high. We forge digital tools that empower businesses to scale securely and beautifully.
                </p>
              </div>
            </div>
            
            <div className="relative hidden md:block">
              <div className="aspect-[3/4] bg-gray-100 rounded-[16px] border border-gray-200 overflow-hidden relative shadow-sm">
                 <img src="/src/assets/images/agency_office_1783232818849.jpg" alt="Forgeline Agency Office" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-md p-8 border border-gray-200 rounded-[16px] shadow-xl max-w-xs z-10">
                <p className="font-sora font-bold text-2xl text-gray-900">"We build systems, not just websites."</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Team Grid */}
      <section className="py-24 px-6 lg:px-12 bg-transparent border-t border-gray-200 mt-12 md:mt-24 relative z-10">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-16 font-sora text-gray-900">The Forgeline Team</h2>
          </Reveal>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
            {team.map((member, index) => (
              <Reveal key={index} delay={index * 50}>
                <div className="group cursor-pointer">
                  <div className="aspect-square bg-gray-100 rounded-[12px] border border-gray-200 mb-6 overflow-hidden relative shadow-sm">
                     <img src="/src/assets/images/team_member_avatar_1783233208540.jpg" alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                  </div>
                  <h4 className="text-xl font-bold font-sora mb-1 text-gray-900 group-hover:text-blue-600 transition-colors">{member.name}</h4>
                  <p className="text-gray-500 font-medium text-sm">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
