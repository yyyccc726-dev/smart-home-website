import { useEffect, useRef, useState } from 'react';
import { Wrench, Mic, Clock, Leaf, ChevronRight } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Wrench,
    title: '轻松安装',
    description: '即插即用设计，无需专业电工知识。标准86型底盒，直接替换传统开关，5分钟完成安装。',
    details: ['标准86底盒兼容', '单火线/零火线可选', '详细安装指南', '视频教程支持'],
  },
  {
    id: 2,
    icon: Mic,
    title: '语音控制',
    description: '完美兼容主流智能音箱，支持Amazon Alexa、Google Assistant、小爱同学等语音助手。',
    details: ['Alexa兼容', 'Google Home', '小爱同学', 'Siri快捷指令'],
  },
  {
    id: 3,
    icon: Clock,
    title: '定时控制',
    description: '智能调度系统，支持定时开关、延时关闭、循环定时等多种模式，让生活更规律。',
    details: ['定时开关', '延时关闭', '循环定时', '日出日落模式'],
  },
  {
    id: 4,
    icon: Leaf,
    title: '节能环保',
    description: '智能用电管理，实时监测功耗，自动优化能源使用，帮助您节省电费开支。',
    details: ['功耗监测', '用电统计', '节能建议', '智能场景联动'],
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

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
      id="features"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-gray-50 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Section header */}
        <div 
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
            核心优势
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-6">
            为什么选择我们
          </h2>
          <p className="text-lg text-gray-400">
            我们不仅提供产品，更提供完整的智能家居解决方案，
            让您的生活更加便捷、舒适、安全。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Feature list */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`group cursor-pointer transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
                onClick={() => setActiveFeature(index)}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div 
                  className={`relative p-6 rounded-2xl transition-all duration-300 ${
                    activeFeature === index
                      ? 'bg-white shadow-large'
                      : 'bg-transparent hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div 
                      className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        activeFeature === index
                          ? 'bg-accent text-white'
                          : 'bg-gray-100 text-gray-400 group-hover:bg-accent/10 group-hover:text-accent'
                      }`}
                    >
                      <feature.icon className="w-6 h-6" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 
                          className={`font-display text-xl font-semibold transition-colors ${
                            activeFeature === index ? 'text-dark' : 'text-dark/70'
                          }`}
                        >
                          {feature.title}
                        </h3>
                        <ChevronRight 
                          className={`w-5 h-5 transition-all duration-300 ${
                            activeFeature === index 
                              ? 'text-accent rotate-90' 
                              : 'text-gray-300 group-hover:text-accent'
                          }`}
                        />
                      </div>
                      
                      <p 
                        className={`text-sm text-gray-400 leading-relaxed transition-all duration-300 ${
                          activeFeature === index || hoveredFeature === index
                            ? 'max-h-20 opacity-100'
                            : 'max-h-0 opacity-0 overflow-hidden lg:max-h-20 lg:opacity-100'
                        }`}
                      >
                        {feature.description}
                      </p>

                      {/* Details tags */}
                      <div 
                        className={`flex flex-wrap gap-2 mt-4 transition-all duration-300 ${
                          activeFeature === index
                            ? 'max-h-20 opacity-100'
                            : 'max-h-0 opacity-0 overflow-hidden'
                        }`}
                      >
                        {feature.details.map((detail, detailIndex) => (
                          <span
                            key={detailIndex}
                            className="px-3 py-1 text-xs bg-gray-100 text-gray-500 rounded-full"
                          >
                            {detail}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Feature image */}
          <div 
            className={`relative lg:sticky lg:top-32 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div className="relative">
              {/* Main image container */}
              <div className="relative overflow-hidden rounded-3xl shadow-large">
                <img
                  src="/images/feature-touch.jpg"
                  alt="智能开关功能展示"
                  className="w-full h-auto object-cover transition-transform duration-700"
                  style={{
                    transform: `scale(${1 + activeFeature * 0.02})`,
                  }}
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
                
                {/* Feature indicator */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                        {(() => {
                          const Icon = features[activeFeature].icon;
                          return <Icon className="w-5 h-5 text-white" />;
                        })()}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-dark">
                          {features[activeFeature].title}
                        </div>
                        <div className="text-xs text-gray-400">
                          {features[activeFeature].description.slice(0, 30)}...
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-accent/20 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/5 rounded-full blur-2xl -z-10" />

              {/* Feature dots */}
              <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 flex flex-col gap-2">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      activeFeature === index
                        ? 'bg-accent scale-125'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
