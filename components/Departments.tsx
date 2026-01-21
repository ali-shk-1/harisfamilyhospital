
import React from 'react';
import { motion } from 'framer-motion';
import { Baby, Brain, HeartPulse, Microscope, Pill, Stethoscope, Eye, Bone } from 'lucide-react';

const departments = [
  { 
    id: '1', 
    title: 'Pediatrics', 
    description: 'Expert care for your little ones, from infants to adolescents.',
    icon: <Baby className="w-8 h-8" />,
    color: 'bg-blue-50 text-blue-500'
  },
  { 
    id: '2', 
    title: 'Cardiology', 
    description: 'Comprehensive heart health management and diagnostic services.',
    icon: <HeartPulse className="w-8 h-8" />,
    color: 'bg-rose-50 text-rose-500'
  },
  { 
    id: '3', 
    title: 'Neurology', 
    description: 'Specialized diagnosis and treatment for brain and nervous system disorders.',
    icon: <Brain className="w-8 h-8" />,
    color: 'bg-indigo-50 text-indigo-500'
  },
  { 
    id: '4', 
    title: 'Ophthalmology', 
    description: 'Advanced eye care and surgical solutions for all age groups.',
    icon: <Eye className="w-8 h-8" />,
    color: 'bg-cyan-50 text-cyan-500'
  },
  { 
    id: '5', 
    title: 'Orthopedics', 
    description: 'Treatment for bone, joint, and muscle conditions with expert surgeons.',
    icon: <Bone className="w-8 h-8" />,
    color: 'bg-amber-50 text-amber-500'
  },
  { 
    id: '6', 
    title: 'Diagnostics', 
    description: 'High-precision lab testing and imaging for accurate results.',
    icon: <Microscope className="w-8 h-8" />,
    color: 'bg-emerald-50 text-emerald-500'
  },
  { 
    id: '7', 
    title: 'Pharmacy', 
    description: '24/7 in-house pharmacy with genuine medicine and delivery.',
    icon: <Pill className="w-8 h-8" />,
    color: 'bg-purple-50 text-purple-500'
  },
  { 
    id: '8', 
    title: 'General Surgery', 
    description: 'Safe and minimally invasive surgical procedures by top surgeons.',
    icon: <Stethoscope className="w-8 h-8" />,
    color: 'bg-teal-50 text-teal-500'
  }
];

const Departments: React.FC = () => {
  return (
    <section id="departments" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display font-extrabold text-4xl dark:text-white mb-4"
            >
              Specialized <span className="text-cyan-500">Departments</span>
            </motion.h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl">
              From routine check-ups to complex surgical procedures, our specialized units are equipped with latest technology.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
          >
            View All Units
          </motion.button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, idx) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="p-8 bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-12 ${dept.color} dark:bg-slate-800`}>
                {dept.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-3">
                {dept.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                {dept.description}
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-sm group/btn">
                Read More
                <span className="w-5 h-[1px] bg-cyan-600 dark:bg-cyan-400 group-hover/btn:w-8 transition-all" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departments;
