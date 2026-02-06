"use client";
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Brain, Eye, Zap, TrendingUp, Shield, Clock } from 'lucide-react';

export function Solution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const solutions = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms analyze student behavior patterns in real-time.',
    },
    {
      icon: Eye,
      title: 'Visual Monitoring',
      description: 'Computer vision technology tracks attention levels and engagement indicators.',
    },
    {
      icon: Zap,
      title: 'Instant Insights',
      description: 'Get immediate feedback on classroom dynamics and individual student engagement.',
    },
    {
      icon: TrendingUp,
      title: 'Predictive Analytics',
      description: 'Anticipate engagement drops before they happen and take proactive measures.',
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'All data is encrypted and processed with the highest privacy standards.',
    },
    {
      icon: Clock,
      title: 'Time Saving',
      description: 'Automate engagement tracking and free up time for actual teaching.',
    },
  ];

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgb(99 102 241 / 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-semibold">
              The Solution
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Meet{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Project Morpheus
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A cutting-edge AI platform that transforms how educators understand and enhance
            classroom engagement through intelligent monitoring and actionable insights.
          </p>
        </motion.div>

        {/* Solution Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-white h-full"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-5 shadow-lg">
                  <solution.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {solution.title}
                </h3>
                <p className="text-gray-600">
                  {solution.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* How It Works Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center shadow-2xl"
        >
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">
              Powered by Advanced AI Technology
            </h3>
            <p className="text-xl text-blue-100 mb-8">
              Our neural networks are trained on millions of classroom interactions to provide
              unparalleled accuracy in engagement detection and emotion recognition.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">99.2%</div>
                <div className="text-blue-100">Accuracy Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">&lt;100ms</div>
                <div className="text-blue-100">Processing Time</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-blue-100">Monitoring</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
