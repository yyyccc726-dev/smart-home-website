import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'European Adaptation Series',
    subtitle: 'Smart Light switch / Socket / Thermostat / Curtain switch',
    image: '/images/hero-product.jpg',
    cta: 'Learn more',
  },
  {
    id: 2,
    title: 'Smart Home Solutions',
    subtitle: 'Complete smart home ecosystem for modern living',
    image: '/images/about-home.jpg',
    cta: 'Explore',
  },
  {
    id: 3,
    title: 'Matter Compatible',
    subtitle: 'Future-proof your smart home with Matter protocol',
    image: '/images/blog-1.jpg',
    cta: 'Discover',
  },
];

const platforms = [
  { name: 'Smart Life', icon: '🔵' },
  { name: 'Tuya', icon: '🟠' },
  { name: 'Google Home', icon: '🔴' },
  { name: 'Amazon Alexa', icon: '🟡' },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, goToSlide]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section id="hero" className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-20">
      {/* Main carousel */}
      <div className="relative h-[calc(100vh-180px)] min-h-[500px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              index === currentSlide
                ? 'opacity-100 translate-x-0'
                : index < currentSlide
                ? 'opacity-0 -translate-x-full'
                : 'opacity-0 translate-x-full'
            }`}
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-full">
              <div className="grid lg:grid-cols-2 gap-8 items-center h-full py-12">
                {/* Left content */}
                <div className="space-y-6 z-10">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark leading-tight">
                    {slide.title.split(' ').map((word, i) => (
                      <span key={i} className={i === 0 ? 'block' : ''}>
                        {word}
                      </span>
                    ))}
                  </h1>
                  <p className="text-lg sm:text-xl text-gray-500 max-w-md">
                    {slide.subtitle}
                  </p>
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 rounded-full text-gray-700 font-medium hover:border-orange-500 hover:text-orange-500 transition-all duration-300 group">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    {slide.cta}
                  </button>
                </div>

                {/* Right image */}
                <div className="relative flex justify-center lg:justify-end">
                  <div className="relative">
                    {/* Decorative circle */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] border-2 border-gray-200 rounded-full opacity-50" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] lg:w-[450px] lg:h-[450px] border border-gray-100 rounded-full opacity-30" />
                    
                    {/* Product image */}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="relative z-10 w-full max-w-lg lg:max-w-xl h-auto object-contain rounded-2xl shadow-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-orange-500 hover:bg-white transition-all duration-300 z-20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-orange-500 hover:bg-white transition-all duration-300 z-20"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-orange-500'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Platform badges */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-4">
          <div className="flex flex-wrap justify-center gap-4 lg:gap-8">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-100"
              >
                <span className="text-lg">{platform.icon}</span>
                <span className="text-sm font-medium text-gray-600">
                  works with {platform.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
