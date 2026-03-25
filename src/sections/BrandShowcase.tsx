import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

export default function BrandShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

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
      className="relative py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
    >
      {/* Video placeholder */}
      <div 
        className={`container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="relative aspect-video max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-gray-900 group cursor-pointer"
          onClick={() => setIsPlaying(true)}
        >
          {!isPlaying ? (
            <>
              <img
                src="/images/blog-1.jpg"
                alt="Smart Home Video"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-300"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-900">
              <p className="text-white text-lg">Video Player Placeholder</p>
            </div>
          )}
        </div>
      </div>

      {/* Brand logo */}
      <div 
        className={`text-center transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="inline-flex items-center gap-1">
          <span className="text-4xl sm:text-5xl font-bold tracking-tight text-dark">
            SMART
          </span>
          <span className="text-4xl sm:text-5xl font-light tracking-tight text-dark">
            HOME
          </span>
          <span className="w-4 h-4 bg-orange-500 rounded-full ml-1"></span>
        </div>
        <p className="mt-4 text-gray-500 text-lg">
          Focus On Smart Home
        </p>
      </div>
    </section>
  );
}
