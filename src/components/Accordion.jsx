import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div 
            key={index} 
            className="border border-forgeline-border rounded-[4px] bg-white overflow-hidden transition-all duration-300 hover:shadow-sm"
          >
            <button
              className="w-full text-left px-6 py-5 flex justify-between items-center bg-white cursor-pointer"
              onClick={() => toggleItem(index)}
            >
              <span className="font-sora font-semibold text-lg text-forgeline-text pr-8">{item.question}</span>
              <ChevronDown 
                className={`flex-shrink-0 text-forgeline-accent transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
                size={24} 
              />
            </button>
            <div 
              className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-6 pt-0 text-forgeline-text-sec">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
