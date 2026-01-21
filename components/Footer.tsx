
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">H</span>
              </div>
              <h2 className="font-display font-bold text-xl text-white">Haris Family Hospital</h2>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Leading the way in medical excellence with a heart for humanity. Providing specialized family care in Islamabad since 2010.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About HFH', 'Our Doctors', 'Departments', 'Careers', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Patient Resources</h4>
            <ul className="space-y-4">
              {['Book Appointment', 'Online Consultation', 'Lab Reports', 'Health Packages', 'Insurance Partners', 'Privacy Policy'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
            <h4 className="text-white font-bold text-lg mb-4">Emergency Support</h4>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              If you have a medical emergency, call our 24/7 hotline immediately.
            </p>
            <a 
              href="tel:+923331234567" 
              className="block text-center py-4 bg-cyan-500 hover:bg-cyan-600 text-white rounded-2xl font-bold text-lg transition-all shadow-lg shadow-cyan-500/10"
            >
              +92 (333) 123-4567
            </a>
            <p className="mt-4 text-xs text-center text-slate-500">
              Street 12, Sector H-13, Islamabad
            </p>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2024 Haris Family Hospital. All rights reserved.</p>
          <div className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-rose-500 fill-current" /> for Islamabad
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
