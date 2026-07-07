import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Globe, 
  Users, 
  Award, 
  Zap, 
  Target, 
  Heart,
  TrendingUp,
  Shield
} from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Users, label: "Professional Team Members", value: "50+", color: "text-blue-500" },
    { icon: Globe, label: "Countries Served", value: "25+", color: "text-green-500" },
    { icon: Award, label: "Successful Projects", value: "500+", color: "text-purple-500" },
    { icon: TrendingUp, label: "Client Satisfaction", value: "98%", color: "text-orange-500" }
  ];

  const values = [
    {
      icon: Target,
      title: "Precision & Excellence",
      description: "Every project is executed with meticulous attention to detail and unwavering commitment to quality."
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "We leverage cutting-edge technologies and innovative approaches to deliver future-ready solutions."
    },
    {
      icon: Heart,
      title: "Client-Centric Approach",
      description: "Your success is our priority. We build lasting partnerships through trust and exceptional service."
    },
    {
      icon: Shield,
      title: "Reliability & Security",
      description: "Enterprise-grade security and reliability ensure your business operations run smoothly 24/7."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Badge className="mb-4 bg-purple-100 text-purple-800 hover:bg-purple-200">About Us</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Global Excellence in IT Innovation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cyber Pulse Inv stands at the forefront of digital transformation, delivering world-class 
            IT solutions to businesses across the globe with unmatched professionalism and expertise.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={index} 
                className="text-center animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="mb-4 flex justify-center">
                  <div className="p-4 bg-gray-50 rounded-full">
                    <IconComponent className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Company Description */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Transforming Visions into Digital Reality
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Cyber Pulse Inv, we combine technical excellence with creative innovation to deliver 
                solutions that don't just meet expectations—they exceed them. Our professional teams 
                work tirelessly to ensure every project reflects our commitment to quality and our 
                clients' success.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From AI-powered applications to comprehensive cloud solutions, we're not just building 
                software—we're crafting the future of business technology, one innovative solution at a time.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-2xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-gray-600">Support Available</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-2xl font-bold text-green-600 mb-2">100%</div>
                <div className="text-gray-600">Cloud-Based</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-2xl font-bold text-purple-600 mb-2">ISO</div>
                <div className="text-gray-600">Certified Quality</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-2xl font-bold text-orange-600 mb-2">5★</div>
                <div className="text-gray-600">Client Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-gradient-to-br from-white to-gray-50 animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {value.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team Excellence Banner */}
        <div className="mt-16 text-center p-8 bg-gradient-to-r from-gray-900 to-blue-900 rounded-3xl">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Professional Teams, Global Impact
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6">
            Our diverse team of experts brings together decades of experience in cutting-edge 
            technologies, ensuring your projects are handled by the best in the industry.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="px-4 py-2 bg-white/10 rounded-full text-white">AI Specialists</span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-white">Full-Stack Developers</span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-white">Cloud Architects</span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-white">Digital Marketers</span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-white">Project Managers</span>
          </div>
        </div>
      </div>
    </section>
  );
}