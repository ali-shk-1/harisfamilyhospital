
import React from 'react';
import { motion } from 'framer-motion';
// Added Phone to the lucide-react imports
import { Heart, Stethoscope, Activity, Zap, ShieldCheck, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white dark:bg-slate-950">
      {/* Background Animated Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-200/30 dark:bg-cyan-900/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-200/30 dark:bg-teal-900/20 rounded-full blur-[120px] animate-pulse-slow" />
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
          className="absolute top-[20%] right-[15%] text-cyan-400 opacity-20"
        >
          <Stethoscope size={100} />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 6, delay: 1 }}
          className="absolute bottom-[25%] left-[10%] text-teal-400 opacity-20"
        >
          <Heart size={80} />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute top-[30%] left-[20%] text-lavender-400 opacity-20"
        >
          <Activity size={120} />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400 font-medium text-sm mb-6"
            >
              <Zap className="w-4 h-4" />
              <span>Future of Family Healthcare</span>
            </motion.div>

            <motion.h1 
              className="font-display font-extrabold text-5xl md:text-7xl leading-[1.1] mb-6 tracking-tight dark:text-white"
            >
              Care You Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-500">Trust</span>, 
              Healing for Every Generation.
            </motion.h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
              Located in the heart of H-13, Islamabad, Haris Family Hospital combines world-class medical expertise with personalized care. Experience the blend of technology and human touch.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgb(6 182 212 / 0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-cyan-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 group"
              >
                Book Appointment
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Activity className="w-5 h-5" />
                </motion.div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-lg shadow-sm hover:shadow-md transition-shadow flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-cyan-500" />
                Emergency Hotline
              </motion.button>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/${i + 10}/100/100`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-950 object-cover"
                  />
                ))}
                <div className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900 border-2 border-white dark:border-slate-950 flex items-center justify-center text-cyan-600 dark:text-cyan-400 text-xs font-bold">
                  +2k
                </div>
              </div>
              <p className="text-sm text-slate-500 font-medium">
                Joined by <span className="text-slate-900 dark:text-white font-bold">2,500+</span> happy families in Islamabad.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 group">
              <img
                src="https://picsum.photos/seed/hospital/800/1000"
                alt="Modern Hospital Interior"
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="glass p-4 rounded-2xl flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <ShieldCheck className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white font-bold">Certified Specialists</p>
                    <p className="text-white/70 text-sm">24/7 Availability</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Background elements for image */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-teal-400/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
