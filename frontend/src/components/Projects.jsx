import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import House from '../images/image.png'
import { getImageUrl } from '../utils/api'
import Food from '../images/foodWeb.png'
import E_comeranceCollection from '../images/comerance2.png'
import E_comerancCloth from '../images/e-comerance.png'
import jop_secure from '../images/jop.png'

// Manual projects data - Edit this array to add/remove projects
const projectsData = [
  {
    id: 1,
    title: 'House Rental Platforms',
    description: 'A full-stack house rental platform where users can browse, book, and pay for rental properties. Features include property listings, secure payments via Stripe, user authentication, and an admin dashboard to manage properties and bookings.',
    image_url: House,
    github_url: 'https://github.com/TaariqDeveloper/Rentel-System.git',
    demo_url: 'https://demo.com',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
  },

  {
    id: 1,
    title: 'Food Website',
    description: 'This website helps you to recieve food orders from your customers and deliver them to them.',
    image_url: Food,
    github_url: 'https://github.com/TaariqDeveloper/FoodWeb.git',
    demo_url: 'https://github.com/TaariqDeveloper/FoodWeb.git',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
  },

  {
    id: 1,
    title: 'Ecomerance-collections',
    description: 'this website helps you to buy diffrent products online and get them delivered to your home',
    image_url: E_comeranceCollection,
    github_url: 'https://github.com/TaariqDeveloper/E-comerance-web.git',
    demo_url: 'https://github.com/TaariqDeveloper/E-comerance-web.git',
    tags: ['React', 'Node.js', 'MongoDB',],
  },

  {
    id: 1,
    title: 'Ecomerance-clothes',
    description: 'this website helps you to buy diffrent clothes online and get them delivered to your home',
    image_url: E_comerancCloth,
    github_url: 'https://github.com/TaariqDeveloper/Full-E-comerance-clothes.git',
    demo_url: 'https://github.com/TaariqDeveloper/Full-E-comerance-clothes.git',
    tags: ['React', 'Node.js', 'MongoDB'],
  },


  {
    id: 1,
    title: 'jop_secure',
    description: 'this website helps the jop seaker to test that the work is secure for him or not',
    image_url: jop_secure,
    github_url: 'https://github.com/TaariqDeveloper/froud-jop-detection-Mechine-learning.git',
    demo_url: 'https://github.com/TaariqDeveloper/froud-jop-detection-Mechine-learning.git',
    tags: ['html', 'tailwindcss', 'python'],
  },


  // Add more projects here as needed
  // {
  //   id: 2,
  //   title: 'Project Title',
  //   description: 'Project description here...',
  //   image_url: 'https://example.com/image.jpg', // or use imported image
  //   github_url: 'https://github.com/username/repo',
  //   demo_url: 'https://demo-url.com',
  //   tags: ['React', 'TypeScript', 'Tailwind'],
  // },
]

const Projects = ({ darkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="projects"
      className={`py-20 ${darkMode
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
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-heading font-bold mb-4 ${darkMode ? 'text-accent' : 'text-secondary'
              }`}
          >
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {projectsData.length === 0 ? (
          <div className="text-center py-12">
            <p className={`font-body ${darkMode ? 'text-accent' : 'text-secondary'}`}>
              No projects found. Add projects manually in the Projects.jsx file.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project, index) => (
              <motion.div
                key={project.id || index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-xl ${darkMode ? 'bg-secondary/50' : 'bg-white'
                  } shadow-lg hover:shadow-2xl transition-all duration-300`}
                whileHover={{ y: -5 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={getImageUrl(project.image_url)}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      e.target.src = 'https://via.placeholder.com/600x400?text=Project'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-6">
                  <h3
                    className={`text-xl font-heading font-bold mb-2 ${darkMode ? 'text-accent' : 'text-secondary'
                      }`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`text-sm font-body mb-4 ${darkMode ? 'text-accent/70' : 'text-secondary/70'
                      }`}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {(Array.isArray(project.tags) ? project.tags : []).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-2 py-1 text-xs rounded ${darkMode
                          ? 'bg-primary/20 text-primary'
                          : 'bg-primary/10 text-primary'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {project.github_url && (
                      <motion.a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm transition-colors ${darkMode
                          ? 'bg-secondary text-primary hover:bg-primary hover:text-background'
                          : 'bg-gray-100 text-primary hover:bg-primary hover:text-white'
                          }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaGithub /> View Code
                      </motion.a>
                    )}
                    {project.demo_url && (
                      <motion.a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm transition-colors ${darkMode
                          ? 'bg-primary text-background hover:bg-primary/80'
                          : 'bg-primary text-white hover:bg-primary/80'
                          }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaExternalLinkAlt /> Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects


