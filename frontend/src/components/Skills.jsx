import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skillsAPI } from '../utils/api'

const Skills = ({ darkMode }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [skillCategories, setSkillCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Default fallback skills
  const defaultSkillCategories = [
    {
      name: 'Frontend',
      skills: [
        { name: 'React', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'Tailwind CSS', level: 90 },
      ],
    },
    {
      name: 'Backend',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express', level: 80 },
        { name: 'REST API', level: 85 },
        { name: 'MongoDB', level: 75 },
      ],
    },
    {
      name: 'Database',
      skills: [
        { name: 'MySQL', level: 80 },
        { name: 'MongoDB', level: 75 },
        { name: 'PostgreSQL', level: 70 },
      ],
    },
    {
      name: 'Tools',
      skills: [
        { name: 'Git/GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Framer Motion', level: 80 },
        { name: 'Vite', level: 85 },
      ],
    },
  ]

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true)
        const response = await skillsAPI.getByCategory()
        
        if (response.success && response.data) {
          // Convert backend data to frontend format
          const categories = Object.keys(response.data).map((categoryName) => ({
            name: categoryName,
            skills: response.data[categoryName].map((skill) => ({
              name: skill.name,
              level: skill.level,
            })),
          }))
          
          if (categories.length > 0) {
            setSkillCategories(categories)
          } else {
            setSkillCategories(defaultSkillCategories)
          }
        } else {
          setSkillCategories(defaultSkillCategories)
        }
        setError(null)
      } catch (err) {
        console.error('Error fetching skills:', err)
        setError(err.message)
        // Fallback to default skills on error
        setSkillCategories(defaultSkillCategories)
      } finally {
        setLoading(false)
      }
    }

    fetchSkills()
  }, [])

  return (
    <section
      id="skills"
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
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {loading ? (
          <div className="text-center py-12">
            <p className={`font-body ${darkMode ? 'text-accent' : 'text-secondary'}`}>
              Loading skills...
            </p>
          </div>
        ) : error && skillCategories.length === 0 ? (
          <div className="text-center py-12">
            <p className={`font-body text-red-500`}>Error: {error}</p>
          </div>
        ) : skillCategories.length === 0 ? (
          <div className="text-center py-12">
            <p className={`font-body ${darkMode ? 'text-accent' : 'text-secondary'}`}>
              No skills found. Add skills through the admin panel.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className={`p-6 rounded-xl ${
                darkMode ? 'bg-secondary/50' : 'bg-gray-100'
              } shadow-lg hover:shadow-xl transition-shadow`}
            >
              <h3
                className={`text-2xl font-heading font-bold mb-6 ${
                  darkMode ? 'text-primary' : 'text-primary'
                }`}
              >
                {category.name}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span
                        className={`font-body font-medium ${
                          darkMode ? 'text-accent' : 'text-secondary'
                        }`}
                      >
                        {skill.name}
                      </span>
                      <span
                        className={`font-body text-sm ${
                          darkMode ? 'text-primary' : 'text-primary'
                        }`}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      className={`h-3 rounded-full overflow-hidden ${
                        darkMode ? 'bg-secondary' : 'bg-gray-200'
                      }`}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.1,
                          ease: 'easeOut',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Skills


