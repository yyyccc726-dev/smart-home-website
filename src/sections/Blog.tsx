import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const articles = [
  {
    id: 1,
    title: '智能家居的未来发展趋势',
    excerpt: '探索2024年智能家居行业的最新技术趋势，从Matter协议到AI驱动的自动化，了解如何为您的客户打造面向未来的智能家居体验。',
    image: '/images/blog-1.jpg',
    date: '2024-03-15',
    readTime: '5分钟',
    category: '行业洞察',
  },
  {
    id: 2,
    title: '智能开关节能技巧指南',
    excerpt: '学习如何通过智能开关和场景联动，实现家庭用电的智能管理，帮助客户节省高达30%的电费开支。',
    image: '/images/blog-2.jpg',
    date: '2024-03-10',
    readTime: '4分钟',
    category: '实用技巧',
  },
  {
    id: 3,
    title: 'DIY安装智能开关完全指南',
    excerpt: '详细的智能开关安装教程，从工具准备到接线步骤，让您轻松完成传统开关到智能开关的升级。',
    image: '/images/blog-3.jpg',
    date: '2024-03-05',
    readTime: '8分钟',
    category: '安装教程',
  },
];

export default function Blog() {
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
      id="blog"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gray-50 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Section header */}
        <div 
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="max-w-2xl">
            <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
              博客资讯
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
              最新洞察
            </h2>
            <p className="text-lg text-gray-400">
              获取智能家居行业的最新动态、技术趋势和实用指南。
            </p>
          </div>
          <Button
            variant="outline"
            className="border-2 border-dark text-dark hover:bg-dark hover:text-white px-6 py-5 font-medium rounded-full transition-all duration-300 self-start lg:self-auto"
          >
            查看全部文章
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Articles grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <article
              key={article.id}
              className={`group cursor-pointer transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-large transition-all duration-500 hover-lift h-full flex flex-col">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-dark text-xs font-medium rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-semibold text-dark mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>

                  {/* Read more */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="inline-flex items-center text-accent text-sm font-medium group-hover:gap-2 transition-all">
                      阅读更多
                      <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
