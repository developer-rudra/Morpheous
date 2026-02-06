"use client";
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Play, Maximize2, Activity, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Demo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [isPlaying, setIsPlaying] = useState(false);

  const stats = [
    { label: 'Average Engagement', value: '87%', trend: '+12%', color: 'text-green-600' },
    { label: 'Active Students', value: '28/30', trend: '+3', color: 'text-blue-600' },
    { label: 'Attention Score', value: '92', trend: '+8', color: 'text-purple-600' },
  ];

  return (
    <section id="demo" ref={ref} className="py-24 lg:py-32 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full text-sm font-semibold">
              Live Demo
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            See{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Project Morpheus
            </span>
            {' '}in Action
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience our AI-powered dashboard and see how easy it is to monitor and enhance
            classroom engagement in real-time.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Dashboard Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white">
              <div className="aspect-video relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcwMzYwMjc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Dashboard Analytics"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Play Button Overlay */}
                {!isPlaying && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center group"
                  >
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:bg-blue-600 transition-colors">
                      <Play className="w-8 h-8 text-blue-600 group-hover:text-white ml-1" />
                    </div>
                  </motion.button>
                )}

                {/* Dashboard Overlay Elements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-4 left-4 right-4 flex gap-2"
                >
                  <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <div className="text-xs text-gray-600 mb-1">Real-time</div>
                    <div className="text-sm font-bold text-gray-900">Monitoring Active</div>
                  </div>
                  <button className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg hover:bg-white transition-colors">
                    <Maximize2 className="w-5 h-5 text-gray-700" />
                  </button>
                </motion.div>
              </div>

              {/* Dashboard Stats Bar */}
              <div className="p-6 bg-white border-t border-gray-100">
                <div className="grid grid-cols-3 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-xs text-gray-500 mb-1">{stat.label}</div>
                      <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                      <div className={`text-xs ${stat.color} font-semibold flex items-center justify-center gap-1`}>
                        <TrendingUp className="w-3 h-3" />
                        {stat.trend}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Activity Indicator */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
            >
              <Activity className="w-4 h-4 animate-pulse" />
              <span className="text-sm font-semibold">Live</span>
            </motion.div>
          </motion.div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Intuitive Dashboard Features
            </h3>

            {[
              {
                title: 'Real-Time Heatmaps',
                description: 'Visualize engagement levels across your entire classroom with color-coded attention heatmaps.',
                icon: '🔥',
              },
              {
                title: 'Individual Student Tracking',
                description: 'Monitor each student\'s engagement metrics, emotion patterns, and attention trends over time.',
                icon: '👤',
              },
              {
                title: 'Instant Alerts',
                description: 'Get notified immediately when engagement drops or specific students need attention.',
                icon: '🔔',
              },
              {
                title: 'Historical Analytics',
                description: 'Access comprehensive reports and trends to identify patterns and optimize teaching strategies.',
                icon: '📊',
              },
              {
                title: 'Export & Share',
                description: 'Generate detailed reports for administrators, parents, or professional development.',
                icon: '📤',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="flex gap-4 items-start"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center text-2xl shadow-lg">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-8 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all"
            >
              Request Full Demo
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
