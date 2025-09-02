'use client'

import { motion } from 'framer-motion'

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="font-book text-ink leading-relaxed"
    >
      <motion.div variants={itemVariants} className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-accent">
          Hello, I'm asd
        </h2>
        <div className="w-16 h-1 bg-gold mb-6"></div>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-6">
        <p className="text-lg leading-relaxed text-ink/90">
          Welcome to my digital story. I'm <strong>asd</strong>, a passionate{' '}
          <span className="text-accent font-semibold">problem solver</span> and{' '}
          <span className="text-accent font-semibold">lifelong learner</span> from{' '}
          <span className="text-accent font-semibold">Bangladesh</span>.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-accent">My Journey</h3>
        <p className="text-base leading-relaxed text-ink/80 mb-4">
          My passion lies at the intersection of technology and meaningful impact. 
          I believe in the power of code to solve real-world problems and create 
          positive change in our world.
        </p>
        <p className="text-base leading-relaxed text-ink/80">
          Every line of code I write is driven by curiosity and the desire to 
          build solutions that matter. From full-stack web applications to AI-powered 
          systems, I'm constantly exploring new ways to leverage technology for good.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-accent">What Drives Me</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-parchment/50 p-4 rounded-lg">
            <h4 className="font-semibold text-accent mb-2">🤖 Artificial Intelligence</h4>
            <p className="text-sm text-ink/80">
              Exploring the frontiers of AI and machine learning to create intelligent solutions
            </p>
          </div>
          <div className="bg-parchment/50 p-4 rounded-lg">
            <h4 className="font-semibold text-accent mb-2">🌍 Climate Action</h4>
            <p className="text-sm text-ink/80">
              Using technology to address climate challenges and promote sustainability
            </p>
          </div>
          <div className="bg-parchment/50 p-4 rounded-lg">
            <h4 className="font-semibold text-accent mb-2">🚀 Sustainable Tech</h4>
            <p className="text-sm text-ink/80">
              Building scalable solutions that balance innovation with environmental responsibility
            </p>
          </div>
          <div className="bg-parchment/50 p-4 rounded-lg">
            <h4 className="font-semibold text-accent mb-2">💻 Software Development</h4>
            <p className="text-sm text-ink/80">
              Crafting clean, efficient code that solves complex problems elegantly
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-6">
        <h3 className="text-xl font-semibold mb-4 text-accent">Beyond Code</h3>
        <p className="text-base leading-relaxed text-ink/80">
          When I'm not coding, you'll find me staying curious about emerging technologies, 
          contributing to open-source projects, and connecting with fellow developers who 
          share the vision of technology as a force for positive change.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="text-center">
        <div className="inline-block p-4 bg-accent/10 rounded-lg">
          <p className="text-accent font-semibold italic">
            "Every problem is an opportunity to learn and grow"
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
