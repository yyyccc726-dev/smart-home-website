import { useEffect, useRef, useState } from 'react';
import { Mic } from 'lucide-react';

export default function VoiceControl() {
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
      id="voice-control"
      ref={sectionRef}
      className="relative py-24 bg-white overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <div 
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Sound wave icon */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-orange-500 rounded-full animate-pulse"
                  style={{
                    height: `${20 + i * 8}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark leading-tight">
              Voice commands act as an integral part of the home system's convenience factor.
            </h2>

            <p className="text-gray-500 text-lg">
              simplified voice control
            </p>

            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
                Amazon Alexa
              </span>
              <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
                Google Assistant
              </span>
              <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
                Siri
              </span>
            </div>
          </div>

          {/* Right image */}
          <div 
            className={`relative transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-100 to-blue-100 rounded-full blur-3xl opacity-50" />
              
              {/* Speaker image */}
              <div className="relative bg-gradient-to-b from-gray-100 to-white rounded-3xl p-8 shadow-xl">
                <img
                  src="/images/blog-1.jpg"
                  alt="Smart Speaker"
                  className="w-full h-auto rounded-2xl"
                />
                
                {/* Floating mic indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg">
                  <Mic className="w-5 h-5 text-orange-500" />
                  <span className="text-sm font-medium text-gray-700">Listening...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
