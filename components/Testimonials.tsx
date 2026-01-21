
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: '1',
    name: 'Hamza Yusuf',
    role: 'Local Business Owner',
    content: "The level of care at Haris Family Hospital is unmatched. From the front desk to the consultants, everyone is incredibly professional. Truly a luxury experience in H-13.",
    photo: 'https://picsum.photos/seed/user1/200/200'
  },
  {
    id: '2',
    name: 'Ayesha Omer',
    role: 'University Student',
    content: "I've been visiting HFH for months. Their diagnostic facilities are fast and accurate. The UI of their booking system is so modern and easy to use!",
    photo: 'https://picsum.photos/seed/user2/200/200'
  },
  {
    id: '3',
    name: 'Ahmed Malik',
    role: 'Father of Three',
    content: "A reliable family hospital is hard to find. The pediatric department here is wonderful. My kids actually don't mind going to the doctor anymore!",
    photo: 'https://picsum.photos/seed/user3/200/200'
  }
];

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto relative">
          <div className="flex flex-col items-center text-center mb-12">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900 rounded-3xl flex items-center justify-center text-cyan-500 mb-6"
            >
              <Quote className="w-8 h-8 fill-current" />
            </motion.div>
            <h2 className="font-display font-extrabold text-4xl dark:text-white mb-4">Patient Stories</h2>
            <p className="text-slate-500 dark:text-slate-400">Join the thousands of happy families who trust us.</p>
          </div>

          <div className="relative min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-slate-200 dark:shadow-none relative"
              >
                <p className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-200 italic mb-10 leading-relaxed">
                  "{testimonials[current].content}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[current].photo}
                    alt={testimonials[current].name}
                    className="w-14 h-14 rounded-2xl object-cover"
                  />
                  <div className="text-left">
                    <h4 className="font-display font-bold text-slate-900 dark:text-white">{testimonials[current].name}</h4>
                    <p className="text-cyan-600 dark:text-cyan-400 text-sm">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-6 md:-left-12">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full bg-white dark:bg-slate-700 shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-cyan-500 hover:text-white transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-6 md:-right-12">
              <button
                onClick={next}
                className="w-12 h-12 rounded-full bg-white dark:bg-slate-700 shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-cyan-500 hover:text-white transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  current === i ? 'w-8 bg-cyan-500' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
