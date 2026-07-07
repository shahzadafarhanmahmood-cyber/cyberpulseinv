import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Products from '@/components/Products';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <About />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Cyber Pulse Inv
              </h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Transforming businesses globally with cutting-edge IT solutions, cloud products, 
                and digital innovation. Your success is our mission.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <span className="text-white font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors cursor-pointer">
                  <span className="text-white font-bold">t</span>
                </div>
                <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors cursor-pointer">
                  <span className="text-white font-bold">in</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors cursor-pointer">AI Solutions</a></li>
                <li><a href="#services" className="hover:text-white transition-colors cursor-pointer">Mobile Apps</a></li>
                <li><a href="#services" className="hover:text-white transition-colors cursor-pointer">Web Development</a></li>
                <li><a href="#services" className="hover:text-white transition-colors cursor-pointer">Digital Marketing</a></li>
                <li><a href="#services" className="hover:text-white transition-colors cursor-pointer">Consulting</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#products" className="hover:text-white transition-colors cursor-pointer">HRMS</a></li>
                <li><a href="#products" className="hover:text-white transition-colors cursor-pointer">CRM</a></li>
                <li><a href="#products" className="hover:text-white transition-colors cursor-pointer">ERP</a></li>
                <li><a href="#products" className="hover:text-white transition-colors cursor-pointer">LMS</a></li>
                <li><a href="#products" className="hover:text-white transition-colors cursor-pointer">POS</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Cyber Pulse Inv. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}