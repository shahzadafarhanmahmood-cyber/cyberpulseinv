import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  Globe,
  MessageCircle,
  CheckCircle
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Send form data via mailto to cyberpulseinnovative@gmail.com
    const subject = encodeURIComponent(`New Inquiry from ${formData.name} - ${formData.service || 'General'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Company: ${formData.company || 'N/A'}\n` +
      `Service of Interest: ${formData.service || 'N/A'}\n\n` +
      `Message:\n${formData.message}`
    );
    
    window.location.href = `mailto:cyberpulseinnovative@gmail.com?subject=${subject}&body=${body}`;
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', service: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "cyberpulseinnovative@gmail.com",
      subtitle: "We'll respond within 24 hours"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+92 322 6778910",
      subtitle: "Mon-Fri 9AM-6PM"
    },
    {
      icon: MapPin,
      title: "Our Offices",
      details: "UK • USA • Pakistan",
      subtitle: "Global presence, local expertise"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      details: "Always Available",
      subtitle: "Emergency support included"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-200">Get In Touch</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Let's discuss how our professional IT solutions can drive your business forward. 
            Our experts are ready to bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                <MessageCircle className="w-6 h-6 mr-3 text-blue-600" />
                Send Us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        required
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <Input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className="border-gray-300 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service of Interest
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select a service</option>
                      <option value="ai">Artificial Intelligence</option>
                      <option value="mobile">Mobile Applications</option>
                      <option value="web">Web Applications</option>
                      <option value="desktop">Desktop Applications</option>
                      <option value="marketing">Digital Marketing</option>
                      <option value="hrms">HRMS Solution</option>
                      <option value="crm">CRM Solution</option>
                      <option value="erp">ERP Solution</option>
                      <option value="consultation">Business Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Details *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project requirements, timeline, and goals..."
                      rows={5}
                      required
                      className="border-gray-300 focus:border-blue-500"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 py-3 text-lg font-semibold"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid gap-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <Card 
                    key={index} 
                    className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-white/80 backdrop-blur-lg animate-in fade-in slide-in-from-right-4"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <CardContent className="p-6 flex items-center space-x-4">
                      <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {info.title}
                        </h3>
                        <p className="text-lg text-gray-800">{info.details}</p>
                        <p className="text-sm text-gray-600">{info.subtitle}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Global Presence */}
            <Card className="bg-gradient-to-r from-gray-900 to-blue-900 text-white border-0">
              <CardContent className="p-8 text-center">
                <Globe className="w-12 h-12 mx-auto mb-4 text-blue-300" />
                <h3 className="text-2xl font-bold mb-4">Global Presence</h3>
                <p className="text-gray-300 mb-6">
                  Serving clients worldwide with local expertise and global standards.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-lg">🇬🇧 UK</div>
                    <div className="text-gray-400">United Kingdom</div>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">🇺🇸 USA</div>
                    <div className="text-gray-400">United States</div>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">🇵🇰 PAK</div>
                    <div className="text-gray-400">Pakistan</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Response Promise */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white text-center">
              <CheckCircle className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Quick Response Guarantee</h3>
              <p className="text-green-100">
                We respond to all inquiries within 24 hours, with most responses within 4 hours during business days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}