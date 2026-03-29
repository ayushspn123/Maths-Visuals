'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const categories = [
  {
    id: 'algebra',
    name: '📘 Algebra',
    description: 'Learn algebraic identities, equations, and formulas',
    count: 6,
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'geometry',
    name: '📐 Geometry',
    description: 'Explore areas, volumes, and geometric shapes',
    count: 8,
    color: 'from-green-500 to-green-600',
  },
  {
    id: 'trigonometry',
    name: '📏 Trigonometry',
    description: 'Understand sine, cosine, and circular functions',
    count: 5,
    color: 'from-purple-500 to-purple-600',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              📐 Maths-Visuals
            </div>
            <div className="hidden md:flex gap-6">
              <Link
                href="#about"
                className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
              >
                About
              </Link>
              <Link
                href="#contact"
                className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Learn Mathematics{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              Through Animations
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Explore mathematical concepts with beautiful, interactive visualizations.
            See how formulas are derived, understand their real-world applications,
            and master mathematics through visual learning.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Start Learning
            </motion.button>
            <Link
              href="#categories"
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
            >
              Explore Topics
            </Link>
          </div>
        </motion.div>

        {/* Categories Section */}
        <motion.div
          id="categories"
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Choose Your Learning Path
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, idx) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <Link href={`/learn/${category.id}`} className="block h-full">
                  <div
                    className={`relative h-full p-8 rounded-2xl bg-gradient-to-br ${category.color} 
                    text-white shadow-lg hover:shadow-2xl transition-shadow overflow-hidden group`}
                  >
                    {/* Background glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white transition-opacity" />

                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold mb-2">
                        {category.name}
                      </h3>
                      <p className="text-white/90 mb-4">{category.description}</p>
                      <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold">
                        {category.count} Formulas
                      </div>
                    </div>

                    {/* Arrow indicator */}
                    <motion.div
                      className="absolute bottom-4 right-4"
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-2xl">→</span>
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {[
            {
              icon: '✨',
              title: 'Visual Learning',
              description: 'See formulas come alive with smooth animations',
            },
            {
              icon: '🎮',
              title: 'Interactive Controls',
              description: 'Adjust parameters and watch changes in real-time',
            },
            {
              icon: '🌍',
              title: 'Real-World Apps',
              description: 'Understand how math applies to everyday life',
            },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="text-center p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold mb-4">
            Ready to Master Mathematics?
          </h2>
          <p className="mb-6 text-lg opacity-90">
            Choose a category above and start your visual learning journey today!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
