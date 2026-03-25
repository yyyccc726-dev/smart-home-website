import { useEffect, useRef, useState } from 'react';

const platforms = [
  { name: 'Smart Life', color: 'bg-blue-500' },
  { name: 'SMARTHOME', color: 'bg-orange-500' },
  { name: 'Google Assistant', color: 'bg-blue-400' },
  { name: 'Yandex Alice', color: 'bg-purple-500' },
  { name: 'Amazon Alexa', color: 'bg-cyan-500' },
  { name: 'Google Home', color: 'bg-green-500' },
  { name: 'Tuya', color: 'bg-orange-500' },
  { name: 'Smart Life', color: 'bg-blue-500' },
  { name: 'SMARTHOME', color: 'bg-orange-500' },
];

export default function Compatibility() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 bg-white overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div 
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-dark">
            Wide Compatibility
          </h2>
        </div>

        {/* Scrolling badges */}
        <div 
          className={`relative transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Scrolling container */}
          <div className="flex overflow-hidden">
            <div className="flex gap-4 animate-marquee">
              {[...platforms, ...platforms].map((platform, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 px-5 py-3 bg-white border border-gray-200 rounded-xl shadow-sm flex-shrink-0 hover:border-orange-300 transition-colors duration-300"
                >
                  <div className={`w-8 h-8 ${platform.color} rounded-lg flex items-center justify-center`}>
                    <span className="text-white text-xs font-bold">
                      {platform.name.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                    works with {platform.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
