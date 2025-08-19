import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiEye } from 'react-icons/fi';

const Projects = () => {
     const projects = [
     {
       title: "Petro E-commerce Platform",
       description: "A production-level petrol pump equipment e-commerce platform with complete backend API, user authentication, product management, and order processing. Features RESTful APIs, secure authentication, and scalable architecture.",
       image: "https://portfolionewone.s3.ap-south-1.amazonaws.com/Screenshot+2025-08-19+135421.png",
       technologies: ["Node.js", "Express", "MongoDB", "JWT", "REST API", "Vercel"],
       liveUrl: "https://prtro-1379.vercel.app/",
       githubUrl: "https://github.com/ashutosh3110",
       category: "Full Stack"
     },
               {
        title: "NextLevel Food - Recipe App",
        description: "A Next.js recipe sharing platform where users can browse, add, and share their favorite recipes. Features user authentication, recipe management, and a vibrant foodie community.",
        image: "https://portfolionewone.s3.ap-south-1.amazonaws.com/Screenshot+2025-08-19+131709.png",
        technologies: ["Next.js", "React", "JavaScript", "CSS", "Vercel"],
        liveUrl: "https://food-app-seven-red.vercel.app/",
        githubUrl: "https://github.com/ashutosh3110",
        category: "Frontend"
      },
      {
        title: "NextNews - News Website",
        description: "A modern news website built with Next.js, featuring concise and unbiased news delivery. Learned valuable lessons about image handling, AWS S3 bucket integration for proper image storage, and content management systems.",
        image: "https://portfolionewone.s3.ap-south-1.amazonaws.com/Screenshot+2025-08-19+131642.png",
        technologies: ["Next.js", "React", "JavaScript", "CSS", "Vercel", "AWS S3"],
        liveUrl: "https://news-website-three-delta.vercel.app/",
        githubUrl: "https://github.com/ashutosh3110",
        category: "Frontend"
      },
               {
        title: "Wonderlust - Airbnb Clone",
        description: "A full-featured Airbnb-style booking platform with admin approval system, secure authentication using Passport.js, MongoDB integration, and Razorpay payment processing.",
        image: "https://portfolionewone.s3.ap-south-1.amazonaws.com/airbng-new-1024x583.webp",
        technologies: ["Node.js", "Express", "MongoDB", "Passport.js", "Razorpay", "EJS"],
        liveUrl: "#",
        githubUrl: "https://github.com/ashutosh3110",
        category: "Full Stack"
      },
             
  ];

     return (
     <section id="projects" className="py-20 bg-white">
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
               Portfolio
             </div>
           </motion.div>
                       <h2 className="text-4xl sm:text-5xl font-bold text-black mb-4">
             Featured Projects
           </h2>
           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
             Showcasing innovative solutions and creative designs that deliver results
           </p>
         </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-sm font-semibold text-gray-800 rounded-full">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Links */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-4">
                      <motion.a
                        href={project.liveUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-800 hover:text-primary-600 transition-colors duration-300"
                        aria-label="View Live"
                      >
                        <FiExternalLink size={20} />
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-800 hover:text-primary-600 transition-colors duration-300"
                        aria-label="View Code"
                      >
                        <FiGithub size={20} />
                      </motion.a>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                                     <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-black transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                                             <span
                         key={tech}
                         className="px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-sm font-medium rounded-full"
                       >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Project Button */}
                  <motion.a
                    href={project.liveUrl}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                                         className="inline-flex items-center space-x-2 text-black font-semibold hover:text-gray-700 transition-colors duration-300"
                  >
                    <span>View Project</span>
                    <FiEye size={16} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
                         className="inline-block bg-gradient-to-r from-black to-gray-700 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
          >
            View All Projects
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
