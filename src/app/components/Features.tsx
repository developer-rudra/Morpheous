"use client";
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Eye, 
  Smile, 
  Target, 
  Bell, 
  BarChart3, 
  Lightbulb,
  Camera,
  Brain
} from 'lucide-react';

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const features = [
    {
      icon: Eye,
      title: 'Real-time Engagement Detection',
      description: 'Monitor student attention levels continuously with computer vision technology that tracks eye movement, posture, and focus indicators.',
      color: 'from-blue-500 to-cyan-500',
      gradient: 'from-blue-50 to-cyan-50',
    },
    {
      icon: Smile,
      title: 'Emotion Recognition',
      description: 'Understand emotional states through facial expression analysis to identify confusion, boredom, excitement, or frustration in real-time.',
      color: 'from-purple-500 to-pink-500',
      gradient: 'from-purple-50 to-pink-50',
    },
    {
      icon: Target,
      title: 'Attention Tracking',
      description: 'Pinpoint exactly when and where students lose focus with granular attention analytics and temporal engagement patterns.',
      color: 'from-green-500 to-emerald-500',
      gradient: 'from-green-50 to-emerald-50',
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Receive intelligent notifications when engagement drops below thresholds or when specific students need attention.',
      color: 'from-orange-500 to-red-500',
      gradient: 'from-orange-50 to-red-50',
    },
    {
      icon: BarChart3,
      title: 'Heatmaps & Analytics',
      description: 'Visualize classroom engagement with interactive heatmaps, trend analysis, and comprehensive reporting dashboards.',
      color: 'from-indigo-500 to-blue-500',
      gradient: 'from-indigo-50 to-blue-50',
    },
    {
      icon: Lightbulb,
      title: 'AI Recommendations',
      description: 'Get personalized teaching suggestions based on engagement patterns to optimize lesson delivery and student outcomes.',
      color: 'from-yellow-500 to-amber-500',
      gradient: 'from-yellow-50 to-amber-50',
    },
  ];

  return (
    <section id="features" ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
              Features
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Powerful Features for{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Modern Education
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to understand, enhance, and transform classroom engagement
            through the power of artificial intelligence.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={`relative bg-gradient-to-br ${feature.gradient} rounded-2xl p-8 h-full border border-gray-100 shadow-lg hover:shadow-2xl transition-shadow overflow-hidden`}
              >
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/50 rounded-full blur-3xl transform translate-x-16 -translate-y-16" />
                
                {/* Icon */}
                <div className={`relative w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="relative text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="relative text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect Border */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-br ${feature.color}`}
                  style={{ padding: '2px', zIndex: -1 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-6 rounded-2xl shadow-2xl">
            <div className="flex items-center gap-4">
              <Camera className="w-8 h-8" />
              <div className="text-left">
                <div className="font-semibold">Camera-based tracking</div>
                <div className="text-sm text-blue-100">Works with any standard webcam</div>
              </div>
            </div>
            <div className="w-px h-12 bg-white/30" />
            <div className="flex items-center gap-4">
              <Brain className="w-8 h-8" />
              <div className="text-left">
                <div className="font-semibold">AI-powered insights</div>
                <div className="text-sm text-blue-100">Neural network technology</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
