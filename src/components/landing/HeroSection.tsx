import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <div className="mb-8 mt-2">
      <p className="text-sm text-gray-500 font-light mb-2.5">Daily reflection</p>
      <h1 className="text-[40px] sm:text-5xl leading-tight text-gray-900">
        Hello, Max 🧑🏻‍🦰
        <br />
        How do you feel about your <span className="font-semibold">current emotions?</span>
      </h1>
    </div>
  );
};