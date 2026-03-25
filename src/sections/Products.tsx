import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Smart Thermostat',
    description: 'Intelligent temperature control for energy efficiency',
    image: '/images/product-3.png',
    cta: 'Learn More',
  },
  {
    id: 2,
    name: 'Smart Switch',
    description: 'Touch control with WiFi/Zigbee connectivity',
    image: '/images/product-1.png',
    cta: 'Learn More',
  },
  {
    id: 3,
    name: 'Smart Sensor',
    description: 'Motion, temperature & humidity monitoring',
    image: '/images/product-2.png',
    cta: 'Learn More',
  },
  {
    id: 4,
    name: 'DIY Module',
    description: 'Flexible smart home automation modules',
    image: '/images/product-4.png',
    cta: 'Learn More',
  },
];

export default function Products() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-24 bg-white overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div 
          className={`mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-dark">
            <span className="block">Newly</span>
            <span className="block">Released Products</span>
          </h2>
        </div>

        {/* Brand tagline */}
        <div 
          className={`grid lg:grid-cols-2 gap-8 mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div>
            <p className="text-2xl sm:text-3xl font-medium text-dark">
              Smart home
            </p>
            <p className="text-2xl sm:text-3xl font-medium">
              with <span className="text-orange-500">SMARTHOME</span>
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-lg leading-relaxed">
              Smart home products enter your home, effortlessly unlocking a brand-new, 
              cozy and convenient living experience. Our comprehensive range covers 
              everything from lighting to climate control.
            </p>
          </div>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group relative bg-gray-900 rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100 + 300}ms` }}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain bg-gradient-to-br from-gray-800 to-gray-900 p-8 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-[400px] sm:h-[450px] flex flex-col justify-end p-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {product.name}
                </h3>
                <button className="inline-flex items-center gap-2 self-start px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-full text-white font-medium transition-all duration-300 group/btn">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  {product.cta}
                  <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-0 transition-all duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
