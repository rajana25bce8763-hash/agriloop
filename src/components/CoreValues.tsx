import React from 'react';

export const CoreValues: React.FC = () => {
  const values = [
    {
      title: 'Soil Health',
      subtitle: 'Reviving biodiversity',
      description: 'Restores beneficial mycorrhizae and beneficial bacterial colonies to exhausted soils.',
      icon: (
        <svg
          className="w-8 h-8 text-[#1E4D2B]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Sprout & Living Earth */}
          <path d="M12 10v10" />
          <path d="M12 10a4 4 0 0 1 4-4c2 0 3 1.5 3 3.5 0 3-3 4.5-7 4.5" />
          <path d="M12 14c-4 0-7-1.5-7-4.5C5 7.5 6 6 8 6a4 4 0 0 1 4 4" />
          <path d="M4 22h16" />
        </svg>
      ),
    },
    {
      title: 'Circular Economy',
      subtitle: 'Zero waste processing',
      description: 'Diverts metropolitan organic matter into high-grade agricultural amendments.',
      icon: (
        <svg
          className="w-8 h-8 text-[#1E4D2B]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Circular loop arrows */}
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      ),
    },
    {
      title: 'Pure Yields',
      subtitle: 'Natural growth',
      description: 'Eliminates chemical salts to cultivate dense, nutrient-rich produce and robust roots.',
      icon: (
        <svg
          className="w-8 h-8 text-[#1E4D2B]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Plant harvest / leaf shield */}
          <path d="M12 2a10 10 0 0 0-7 17l7 3 7-3a10 10 0 0 0-7-17z" />
          <path d="M12 7v10" />
          <path d="M9 11l3-3 3 3" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white/70 backdrop-blur-md border-y border-[#222222]/8">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {values.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center bg-white/90 backdrop-blur-sm p-8 rounded-[8px] border border-[#222222]/8 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
            >
              {/* Simple SVG icon with subtle hover lift */}
              <div className="w-16 h-16 rounded-[8px] bg-neutral-50 border border-[#222222]/8 flex items-center justify-center mb-6">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-[#222222] tracking-tight">
                {item.title}
              </h3>

              <p className="mt-1.5 text-sm font-semibold text-[#1E4D2B]">
                {item.subtitle}
              </p>

              <p className="mt-3 text-sm text-[#222222]/70 leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
