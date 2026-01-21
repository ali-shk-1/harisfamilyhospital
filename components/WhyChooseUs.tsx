
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Heart, Headphones } from 'lucide-react';

const features = [
  {
    title: 'Top-Rated Specialists',
    desc: 'Our board-certified doctors bring years of experience from world-class institutions.',
    icon: <Shield className="w-6 h-6" />
  },
  {
    title: '24/7 Emergency Care',
    desc: 'Always ready when you need us most with rapid response and critical care units.',
    icon: <Clock className="w-6 h-6" />
  },
  {
    title: 'Patient-First Approach',
    desc: 'We treat our patients like family, providing comfort and empathy throughout your journey.',
    icon: <Heart className="w-6 h-6" />
  },
  {
    title: 'Digital Healthcare',
    desc: 'Seamlessly book appointments, access records, and consult online from our mobile platform.',
    icon: <Headphones className="w-6 h-6" />
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-extrabold text-4xl md:text-5xl mb-6 dark:text-white">
              Redefining Healthcare <br /> 
              <span className="text-cyan-500">Expectations</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-10">
              Haris Family Hospital is committed to providing premium healthcare services that are accessible, affordable, and accurate. We leverage the latest medical advancements to ensure the best outcomes for our community in H-13.
            </p>
            
            <div className="space-y-8">
              {features.map((feat, i) => (
                <motion.div 
                  key={i} 
                  className="flex gap-4"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-white dark:bg-slate-800 shadow-lg rounded-xl flex items-center justify-center text-cyan-500">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg dark:text-white">{feat.title}</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img src="https://picsum.photos/seed/doc1/400/500" alt="Specialist" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-[2rem] overflow-hidden shadow-xl bg-cyan-500 flex items-center justify-center p-8">
                  <p className="text-white font-display font-bold text-xl text-center">15+ Years Of Trusted Care</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-square rounded-[2rem] overflow-hidden shadow-xl bg-teal-500 flex items-center justify-center p-8">
                   <p className="text-white font-display font-bold text-3xl text-center">98% Satisfied Patients</p>
                </div>
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img src="https://picsum.photos/seed/clinic/400/500" alt="Clinic Interior" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-200 dark:border-slate-800 rounded-full pointer-events-none -z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-slate-200 dark:border-slate-800 rounded-full pointer-events-none -z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
