import { useEffect, useRef, useState } from 'react';
import { Award, Users, Globe, Zap } from 'lucide-react';

const stats = [
  { icon: Award, value: 10, suffix: '+', label: '年行业经验', description: '深耕智能家居领域' },
  { icon: Users, value: 50, suffix: '+', label: '款产品', description: '覆盖全场景需求' },
  { icon: Globe, value: 100, suffix: '万+', label: '年产能力', description: '满足大规模订单' },
  { icon: Zap, value: 1, suffix: 'M+', label: '满意客户', description: '遍布全球各地' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-50 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div 
            className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative overflow-hidden rounded-3xl shadow-large">
                <img
                  src="/images/about-home.jpg"
                  alt="智能家居场景"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-large p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-accent" />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold text-dark">ISO 9001</div>
                    <div className="text-sm text-gray-400">国际质量认证</div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-accent/20 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 left-1/4 w-16 h-16 bg-accent/10 rounded-full blur-xl" />
            </div>
          </div>

          {/* Right - Content */}
          <div className={`space-y-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="space-y-4">
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider">
                关于我们
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-dark leading-tight">
                重新定义
                <br />
                家居自动化
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
                我们将尖端技术与优雅设计相结合，创造无缝融入您生活的智能开关和面板。
                作为专业的智能家居产品制造商，我们致力于为全球客户提供OEM/ODM服务。
              </p>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              {[
                '自动化生产线，年产能超100万套',
                '严格的质量控制体系，ISO 9001认证',
                '专业研发团队，支持定制化开发',
                '全球供应链，快速交付保障',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-dark">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div 
          className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-medium transition-all duration-300 hover-lift"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <stat.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
              </div>
              <div className="text-3xl lg:text-4xl font-display font-bold text-dark mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm font-medium text-dark mb-1">{stat.label}</div>
              <div className="text-xs text-gray-400">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
