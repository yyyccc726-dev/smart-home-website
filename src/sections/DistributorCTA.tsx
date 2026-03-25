import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function DistributorCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="partner"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background image */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('/images/blog-3.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div 
          className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Become Our Distributor
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed">
            Become a SMARTHOME distributor and enjoy the business opportunities 
            that our comprehensive smart home product solution delivers!
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 rounded-full text-white font-medium transition-all duration-300 group">
            <span className="w-2 h-2 bg-white rounded-full"></span>
            Learn more
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
