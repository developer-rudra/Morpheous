"use client";
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { AlertCircle, Users, Zap, TrendingDown } from 'lucide-react';

export function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const problems = [
    {
      icon: TrendingDown,
      title: 'Low Attention Spans',
      description: 'Students struggle to maintain focus during long lectures and digital learning sessions.',
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-50',
    },
    {
      icon: Users,
      title: 'Hard to Track Engagement',
      description: 'Teachers cannot monitor every student simultaneously in large classrooms.',
      color: 'from-orange-500 to-yellow-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: AlertCircle,
      title: 'Distraction Epidemic',
      description: 'Phones, laptops, and external factors constantly pull students away from learning.',
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: Zap,
      title: 'Online Fatigue',
      description: 'Remote and hybrid learning environments make it even harder to gauge student interest.',
      color: 'from-amber-500 to-red-500',
      bgColor: 'bg-amber-50',
    },
  ];

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold">
              The Challenge
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            The Classroom{' '}
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Engagement Crisis
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Modern classrooms face unprecedented challenges in maintaining student attention
            and measuring real engagement levels.
          </p>
        </motion.div>

        {/* Problem Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`relative ${problem.bgColor} rounded-2xl p-6 h-full border border-gray-100 shadow-lg hover:shadow-xl transition-shadow`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-br ${problem.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                  <problem.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {problem.title}
                </h3>
                <p className="text-gray-600">
                  {problem.description}
                </p>

                {/* Decorative Element */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-white/40 rounded-full blur-2xl" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6">
            <div className="text-5xl font-bold text-red-600 mb-2">65%</div>
            <div className="text-gray-600">of students report difficulty staying focused</div>
          </div>
          <div className="text-center p-6">
            <div className="text-5xl font-bold text-orange-600 mb-2">40%</div>
            <div className="text-gray-600">engagement loss in online environments</div>
          </div>
          <div className="text-center p-6">
            <div className="text-5xl font-bold text-yellow-600 mb-2">80%</div>
            <div className="text-gray-600">of teachers struggle to monitor all students</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
