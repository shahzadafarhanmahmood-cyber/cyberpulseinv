import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Smartphone, 
  Globe, 
  Monitor, 
  TrendingUp, 
  ShoppingCart, 
  Target, 
  Users, 
  Briefcase,
  Lightbulb,
  Code,
  Store
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Brain,
      title: "Artificial Intelligence",
      description: "Cutting-edge AI solutions to automate and optimize your business processes",
      color: "from-blue-500 to-cyan-500",
      badge: "Advanced"
    },
    {
      icon: Smartphone,
      title: "Mobile Applications",
      description: "Native and cross-platform mobile apps that engage users and drive growth",
      color: "from-purple-500 to-pink-500",
      badge: "Popular"
    },
    {
      icon: Globe,
      title: "Web Applications",
      description: "Responsive, scalable web applications built with modern technologies",
      color: "from-green-500 to-emerald-500",
      badge: "Essential"
    },
    {
      icon: Monitor,
      title: "Windows Desktop Applications",
      description: "Powerful desktop solutions for Windows environments and enterprise needs",
      color: "from-orange-500 to-red-500",
      badge: "Enterprise"
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Data-driven marketing strategies to boost your online presence and ROI",
      color: "from-indigo-500 to-purple-500",
      badge: "Growth"
    },
    {
      icon: Store,
      title: "Amazon Ads Specialist",
      description: "Expert Amazon advertising management to maximize your marketplace success",
      color: "from-yellow-500 to-orange-500",
      badge: "Specialist"
    },
    {
      icon: Target,
      title: "Amazon DSP Management",
      description: "Advanced programmatic advertising through Amazon's Demand Side Platform",
      color: "from-teal-500 to-cyan-500",
      badge: "Advanced"
    },
    {
      icon: ShoppingCart,
      title: "Meta Ads Management",
      description: "Strategic Facebook and Instagram advertising campaigns for maximum reach",
      color: "from-blue-600 to-indigo-600",
      badge: "Social"
    },
    {
      icon: Briefcase,
      title: "Project Management",
      description: "Professional project management services ensuring timely and successful delivery",
      color: "from-gray-600 to-gray-800",
      badge: "Professional"
    },
    {
      icon: Lightbulb,
      title: "Advisory for Startups & Tech",
      description: "Strategic guidance and mentorship for startups and technology companies",
      color: "from-emerald-500 to-teal-500",
      badge: "Strategic"
    },
    {
      icon: ShoppingCart,
      title: "Shopify Development",
      description: "Custom Shopify stores and e-commerce solutions for online success",
      color: "from-purple-600 to-pink-600",
      badge: "E-commerce"
    },
    {
      icon: Code,
      title: "WordPress Development",
      description: "Professional WordPress websites and custom plugin development",
      color: "from-blue-500 to-purple-500",
      badge: "CMS"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">Our Services</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive IT Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From AI innovation to digital marketing excellence, we deliver professional services 
            that transform businesses and drive global success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-lg animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${service.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {service.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>


      </div>
    </section>
  );
}