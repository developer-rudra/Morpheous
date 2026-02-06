"use client";
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { GraduationCap, LineChart, Focus, Award, Users, Clock } from 'lucide-react';

export function Benefits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: 'For Students', icon: GraduationCap },
    { label: 'For Teachers', icon: Users },
    { label: 'For Institutions', icon: Award },
  ];

  const benefits = [
    // For Students
    [
      {
        icon: Focus,
        title: 'Improved Focus & Attention',
        description: 'Students stay more engaged knowing their attention is being monitored, leading to better concentration and learning outcomes.',
        stat: '+45%',
        statLabel: 'Focus Improvement',
      },
      {
        icon: GraduationCap,
        title: 'Better Learning Outcomes',
        description: 'Enhanced engagement directly correlates with improved comprehension, retention, and overall academic performance.',
        stat: '+32%',
        statLabel: 'Grade Improvement',
      },
      {
        icon: Award,
        title: 'Personalized Support',
        description: 'Teachers can provide timely interventions when students show signs of confusion or disengagement.',
        stat: '3x',
        statLabel: 'Faster Support',
      },
    ],
    // For Teachers
    [
      {
        icon: LineChart,
        title: 'Deeper Teaching Insights',
        description: 'Understand which teaching methods work best and identify exactly when students lose interest during lessons.',
        stat: '10x',
        statLabel: 'Better Insights',
      },
      {
        icon: Clock,
        title: 'Time-Saving Analytics',
        description: 'Automated engagement tracking eliminates manual observation, freeing up time for actual teaching and interaction.',
        stat: '5hrs',
        statLabel: 'Saved Per Week',
      },
      {
        icon: Users,
        title: 'Whole-Class Awareness',
        description: 'Monitor every student simultaneously, ensuring no one falls through the cracks in large classroom environments.',
        stat: '100%',
        statLabel: 'Coverage',
      },
    ],
    // For Institutions
    [
      {
        icon: Award,
        title: 'Higher Success Rates',
        description: 'Improved engagement leads to better student outcomes, higher retention rates, and enhanced institutional reputation.',
        stat: '+28%',
        statLabel: 'Retention Rate',
      },
      {
        icon: LineChart,
        title: 'Data-Driven Decisions',
        description: 'Make informed decisions about curriculum, teaching methods, and resource allocation based on real engagement data.',
        stat: '360°',
        statLabel: 'Visibility',
      },
      {
        icon: GraduationCap,
        title: 'Competitive Advantage',
        description: 'Stand out as a forward-thinking institution that leverages cutting-edge AI technology to enhance education.',
        stat: '95%',
        statLabel: 'Parent Satisfaction',
      },
    ],
  ];

  return (
    <section id="benefits" ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-semibold">
              Benefits
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Transformative Impact for{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Everyone
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Project Morpheus delivers measurable benefits across all stakeholders in the educational ecosystem.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.label}
              onClick={() => setActiveTab(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === index
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {benefits[activeTab].map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 h-full shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Stat */}
                <div className="pt-6 border-t border-gray-200">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">
                    {benefit.stat}
                  </div>
                  <div className="text-sm text-gray-500">{benefit.statLabel}</div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* ROI Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-4">
            See Real Results in Weeks, Not Months
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Schools using Project Morpheus report measurable improvements in engagement metrics
            within the first 30 days of implementation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl font-bold mb-2">3x</div>
              <div className="text-blue-100">Return on Investment</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">30 days</div>
              <div className="text-blue-100">To See Results</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-blue-100">User Satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
