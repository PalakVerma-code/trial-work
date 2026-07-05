import React from 'react';

export default function Marquee() {
  const phrase = "Develop it Once • Develop it from Best • ";
  
  // Repeat the phrase enough times to ensure it covers at least twice the screen width.
  // We'll use 10 repeats for a robust buffer on ultra-wide screens.
  const repeatedText = Array(10).fill(phrase).join('');

  return (
    <div className="w-full bg-black text-white overflow-hidden py-4 select-none flex">
      {/* 
        The seamless loop is achieved by creating a flex container that is wider than the screen,
        holding two identical text blocks. We animate this container moving left by 50% of its width.
        Once it hits 50%, the second block is exactly where the first block started, making the loop invisible.
      */}
      <div className="flex whitespace-nowrap animate-marquee w-max">
        <div className="font-sora font-bold text-2xl md:text-3xl uppercase tracking-widest pr-4">
          {repeatedText}
        </div>
        <div className="font-sora font-bold text-2xl md:text-3xl uppercase tracking-widest pr-4">
          {repeatedText}
        </div>
      </div>
    </div>
  );
}
