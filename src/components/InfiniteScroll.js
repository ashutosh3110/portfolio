import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiAward, FiTrendingUp, FiUsers, FiCode, FiHeart } from 'react-icons/fi';

const InfiniteScroll = () => {
  const testimonials = [
    {
             name: "Sarah Chen",
       role: "Product Manager",
       company: "TechCorp",
       text: "Ashutosh delivered an exceptional Petro e-commerce platform that exceeded our expectations. His attention to detail and technical solutions are unmatched.",
      rating: 5,
      icon: FiStar
    },
    {
             name: "Michael Rodriguez",
       role: "CEO",
       company: "StartupXYZ",
       text: "Working with Ashutosh was a game-changer for our company. His technical expertise and innovative approach transformed our digital presence.",
      rating: 5,
      icon: FiAward
    },
    {
             name: "Emily Watson",
       role: "Design Director",
       company: "CreativeStudio",
       text: "Ashutosh's ability to blend functionality with beautiful design is remarkable. He truly understands user experience.",
      rating: 5,
      icon: FiHeart
    },
    {
             name: "David Kim",
       role: "CTO",
       company: "InnovateLab",
       text: "The quality of code and the speed of delivery were impressive. Ashutosh is a true professional in every sense.",
      rating: 5,
      icon: FiCode
    }
  ];

     const achievements = [
     { number: "19+", label: "Projects Completed", icon: FiTrendingUp },
     { number: "15+", label: "Technologies Mastered", icon: FiUsers },
     { number: "2+", label: "Years Experience", icon: FiAward },
     { number: "100%", label: "Code Quality", icon: FiStar },
     { number: "24/7", label: "Support Available", icon: FiHeart },
     { number: "6+", label: "Full-Stack Projects", icon: FiCode }
   ];

     return (
           <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-gray-800 overflow-hidden">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         {/* Section Header */}
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="text-center mb-16"
         >
           <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.2 }}
             viewport={{ once: true }}
             className="inline-block mb-6"
           >
             <div className="bg-gradient-to-r from-primary-500 to-secondary-500 px-6 py-2 rounded-full text-sm font-medium text-white shadow-lg">
               Testimonials
             </div>
           </motion.div>
           <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
             Client Success Stories
           </h2>
           <p className="text-xl text-gray-300 max-w-2xl mx-auto">
             Real feedback from clients who have experienced exceptional results
           </p>
         </motion.div>

        {/* Infinite Scrolling Testimonials */}
        <div className="relative mb-20">
          <div className="flex animate-slide-left">
            {/* First set */}
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={`first-${index}`}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-80 sm:w-96 mx-4"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                  <div className="flex items-center mb-4">
                    <testimonial.icon className="text-gray-400 text-2xl mr-3" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FiStar key={i} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-black to-gray-700 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.role} at {testimonial.company}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            {/* Duplicate set for seamless loop */}
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={`second-${index}`}
                className="flex-shrink-0 w-80 sm:w-96 mx-4"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                  <div className="flex items-center mb-4">
                    <testimonial.icon className="text-gray-400 text-2xl mr-3" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FiStar key={i} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-black to-gray-700 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.role} at {testimonial.company}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

                       {/* Achievements Section */}
               <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.8 }}
                 viewport={{ once: true }}
                 className="text-center mb-16"
               >
                 <motion.div
                   initial={{ opacity: 0, scale: 0.8 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   transition={{ delay: 0.2 }}
                   viewport={{ once: true }}
                   className="inline-block mb-6"
                 >
                   <div className="bg-gradient-to-r from-white to-gray-300 px-6 py-2 rounded-full text-sm font-medium text-black shadow-lg">
                     Achievements
                   </div>
                 </motion.div>
                 <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                   Impact & Results
                 </h2>
                 <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                   Quantifiable success metrics that demonstrate proven expertise and results
                 </p>
               </motion.div>

        {/* Infinite Scrolling Achievements */}
        <div className="relative">
          <div className="flex animate-slide-right">
            {/* First set */}
            {achievements.map((achievement, index) => (
              <motion.div
                key={`first-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-64 sm:w-72 mx-4"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:scale-105">
                  <div className="w-16 h-16 bg-gradient-to-r from-black to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <achievement.icon className="text-white text-2xl" />
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                    {achievement.number}
                  </h3>
                  <p className="text-gray-600 font-medium">{achievement.label}</p>
                </div>
              </motion.div>
            ))}
            {/* Duplicate set for seamless loop */}
            {achievements.map((achievement, index) => (
              <motion.div
                key={`second-${index}`}
                className="flex-shrink-0 w-64 sm:w-72 mx-4"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:scale-105">
                  <div className="w-16 h-16 bg-gradient-to-r from-black to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <achievement.icon className="text-white text-2xl" />
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                    {achievement.number}
                  </h3>
                  <p className="text-gray-600 font-medium">{achievement.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-black to-gray-800 rounded-3xl p-12 text-white">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Let's create something amazing together. I'm here to bring your vision to life.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-black px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            >
              Let's Talk
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InfiniteScroll;
