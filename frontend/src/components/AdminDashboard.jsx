import { motion } from 'framer-motion'
import { FaCode, FaFileCode } from 'react-icons/fa'

const AdminDashboard = ({ darkMode, onLogout }) => {

  return (
    <div className={`min-h-screen py-8 ${darkMode ? 'bg-background' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className={`text-4xl font-heading font-bold mb-2 ${darkMode ? 'text-accent' : 'text-secondary'}`}>
              Admin Dashboard
            </h1>
            <p className={`${darkMode ? 'text-accent/70' : 'text-secondary/70'}`}>Portfolio Administration</p>
          </div>
          <motion.button
            onClick={onLogout}
            className={`px-6 py-2 rounded-lg font-body font-medium ${
              darkMode
                ? 'bg-secondary/50 text-accent hover:bg-secondary'
                : 'bg-gray-200 text-secondary hover:bg-gray-300'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Logout
          </motion.button>
        </div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl p-8 ${darkMode ? 'bg-secondary/50' : 'bg-white'} shadow-lg`}
        >
          <div className="flex items-start gap-4 mb-6">
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-primary/20' : 'bg-primary/10'}`}>
              <FaCode className={`text-3xl ${darkMode ? 'text-primary' : 'text-primary'}`} />
            </div>
            <div className="flex-1">
              <h2 className={`text-2xl font-heading font-bold mb-2 ${darkMode ? 'text-accent' : 'text-secondary'}`}>
                Projects Management
              </h2>
              <p className={`${darkMode ? 'text-accent/70' : 'text-secondary/70'}`}>
                Projects are now managed manually in the code.
              </p>
            </div>
          </div>

          <div className={`border-l-4 ${darkMode ? 'border-primary' : 'border-primary'} pl-4 mb-6`}>
            <h3 className={`font-heading font-semibold mb-2 ${darkMode ? 'text-accent' : 'text-secondary'}`}>
              How to Edit Projects:
            </h3>
            <ol className={`list-decimal list-inside space-y-2 ${darkMode ? 'text-accent/70' : 'text-secondary/70'}`}>
              <li>Open <code className={`px-2 py-1 rounded ${darkMode ? 'bg-secondary' : 'bg-gray-100'}`}>frontend/src/components/Projects.jsx</code></li>
              <li>Find the <code className={`px-2 py-1 rounded ${darkMode ? 'bg-secondary' : 'bg-gray-100'}`}>projectsData</code> array</li>
              <li>Add, edit, or remove project objects in the array</li>
              <li>Save the file and refresh your browser</li>
            </ol>
          </div>

          <div className={`p-4 rounded-lg ${darkMode ? 'bg-secondary/30' : 'bg-gray-50'}`}>
            <div className="flex items-start gap-3">
              <FaFileCode className={`mt-1 ${darkMode ? 'text-primary' : 'text-primary'}`} />
              <div>
                <p className={`font-body text-sm ${darkMode ? 'text-accent' : 'text-secondary'}`}>
                  <strong>File Location:</strong> <code className="text-xs">frontend/src/components/Projects.jsx</code>
                </p>
                <p className={`font-body text-xs mt-1 ${darkMode ? 'text-accent/60' : 'text-secondary/60'}`}>
                  Each project should have: title, description, image_url, github_url, demo_url, and tags array.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminDashboard

