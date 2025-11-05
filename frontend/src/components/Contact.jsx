import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'
import { contactAPI } from '../utils/api'

const Contact = ({ darkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: '', message: '' })

    try {
      const data = await contactAPI.submit(formData)

      if (data.success) {
        setSubmitStatus({
          type: 'success',
          message: data.message || 'Thank you for your message! I will get back to you soon.',
        })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.message || 'Something went wrong. Please try again.',
        })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please check if the server is running and try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    { 
      icon: FaEnvelope, 
      text: 'maxamed9885m@gmail.com', 
      href: 'mailto:maxamed9885m@gmail.com',
      target: '_self'
    },
    { 
      icon: FaPhone, 
      text: '+252615019798', 
      href: 'https://wa.me/252615019798',
      target: '_blank'
    },
    { 
      icon: FaGithub, 
      text: 'github.com/TaariqDeveloper', 
      href: 'https://github.com/TaariqDeveloper',
      target: '_blank'
    },
    { 
      icon: FaLinkedin, 
      text: 'linkedin.com/in/mohamed-ali-701b38341', 
      href: 'https://www.linkedin.com/in/mohamed-ali-701b38341/',
      target: '_blank'
    },
  ]

  return (
    <section
      id="contact"
      className={`py-20 ${
        darkMode 
          ? 'bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#2d1b69]' 
          : 'bg-gradient-to-br from-white via-gray-50 to-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-heading font-bold mb-4 ${
              darkMode ? 'text-accent' : 'text-secondary'
            }`}
          >
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3
              className={`text-2xl font-heading font-bold mb-6 ${
                darkMode ? 'text-accent' : 'text-secondary'
              }`}
            >
              Let's Connect
            </h3>
            <p
              className={`text-lg font-body mb-8 ${
                darkMode ? 'text-accent/80' : 'text-secondary/80'
              }`}
            >
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your visions. Feel free to reach out!
            </p>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  target={info.target || '_blank'}
                  rel={info.target === '_blank' ? 'noopener noreferrer' : undefined}
                  className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                    darkMode
                      ? 'bg-secondary/50 text-accent hover:bg-secondary hover:text-primary'
                      : 'bg-gray-100 text-secondary hover:bg-gray-200 hover:text-primary'
                  }`}
                  whileHover={{ x: 5 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <info.icon className="text-primary text-xl" />
                  <span className="font-body">{info.text}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className={`block mb-2 font-body font-medium ${
                  darkMode ? 'text-accent' : 'text-secondary'
                }`}
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 rounded-lg font-body input-glow ${
                  darkMode
                    ? 'bg-secondary/50 text-accent placeholder-accent/50'
                    : 'bg-gray-100 text-secondary placeholder-secondary/50'
                }`}
                placeholder="Your Name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className={`block mb-2 font-body font-medium ${
                  darkMode ? 'text-accent' : 'text-secondary'
                }`}
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 rounded-lg font-body input-glow ${
                  darkMode
                    ? 'bg-secondary/50 text-accent placeholder-accent/50'
                    : 'bg-gray-100 text-secondary placeholder-secondary/50'
                }`}
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className={`block mb-2 font-body font-medium ${
                  darkMode ? 'text-accent' : 'text-secondary'
                }`}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                className={`w-full px-4 py-3 rounded-lg font-body input-glow resize-none ${
                  darkMode
                    ? 'bg-secondary/50 text-accent placeholder-accent/50'
                    : 'bg-gray-100 text-secondary placeholder-secondary/50'
                }`}
                placeholder="Your Message"
              />
            </div>

            {submitStatus.message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-4 p-4 rounded-lg font-body text-sm ${
                  submitStatus.type === 'success'
                    ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                    : 'bg-red-500/20 text-red-400 border border-red-500/50'
                }`}
              >
                {submitStatus.message}
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className={`gradient-button w-full px-8 py-3 rounded-lg font-body font-medium text-white ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              whileHover={isSubmitting ? {} : { scale: 1.02 }}
              whileTap={isSubmitting ? {} : { scale: 0.98 }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact

