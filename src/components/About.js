import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiPenTool, FiZap, FiUsers, FiDownload } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const handleResumeOpen = () => {
    // Replace this URL with your actual Google Drive resume link
    window.open('https://drive.google.com/file/d/1u2IrSqsmEQ0KlsW9Jz7jXyGqkz8WtEHK/view?usp=drivesdk', '_blank');
  };

     const stats = [
     { number: "2+", label: "Years Experience", icon: FiCode },
     { number: "19+", label: "Projects Completed", icon: FiPenTool },
     { number: "15+", label: "Technologies Mastered", icon: FiUsers },
     { number: "100%", label: "Code Quality", icon: FiZap }
   ];

     return (
           <section id="about" className="py-20 bg-gradient-to-br from-white to-gray-100">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                           <div className="bg-gradient-to-r from-black to-gray-700 px-6 py-2 rounded-full text-sm font-medium text-white shadow-lg">
               About Me
             </div>
           </motion.div>
                       <h2 className="text-4xl sm:text-5xl font-bold text-black mb-4">
             Crafting Digital Excellence
           </h2>
           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
             Transforming ideas into exceptional digital experiences with passion and precision
           </p>
         </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-black mb-6">
              Full-Stack Developer & System Architect
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                I'm Ashutosh Banke, a passionate full-stack developer with expertise in building robust and scalable applications. 
                My journey in software development has been driven by a deep curiosity for technology and a commitment to creating 
                solutions that make a real impact.
              </p>
              <p>
                With over 2 years of experience, I've worked on diverse projects ranging from e-commerce platforms to modern web applications. 
                I specialize in Node.js, React, MongoDB, and cloud technologies, always staying updated with the latest industry trends.
              </p>
              <p>
                My approach combines technical excellence with creative problem-solving, ensuring that every project I work on is not just 
                functional but also delivers an exceptional user experience. I believe in writing clean, maintainable code and building 
                systems that scale with your business needs.
              </p>
            </div>

            {/* Skills List */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-black mb-4">Key Skills:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span>Backend Development (Node.js, Express)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span>Frontend Development (React, Next.js)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span>Database Design (MongoDB, MySQL)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span>API Development & Integration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span>Cloud Services (AWS, Vercel)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span>UI/UX Design & Implementation</span>
                </div>
              </div>
            </div>

            {/* Resume Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <motion.button
                onClick={handleResumeOpen}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-black to-gray-700 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 flex items-center gap-3"
              >
                <FiDownload size={20} />
                Resume
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-black via-gray-700 to-gray-500 rounded-2xl shadow-2xl overflow-hidden">
                <div className="w-full h-full bg-cover bg-center bg-no-repeat opacity-80"
                     style={{
                       backgroundImage: `url('https://portfolionewone.s3.ap-south-1.amazonaws.com/WhatsApp+Image+2025-08-03+at+17.29.48_4a5fa3ff.jpg')`
                     }}>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center"
            >
                               <FiCode className="text-3xl text-black" />
            </motion.div>

            <motion.div
              animate={{ 
                y: [0, 20, 0],
                rotate: [0, -5, 0]
              }}
              transition={{ 
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center"
            >
                               <FiPenTool className="text-2xl text-gray-600" />
            </motion.div>

            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 360]
              }}
              transition={{ 
                duration: 10,
                repeat: Infinity,
                ease: "linear"
              }}
                               className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-to-r from-gray-400 to-white rounded-full shadow-lg"
            />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                                 <div className="w-16 h-16 bg-gradient-to-r from-black to-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="text-white text-2xl" />
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
