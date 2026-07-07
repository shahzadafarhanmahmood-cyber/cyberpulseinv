import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  UserCheck, 
  Building2, 
  GraduationCap, 
  ShoppingBag,
  Cloud,
  CheckCircle,
  Star,
  Zap
} from 'lucide-react';

export default function Products() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const products = [
    {
      icon: Users,
      title: "HRMS",
      subtitle: "Human Resource Management System",
      description: "Complete HR solution with employee management, payroll, attendance tracking, and performance analytics",
      status: "Available",
      statusColor: "bg-green-500",
      features: ["Employee Management", "Payroll Processing", "Attendance Tracking", "Performance Analytics"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: UserCheck,
      title: "CRM",
      subtitle: "Customer Relationship Management",
      description: "Advanced CRM system to manage customer relationships, sales pipeline, and business growth",
      status: "In Progress",
      statusColor: "bg-yellow-500",
      features: ["Lead Management", "Sales Pipeline", "Customer Analytics", "Communication Tools"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Building2,
      title: "ERP",
      subtitle: "Enterprise Resource Planning",
      description: "Comprehensive ERP solution for streamlined business operations and resource management",
      status: "In Progress",
      statusColor: "bg-yellow-500",
      features: ["Resource Planning", "Inventory Management", "Financial Control", "Reporting"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: GraduationCap,
      title: "LMS",
      subtitle: "Learning Management System",
      description: "Modern learning platform for training, course management, and educational content delivery",
      status: "In Progress",
      statusColor: "bg-yellow-500",
      features: ["Course Management", "Progress Tracking", "Assessments", "Certificates"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: ShoppingBag,
      title: "POS",
      subtitle: "Point of Sale System",
      description: "Smart POS system for retail operations, inventory management, and sales analytics",
      status: "In Progress",
      statusColor: "bg-yellow-500",
      features: ["Sales Processing", "Inventory Control", "Payment Integration", "Analytics"],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Badge className="mb-4 bg-blue-600 text-white hover:bg-blue-700">Cloud Products</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Cloud-Based Solutions
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Powerful, scalable cloud products designed to streamline your business operations 
            and drive efficiency across all departments.
          </p>
        </div>

        {/* Cloud Benefits Banner */}
        <div className="mb-16 p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="flex items-center text-white">
              <Cloud className="w-6 h-6 mr-3 text-blue-400" />
              <span className="font-semibold">100% Cloud-Based</span>
            </div>
            <div className="flex items-center text-white">
              <Zap className="w-6 h-6 mr-3 text-yellow-400" />
              <span className="font-semibold">Lightning Fast</span>
            </div>
            <div className="flex items-center text-white">
              <Star className="w-6 h-6 mr-3 text-purple-400" />
              <span className="font-semibold">Enterprise Grade</span>
            </div>
            <div className="flex items-center text-white">
              <CheckCircle className="w-6 h-6 mr-3 text-green-400" />
              <span className="font-semibold">24/7 Support</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const IconComponent = product.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/10 backdrop-blur-lg text-white animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-r ${product.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex items-center">
                      <div className={`w-2 h-2 ${product.statusColor} rounded-full mr-2`}></div>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${product.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
                      >
                        {product.status}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                    {product.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300 font-medium">
                    {product.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-300 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-white mb-3">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {product.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-300">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {product.status === 'Available' ? (
                    <a href="https://peoplepulseinv.com" target="_blank" rel="noopener noreferrer" className="block w-full mt-2">
                      <Button 
                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                      >
                        Get Started
                      </Button>
                    </a>
                  ) : (
                    <Button 
                      className="w-full mt-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800"
                      disabled
                    >
                      Coming Soon
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex flex-col items-center space-y-4 p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
            <h3 className="text-2xl font-bold text-white">Ready to Transform Your Business?</h3>
            <p className="text-gray-300 max-w-md">
              Join hundreds of companies already using our cloud solutions to streamline their operations.
            </p>
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3"
            >
              Schedule a Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}