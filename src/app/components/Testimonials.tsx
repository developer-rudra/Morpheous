"use client";
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const testimonials = [
    {
      name: 'Mrs. Niketa Mahajan',
      role: 'Assistant Professor',
      school: 'Alard College of Engineering and Management',
      image: '',
      quote: 'Project Morpheus has transformed how our teachers understand student engagement. We\'ve seen a 35% improvement in attention metrics and our teachers feel more confident in their delivery.',
      rating: 5,
    },
    {
      name: 'Mrs. Dipali Mane',
      role: 'Head of Department - Computer Engineering',
      school: 'Alard College of Engineering and Management',
      image: '',
      quote: 'As someone teaching 200+ students in lecture halls, Project Morpheus gives me unprecedented insight into who\'s engaged and who needs extra support. It\'s like having a teaching assistant for every student.',
      rating: 5,
    },
    // {
    //   name: 'Emily Rodriguez',
    //   role: 'Middle School Teacher',
    //   school: 'Riverside Middle School',
    //   image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80',
    //   quote: 'The emotion recognition feature is incredible. I can now identify when students are confused before they even raise their hands. This has completely changed my teaching approach.',
    //   rating: 5,
    // },
    // {
    //   name: 'David Martinez',
    //   role: 'District Superintendent',
    //   school: 'Metro School District',
    //   image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80',
    //   quote: 'We rolled out Project Morpheus across 15 schools and the data speaks for itself. Student performance is up, teacher satisfaction is up, and parents love the transparency.',
    //   rating: 5,
    // },
    // {
    //   name: 'Lisa Thompson',
    //   role: 'Online Course Instructor',
    //   school: 'EdTech Online',
    //   image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80',
    //   quote: 'Teaching online was a black box until Project Morpheus. Now I can see exactly when I\'m losing students and adjust in real-time. It\'s made my courses 10x more effective.',
    //   rating: 5,
    // },
    // {
    //   name: 'James Wilson',
    //   role: 'Education Consultant',
    //   school: 'Future Learning Group',
    //   image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80',
    //   quote: 'I\'ve evaluated dozens of EdTech solutions, and Project Morpheus is by far the most impressive. The AI accuracy and ease of use are unmatched in the industry.',
    //   rating: 5,
    // },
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
            <span className="px-4 py-2 bg-yellow-100 text-yellow-600 rounded-full text-sm font-semibold">
              Testimonials
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Loved by{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Educators Worldwide
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of teachers and institutions already transforming their classrooms
            with Project Morpheus.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 h-full shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative"
              >
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Quote className="w-6 h-6 text-white" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-xs text-gray-500">{testimonial.school}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 shadow-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">--</div>
              <div className="text-blue-100">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">--</div>
              <div className="text-blue-100">Schools</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-blue-100">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Would Recommend</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
