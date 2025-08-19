import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiDownload } from 'react-icons/fi';

const Hero = () => {
  const handleResumeOpen = () => {
    // Replace this URL with your actual Google Drive resume link
    window.open('https://drive.google.com/file/d/1u2IrSqsmEQ0KlsW9Jz7jXyGqkz8WtEHK/view?usp=drivesdk', '_blank');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-gray-800">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-hero-pattern opacity-30"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
                     className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-white/20 to-gray-400/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
                     className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-gray-400/20 to-white/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{ 
            y: [0, -30, 0],
            x: [0, 20, 0],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
                     className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-r from-white/15 to-gray-400/15 rounded-full blur-lg"
        />
      </div>

      {/* Additional Animated Background Elements */}
      <div className="absolute inset-0 z-20">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
                     className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-white/20 to-gray-400/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
                     className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-gray-400/20 to-white/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{ 
            y: [0, -30, 0],
            x: [0, 20, 0],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
                     className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-r from-white/15 to-gray-400/15 rounded-full blur-lg"
        />
      </div>

      {/* Content */}
      <div className="relative z-30 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6"
          >
                         <div className="bg-gradient-to-r from-white to-gray-300 px-6 py-2 rounded-full text-sm font-medium text-black shadow-lg">
              Available for Freelance Work
            </div>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl sm:text-2xl font-light text-gray-300 mb-4"
          >
            Hi there! I'm
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6"
          >
                         <span className="text-white text-shadow-lg">Ashutosh Banke</span>
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-300 mb-8"
          >
                         Full-Stack Developer
          </motion.h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-lg sm:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
                     I build robust and scalable full-stack applications. Specializing in both frontend and backend development, 
           database design, and API development that power modern web applications.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
                         className="bg-gradient-to-r from-white to-gray-300 text-black px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 border border-white/20"
          >
            View Portfolio
          </motion.a>
          <motion.button
            onClick={handleResumeOpen}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 border border-blue-500/20 flex items-center gap-2"
          >
            <FiDownload size={20} />
            Resume
          </motion.button>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
          >
            Let's Talk
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center space-x-6 mb-12"
        >
                     {[
             { icon: FiGithub, href: 'https://github.com/ashutosh3110', label: 'GitHub' },
             { icon: FiLinkedin, href: 'https://www.linkedin.com/in/ashutosh-bankey-43278a2a4', label: 'LinkedIn' },
             { icon: FiTwitter, href: '#', label: 'Twitter' }
           ].map((social, index) => (
            <motion.a
              key={social.label}
              href={social.href}
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + index * 0.1 }}
                             className="w-12 h-12 glass-effect rounded-full flex items-center justify-center text-white hover:text-gray-300 transition-colors duration-300"
              aria-label={social.label}
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white/70 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {[
          { icon: '⚛️', delay: 0, duration: 6 },
          { icon: '🚀', delay: 2, duration: 8 },
          { icon: '💻', delay: 4, duration: 7 },
          { icon: '🎨', delay: 1, duration: 9 },
          { icon: '⚡', delay: 3, duration: 5 }
        ].map((tech, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100]
            }}
            transition={{
              duration: tech.duration,
              delay: tech.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute text-2xl"
            style={{
              left: `${20 + index * 15}%`,
              top: `${30 + index * 10}%`
            }}
          >
            {tech.icon}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
