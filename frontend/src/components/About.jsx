import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
// import image from '../images/mogamed.jpg'

import mohamed from '../images/mohamed1.jpeg'
const About = ({ darkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      className={`py-20 ${
        darkMode 
          ? 'bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#2d1b69]' 
          : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className={`text-4xl md:text-5xl font-heading font-bold mb-4 ${
              darkMode ? 'text-accent' : 'text-secondary'
            }`}
          >
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative group">
              {/* Clean rectangular image container */}
              <div className="relative">
                <div
                  className={`relative w-72 h-96 md:w-96 md:h-[500px] rounded-2xl overflow-hidden ${
                    darkMode 
                      ? 'shadow-2xl shadow-primary/20' 
                      : 'shadow-2xl shadow-gray-400/30'
                  } group-hover:shadow-2xl group-hover:shadow-primary/40 transition-all duration-500`}
                >
                  {/* Image with elegant border */}
                  <div className={`absolute inset-0 rounded-2xl ${
                    darkMode ? 'border-2 border-primary/30' : 'border-2 border-primary/20'
                  } group-hover:border-primary/50 transition-colors duration-500`} />
                  
                  <motion.img
                    src={mohamed}
                    alt="Profile"
                    className="w-full h-full object-cover rounded-2xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                  
                  {/* Subtle gradient overlay */}
                  <div className={`absolute inset-0 rounded-2xl ${
                    darkMode 
                      ? 'bg-gradient-to-br from-primary/0 via-primary/0 to-primary/10' 
                      : 'bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5'
                  } opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                </div>
                
                {/* Modern corner accent */}
                <div className={`absolute -top-1 -left-1 w-8 h-8 border-t-2 border-l-2 ${
                  darkMode ? 'border-primary/50' : 'border-primary/40'
                } rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`absolute -top-1 -right-1 w-8 h-8 border-t-2 border-r-2 ${
                  darkMode ? 'border-primary/50' : 'border-primary/40'
                } rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`absolute -bottom-1 -left-1 w-8 h-8 border-b-2 border-l-2 ${
                  darkMode ? 'border-primary/50' : 'border-primary/40'
                } rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`absolute -bottom-1 -right-1 w-8 h-8 border-b-2 border-r-2 ${
                  darkMode ? 'border-primary/50' : 'border-primary/40'
                } rounded-br-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p
              className={`text-lg font-body leading-relaxed mb-6 ${
                darkMode ? 'text-accent/90' : 'text-secondary/90'
              }`}
            >
              I'm a passionate MERN Stack & Frontend Developer with a love for creating
              innovative web solutions. My journey in web development started with a curiosity
              about how websites work, and it has evolved into a full-blown passion for
              building beautiful, functional applications.
            </p>
            <p
              className={`text-lg font-body leading-relaxed mb-6 ${
                darkMode ? 'text-accent/90' : 'text-secondary/90'
              }`}
            >
              I specialize in React, Node.js, and modern JavaScript frameworks. I'm always
              learning new technologies and best practices to stay at the forefront of web
              development. My goal is to create user experiences that are not only visually
              appealing but also intuitive and performant.
            </p>
            <div className="flex flex-wrap gap-3">
              {['React', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Tailwind CSS', 'GitHub', 'VS Code'].map(
                (tech, index) => (
                  <motion.span
                    key={index}
                    className={`px-4 py-2 rounded-full text-sm font-body ${
                      darkMode
                        ? 'bg-secondary text-primary border border-primary/50'
                        : 'bg-white text-primary border border-primary/50'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {tech}
                  </motion.span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About


