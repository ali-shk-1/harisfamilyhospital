
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Calendar, MessageCircle } from 'lucide-react';

const doctors = [
  {
    id: '1',
    name: 'Dr. Sarah Ahmed',
    specialization: 'Consultant Pediatrician',
    experience: '12 Years Exp',
    availability: 'Mon - Fri',
    image: 'https://picsum.photos/seed/doctor_sarah/400/500'
  },
  {
    id: '2',
    name: 'Dr. Zaid Malik',
    specialization: 'Senior Cardiologist',
    experience: '18 Years Exp',
    availability: 'Mon - Sat',
    image: 'https://picsum.photos/seed/doctor_zaid/400/500'
  },
  {
    id: '3',
    name: 'Dr. Maria Khan',
    specialization: 'Neurologist',
    experience: '10 Years Exp',
    availability: 'Sat - Wed',
    image: 'https://picsum.photos/seed/doctor_maria/400/500'
  },
  {
    id: '4',
    name: 'Dr. Usman Tariq',
    specialization: 'Orthopedic Surgeon',
    experience: '15 Years Exp',
    availability: 'Tue - Sun',
    image: 'https://picsum.photos/seed/doctor_usman/400/500'
  }
];

const Doctors: React.FC = () => {
  return (
    <section id="doctors" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-4xl dark:text-white mb-4"
          >
            Meet Our <span className="text-cyan-500">Elite Experts</span>
          </motion.h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Our medical staff comprises top-tier professionals dedicated to clinical excellence and compassionate patient care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-cyan-500/10">
                {/* Image */}
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl shadow-xl">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-display font-bold text-slate-900 dark:text-white leading-tight">
                        {doc.name}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs font-bold">4.9</span>
                      </div>
                    </div>
                    <p className="text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-3">
                      {doc.specialization}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4 border-t border-slate-100 dark:border-slate-800 pt-3">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3" /> {doc.experience}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {doc.availability}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-xl text-xs font-bold transition-colors">
                        Book Appointment
                      </button>
                      <button className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-cyan-100 dark:hover:bg-cyan-950 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold flex items-center gap-2 mx-auto"
          >
            Explore All Specialists
            <Calendar className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Doctors;
