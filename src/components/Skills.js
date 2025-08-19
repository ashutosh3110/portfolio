import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {

  const skills = [
    "HTML", "CSS", "JavaScript", "React", "MongoDB", "MySQL", 
    "Express", "Next.js", "Tailwind CSS", "Chakra UI", "AWS", 
    "Cloud", "Postman", "Java", "Mongoose", "Bootstrap", "Redux"
  ];

     return (
           <section id="skills" className="py-20 bg-gradient-to-br from-white to-gray-100">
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
               Expertise
             </div>
           </motion.div>
                       <h2 className="text-4xl sm:text-5xl font-bold text-black mb-4">
             Skills & Technologies
           </h2>
           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
             Mastering modern technologies to deliver cutting-edge solutions
           </p>
         </motion.div>

                 <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
           {skills.map((skill, index) => (
             <motion.div
               key={skill}
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ delay: index * 0.05, duration: 0.5 }}
               viewport={{ once: true }}
               whileHover={{ scale: 1.05 }}
               className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 text-center group"
             >
               <div className="text-gray-700 font-medium group-hover:text-black transition-colors duration-300">
                 {skill}
               </div>
             </motion.div>
           ))}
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
              Ready to Work Together?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss your project and see how I can help bring your ideas to life
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
                             className="inline-block bg-white text-black px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            >
              Start a Project
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
