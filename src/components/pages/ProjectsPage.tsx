'use client'

import { motion } from 'framer-motion'

export default function ProjectsPage() {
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  const projects = [
    {
      title: 'RAG Chatbot',
      subtitle: 'Intelligent Conversational AI',
      description: 'A sophisticated chatbot powered by Retrieval-Augmented Generation (RAG) technology, combining the power of OpenAI\'s language models with custom knowledge bases.',
      tech: ['FastAPI', 'PostgreSQL', 'OpenAI API', 'Python', 'Vector DB'],
      features: [
        'Context-aware responses using RAG architecture',
        'Real-time data retrieval and processing',
        'Scalable PostgreSQL backend',
        'RESTful API design'
      ],
      icon: '🤖',
      status: 'Production'
    },
    {
      title: 'AI Quiz Platform',
      subtitle: 'Smart Learning Management',
      description: 'An intelligent quiz platform that adapts to user learning patterns, providing personalized assessments and instant feedback with comprehensive analytics.',
      tech: ['Spring Boot', 'PostgreSQL', 'Redis', 'Java', 'AI/ML'],
      features: [
        'Adaptive questioning algorithms',
        'Real-time performance analytics',
        'Redis caching for optimal performance',
        'Advanced user progress tracking'
      ],
      icon: '🧠',
      status: 'Beta'
    },
    {
      title: 'Student Helper Chatbot',
      subtitle: 'Academic Support Assistant',
      description: 'A dedicated chatbot designed to assist students with academic queries, providing instant support and guidance through their educational journey.',
      tech: ['Flask', 'OpenAI API', 'Python', 'SQLite'],
      features: [
        'Natural language understanding',
        'Academic resource recommendations',
        'Study schedule optimization',
        'Multi-language support'
      ],
      icon: '📚',
      status: 'Live'
    },
    {
      title: 'Climate Awareness App',
      subtitle: 'Environmental Data Visualization',
      description: 'A comprehensive web application that visualizes climate data using NASA APIs, raising awareness about environmental changes and promoting sustainable practices.',
      tech: ['Next.js', 'NASA APIs', 'TypeScript', 'Chart.js'],
      features: [
        'Real-time climate data visualization',
        'Interactive environmental maps',
        'Personalized sustainability tips',
        'Community engagement features'
      ],
      icon: '🌍',
      status: 'Development'
    },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="font-book text-ink"
    >
      <motion.div variants={itemVariants} className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-accent">
          Featured Projects
        </h2>
        <div className="w-16 h-1 bg-gold mb-4"></div>
        <p className="text-ink/80 leading-relaxed">
          A collection of projects that showcase my passion for creating meaningful technology solutions
        </p>
      </motion.div>

      <div className="space-y-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            variants={itemVariants}
            className="bg-parchment/30 rounded-lg p-6 border border-accent/10 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <span className="text-3xl mr-4">{project.icon}</span>
                <div>
                  <h3 className="text-xl font-semibold text-accent">
                    {project.title}
                  </h3>
                  <p className="text-accent/70 font-medium">
                    {project.subtitle}
                  </p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                project.status === 'Production' 
                  ? 'bg-green-100 text-green-800'
                  : project.status === 'Live'
                  ? 'bg-blue-100 text-blue-800'
                  : project.status === 'Beta'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-purple-100 text-purple-800'
              }`}>
                {project.status}
              </span>
            </div>

            <p className="text-ink/80 leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="mb-4">
              <h4 className="font-semibold text-accent mb-2">Key Features:</h4>
              <ul className="text-sm text-ink/70 space-y-1">
                {project.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-2 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemVariants} className="mt-8">
        <div className="bg-accent/10 rounded-lg p-6 border-l-4 border-accent text-center">
          <h3 className="text-lg font-semibold text-accent mb-3">
            🚀 What's Next?
          </h3>
          <p className="text-ink/80 leading-relaxed">
            I'm constantly working on new projects that push the boundaries of what's possible 
            with technology. Each project is an opportunity to learn, grow, and make a positive 
            impact in the world.
          </p>
          <div className="mt-4 space-x-4">
            <span className="text-sm text-accent/70">🔄 Continuous Innovation</span>
            <span className="text-sm text-accent/70">🌱 Sustainable Solutions</span>
            <span className="text-sm text-accent/70">🤝 Open to Collaboration</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
