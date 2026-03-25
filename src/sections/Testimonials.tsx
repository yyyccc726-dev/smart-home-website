import { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    id: 1,
    name: '张明',
    title: '智能家居集成商',
    avatar: '/images/avatar-1.jpg',
    content: '与这家工厂合作已经3年了，产品质量非常稳定，交货及时。他们的OEM服务非常专业，帮助我们快速推出了自有品牌产品。客户反馈非常好，复购率很高。',
    rating: 5,
  },
  {
    id: 2,
    name: '李华',
    title: '装修公司采购经理',
    avatar: '/images/avatar-2.jpg',
    content: '作为一家大型装修公司，我们对供应商的要求很高。这家工厂不仅产品质量过硬，而且价格有竞争力。最重要的是他们的技术支持团队非常给力，遇到任何问题都能快速响应解决。',
    rating: 5,
  },
  {
    id: 3,
    name: '王芳',
    title: '房地产开发商',
    avatar: '/images/avatar-3.jpg',
    content: '我们在多个精装楼盘中使用了他们的智能开关产品。产品外观时尚，功能稳定，业主满意度很高。批量采购的价格优势也很明显，是值得信赖的长期合作伙伴。',
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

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

  const goToSlide = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const nextSlide = () => {
    goToSlide((activeIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    goToSlide((activeIndex - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-play
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay opacity-50" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Section header */}
        <div 
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
            客户评价
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            客户心声
          </h2>
          <p className="text-lg text-gray-400">
            听听我们的合作伙伴和客户怎么说，
            他们的满意是我们前进的动力。
          </p>
        </div>

        {/* Testimonials carousel */}
        <div 
          className={`max-w-4xl mx-auto transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="relative">
            {/* Main testimonial card */}
            <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/10">
              {/* Quote icon */}
              <div className="absolute -top-6 left-8 w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <div className="relative min-h-[200px]">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className={`transition-all duration-500 ${
                      index === activeIndex
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 absolute inset-0 translate-x-10'
                    }`}
                  >
                    {/* Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-lg lg:text-xl text-white/90 leading-relaxed mb-8">
                      "{testimonial.content}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-accent/30"
                      />
                      <div>
                        <div className="font-display font-semibold text-white">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-gray-400">
                          {testimonial.title}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'w-8 bg-accent'
                        : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevSlide}
                  className="border-white/20 text-white hover:bg-white/10 hover:border-white/40"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextSlide}
                  className="border-white/20 text-white hover:bg-white/10 hover:border-white/40"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div 
          className={`mt-16 pt-16 border-t border-white/10 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="text-center mb-8">
            <span className="text-sm text-gray-400">值得信赖的合作伙伴</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {['ISO 9001', 'CE认证', 'RoHS', 'FCC', 'CCC'].map((cert, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-white/5 rounded-lg border border-white/10 text-gray-400 font-medium hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
