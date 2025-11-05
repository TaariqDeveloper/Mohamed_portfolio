import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com', label: 'GitHub' },
    { icon: FaLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaEnvelope, url: 'mailto:your.email@example.com', label: 'Email' },
  ]

  return (
    <footer
      className={`py-8 ${
        darkMode 
          ? 'bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#2d1b69]' 
          : 'bg-gradient-to-br from-gray-100 via-gray-50 to-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col items-center md:items-start mb-4 md:mb-0">
            <motion.p
              className={`font-body ${
                darkMode ? 'text-accent/70' : 'text-secondary/70'
              }`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              © {currentYear} Maxamed Cali. All rights reserved.
            </motion.p>
          </div>

          <div className="flex gap-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors ${
                  darkMode ? 'text-accent/70 hover:text-primary' : 'text-secondary/70 hover:text-primary'
                }`}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


