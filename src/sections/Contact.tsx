import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  CheckCircle,
  Factory,
  Package,
  Settings
} from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: '工厂地址',
    content: '广东省深圳市宝安区智能制造产业园A栋',
  },
  {
    icon: Phone,
    title: '联系电话',
    content: '+86 755 1234 5678',
  },
  {
    icon: Mail,
    title: '电子邮箱',
    content: 'sales@smarthome-factory.com',
  },
  {
    icon: Clock,
    title: '工作时间',
    content: '周一至周六 9:00 - 18:00',
  },
];

const services = [
  { icon: Factory, title: 'OEM代工', description: '贴牌生产服务' },
  { icon: Settings, title: 'ODM定制', description: '原创设计开发' },
  { icon: Package, title: '批发采购', description: '批量订单优惠' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: '',
    quantity: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        interest: '',
        quantity: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-50 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Section header */}
        <div 
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
            联系我们
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-6">
            获取报价
          </h2>
          <p className="text-lg text-gray-400">
            填写以下表单，我们的专业团队将在24小时内与您联系，
            为您提供详细的产品报价和解决方案。
          </p>
        </div>

        {/* Services */}
        <div 
          className={`grid sm:grid-cols-3 gap-6 mb-16 transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl p-6 text-center hover:bg-white hover:shadow-medium transition-all duration-300 hover-lift"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display text-lg font-semibold text-dark mb-1">
                {service.title}
              </h3>
              <p className="text-sm text-gray-400">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left - Contact info */}
          <div 
            className={`lg:col-span-2 space-y-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div>
              <h3 className="font-display text-2xl font-semibold text-dark mb-6">
                联系方式
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">{info.title}</div>
                      <div className="text-dark font-medium">{info.content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative h-64 bg-gray-100 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-accent mx-auto mb-2" />
                  <p className="text-gray-400">深圳市宝安区</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent" />
            </div>
          </div>

          {/* Right - Form */}
          <div 
            className={`lg:col-span-3 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div className="bg-gray-50 rounded-3xl p-8 lg:p-10">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-dark mb-2">
                    提交成功！
                  </h3>
                  <p className="text-gray-400">
                    感谢您的咨询，我们将尽快与您联系。
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-dark">
                        姓名 <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="请输入您的姓名"
                        required
                        className="bg-white border-gray-200 focus:border-accent focus:ring-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-dark">
                        邮箱 <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="请输入您的邮箱"
                        required
                        className="bg-white border-gray-200 focus:border-accent focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-dark">
                        电话 <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="请输入您的电话"
                        required
                        className="bg-white border-gray-200 focus:border-accent focus:ring-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-dark">
                        公司名称
                      </Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="请输入您的公司名称"
                        className="bg-white border-gray-200 focus:border-accent focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="interest" className="text-dark">
                        感兴趣的产品 <span className="text-accent">*</span>
                      </Label>
                      <Select
                        value={formData.interest}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, interest: value }))}
                      >
                        <SelectTrigger className="bg-white border-gray-200 focus:border-accent focus:ring-accent">
                          <SelectValue placeholder="请选择产品类型" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="switch">智能触控开关</SelectItem>
                          <SelectItem value="panel">智能场景面板</SelectItem>
                          <SelectItem value="dimmer">智能调光开关</SelectItem>
                          <SelectItem value="curtain">智能窗帘开关</SelectItem>
                          <SelectItem value="all">全系列产品</SelectItem>
                          <SelectItem value="oem">OEM/ODM定制</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="quantity" className="text-dark">
                        预计采购数量
                      </Label>
                      <Select
                        value={formData.quantity}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, quantity: value }))}
                      >
                        <SelectTrigger className="bg-white border-gray-200 focus:border-accent focus:ring-accent">
                          <SelectValue placeholder="请选择数量" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sample">样品(1-10件)</SelectItem>
                          <SelectItem value="small">小批量(11-100件)</SelectItem>
                          <SelectItem value="medium">中批量(101-1000件)</SelectItem>
                          <SelectItem value="large">大批量(1000件以上)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-dark">
                      留言
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="请描述您的需求，如产品规格、定制要求、交货时间等..."
                      rows={4}
                      className="bg-white border-gray-200 focus:border-accent focus:ring-accent resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 text-white py-6 text-lg font-medium rounded-xl shadow-glow hover:shadow-lg transition-all duration-300 group"
                  >
                    提交咨询
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <p className="text-xs text-gray-400 text-center">
                    提交即表示您同意我们的隐私政策，我们承诺保护您的个人信息安全。
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
