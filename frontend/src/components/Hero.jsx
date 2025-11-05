import { motion } from 'framer-motion'
import { FaPlay, FaDownload } from 'react-icons/fa'
// import image from '../images/mogamed.jpg'
import mohamed from '../images/mohamed1.jpeg'


const Hero = ({ darkMode }) => {
  const floatingElements = [
    { 
      text: 'UI/UX', 
      percentage: '90%', 
      position: 'top-20 right-20',
      type: 'circle',
      delay: 0
    },
    { 
      text: 'Product Designer', 
      position: 'bottom-32 right-16',
      type: 'rectangle',
      delay: 0.2
    },
    { 
      text: 'UI/UX Designer', 
      position: 'bottom-20 left-20',
      type: 'rectangle-alt',
      delay: 0.4
    },
  ]

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center relative overflow-hidden ${
        darkMode 
          ? 'bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#2d1b69]' 
          : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mt-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Greeting Bubble */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className={`inline-block px-4 py-2 rounded-full border ${
                darkMode 
                  ? 'bg-white/10 backdrop-blur-sm border-white/20' 
                  : 'bg-gray-100 border-gray-200'
              }`}
            >
              <span className={`font-body text-sm ${darkMode ? 'text-white' : 'text-gray-700'}`}>
                Hello There!
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className={`text-4xl md:text-6xl font-heading font-bold leading-tight tracking-tight ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              I'm{' '}
              <span className="text-[#FFB84D]">Mohamed Ali Hassan</span>,{' '}
              MERN Stack & Frontend Developer Based in Somalia
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className={`text-lg font-body leading-relaxed font-light ${
                darkMode ? 'text-gray-200' : 'text-gray-600'
              }`}
            >
              Passionate about crafting beautiful, functional, and user-centric web experiences.
              I love turning complex problems into simple, elegant solutions.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.a
                href="#projects"
                className="px-6 py-3 rounded-lg bg-[#1a5f3f] text-white font-body font-medium flex items-center gap-2 hover:bg-[#2d8659] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPlay size={14} /> View My Portfolio
              </motion.a>
              <motion.a
                href="/mohamedCV.pdf"
                download="Mohamed_CV.pdf"
                className={`px-6 py-3 rounded-lg font-body font-medium border-2 transition-colors flex items-center gap-2 ${
                  darkMode
                    ? 'bg-white/10 backdrop-blur-sm text-white border-white/30 hover:border-white/50 hover:bg-white/20'
                    : 'bg-white text-[#1a5f3f] border-gray-300 hover:border-[#1a5f3f]'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaDownload size={14} /> Download CV
              </motion.a>
              <motion.a
                href="#contact"
                className={`px-6 py-3 rounded-lg font-body font-medium border-2 transition-colors ${
                  darkMode
                    ? 'bg-white/10 backdrop-blur-sm text-white border-white/30 hover:border-white/50 hover:bg-white/20'
                    : 'bg-white text-[#1a5f3f] border-gray-300 hover:border-[#1a5f3f]'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Hire Me
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column - Image with Decorative Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative flex justify-center items-center"
          >
            {/* Abstract Background Shape */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-96 h-96 bg-[#FFB84D] rounded-full opacity-20 blur-3xl"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              />
            </div>

            {/* Main Image */}
            <div className="relative z-10">
              <motion.img
                src={mohamed}
                alt="Mohamed Ali Hassan"
                className="w-80 h-96 md:w-96 md:h-[500px] object-cover rounded-2xl relative z-20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </div>

            {/* Floating Skill Tags */}
            {floatingElements.map((element, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + element.delay, duration: 0.5 }}
                className={`absolute ${element.position} z-30`}
              >
                {element.type === 'circle' ? (
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-[#1a5f3f] border-2 border-[#FFB84D] flex flex-col items-center justify-center shadow-lg">
                      <span className="text-white text-xs font-bold">{element.text}</span>
                      <span className="text-[#FFB84D] text-xs font-bold">{element.percentage}</span>
                    </div>
                  </div>
                ) : element.type === 'rectangle' ? (
                  <motion.div
                    className="px-4 py-2 rounded-lg bg-[#1a5f3f] text-white text-sm font-body font-medium shadow-lg"
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: element.delay
                    }}
                  >
                    {element.text}
                  </motion.div>
                ) : (
                  <motion.div
                    className="px-4 py-2 rounded-lg bg-[#FFB84D] text-gray-900 text-sm font-body font-medium shadow-lg"
                    animate={{ y: [0, 10, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: element.delay
                    }}
                  >
                    {element.text}
                  </motion.div>
                )}
              </motion.div>
            ))}

            {/* Decorative Arrow Shapes */}
            <motion.div
              className="absolute bottom-20 left-10 w-8 h-8 bg-[#1a5f3f] rounded rotate-45 opacity-60"
              animate={{ rotate: [45, 90, 45] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute top-32 right-10 w-6 h-6 bg-[#1a5f3f] rounded rotate-45 opacity-60"
              animate={{ rotate: [45, 0, 45] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero


