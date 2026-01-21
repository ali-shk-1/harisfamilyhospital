
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-extrabold text-4xl dark:text-white mb-8">Reach Out To Us</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-12">
              Have questions or need an appointment? Our team is available 24/7 to assist you with your healthcare needs.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-bold dark:text-white mb-1">Our Location</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Street 12, H-13, Islamabad, Pakistan</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-xl flex items-center justify-center text-teal-600 dark:text-teal-400 mb-4">
                  <Phone className="w-5 h-5" />
                </div>
                <h4 className="font-bold dark:text-white mb-1">Contact Numbers</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">+92 (333) 123-4567<br />+92 (51) 987-6543</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 bg-lavender-100 dark:bg-lavender-900/30 rounded-xl flex items-center justify-center text-lavender-600 dark:text-lavender-400 mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <h4 className="font-bold dark:text-white mb-1">Email Support</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">info@harisfamily.com<br />appointments@harisfamily.com</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center text-orange-600 dark:text-orange-400 mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h4 className="font-bold dark:text-white mb-1">Working Hours</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">24/7 Emergency Services<br />OPD: 9:00 AM - 9:00 PM</p>
              </div>
            </div>

            <div className="mt-12 rounded-[2rem] overflow-hidden shadow-2xl h-[300px] border-4 border-white dark:border-slate-900">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13286.741088229862!2d72.9644485!3d33.6393539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df976f750262d1%3A0x6fd769fd43953051!2sH-13%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1714578000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 dark:bg-slate-900 p-8 md:p-12 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl"
          >
            <h3 className="font-display font-bold text-2xl dark:text-white mb-8 text-center">Send Us A Message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-4">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:text-white transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-4">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-4">Service Type</label>
                <select
                  className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:text-white transition-all appearance-none"
                >
                  <option>Select a Department</option>
                  <option>Pediatrics</option>
                  <option>Cardiology</option>
                  <option>Diagnostics</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-4">Your Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:text-white transition-all resize-none"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgb(6 182 212 / 0.2)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center gap-3"
              >
                Send Request
                <Send className="w-5 h-5" />
              </motion.button>
              
              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                Our team usually responds within 15 minutes for appointment requests.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
