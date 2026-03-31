
import React from 'react';
import { VALUES } from '../utils/constants';

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {VALUES.map((value, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="mb-6 p-4 rounded-full bg-gray-50 text-premium-dark group-hover:bg-premium-dark group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-2">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider text-premium-dark">
                {value.title}
              </h3>
              <p className="text-gray-500 leading-relaxed font-light">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
