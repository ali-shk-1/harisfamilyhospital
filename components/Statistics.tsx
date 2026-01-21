
import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, Timer, Award } from 'lucide-react';

const stats = [
  { label: 'Years Excellence', value: 15, suffix: '+', icon: <Award className="w-6 h-6 text-cyan-500" /> },
  { label: 'Happy Patients', value: 25000, suffix: '+', icon: <Users className="w-6 h-6 text-teal-500" /> },
  { label: 'Specialist Doctors', value: 45, suffix: '', icon: <UserCheck className="w-6 h-6 text-lavender-500" /> },
  { label: 'Emergency Response', value: 10, suffix: 'min', icon: <Timer className="w-6 h-6 text-orange-500" /> },
];

const Statistics: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-all">
                {stat.icon}
              </div>
              <motion.h3 
                className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-1"
                whileInView={{ scale: [0.5, 1.1, 1] }}
                transition={{ duration: 0.5, delay: idx * 0.1 + 0.3 }}
              >
                {stat.value.toLocaleString()}{stat.suffix}
              </motion.h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-sm uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
