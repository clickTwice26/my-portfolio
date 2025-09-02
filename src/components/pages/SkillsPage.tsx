'use client'

import { motion } from 'framer-motion'

export default function SkillsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  }

  const skillCategories = [
    {
      title: 'Full-Stack Development',
      icon: '🚀',
      skills: [
        { name: 'FastAPI', level: 90 },
        { name: 'Flask', level: 85 },
        { name: 'Spring Boot', level: 80 },
        { name: 'Next.js', level: 88 },
        { name: 'React', level: 85 },
        { name: 'Node.js', level: 82 },
      ],
    },
    {
      title: 'Databases',
      icon: '🗄️',
      skills: [
        { name: 'PostgreSQL', level: 88 },
        { name: 'MySQL', level: 85 },
        { name: 'Redis', level: 80 },
        { name: 'MongoDB', level: 75 },
      ],
    },
    {
      title: 'AI & Machine Learning',
      icon: '🤖',
      skills: [
        { name: 'RAG Systems', level: 85 },
        { name: 'NLP', level: 80 },
        { name: 'Emotion Detection', level: 78 },
        { name: 'ML Pipelines', level: 82 },
        { name: 'OpenAI API', level: 90 },
        { name: 'TensorFlow', level: 70 },
      ],
    },
    {
      title: 'Cloud & DevOps',
      icon: '☁️',
      skills: [
        { name: 'Docker', level: 85 },
        { name: 'Nginx', level: 80 },
        { name: 'Prometheus', level: 75 },
        { name: 'Grafana', level: 75 },
        { name: 'Ubuntu Servers', level: 88 },
        { name: 'CI/CD', level: 78 },
      ],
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
          Technical Expertise
        </h2>
        <div className="w-16 h-1 bg-gold mb-4"></div>
        <p className="text-ink/80 leading-relaxed">
          A comprehensive toolkit built through hands-on experience and continuous learning
        </p>
      </motion.div>

      <div className="grid gap-6">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            variants={itemVariants}
            className="bg-parchment/30 rounded-lg p-6 border border-accent/10"
          >
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-3">{category.icon}</span>
              <h3 className="text-xl font-semibold text-accent">
                {category.title}
              </h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  className="relative"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-ink font-medium">{skill.name}</span>
                    <span className="text-accent text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-accent/20 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-accent to-gold h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ 
                        duration: 1, 
                        delay: (categoryIndex * 0.2) + (skillIndex * 0.1) 
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemVariants} className="mt-8">
        <div className="bg-accent/10 rounded-lg p-6 border-l-4 border-accent">
          <h3 className="text-lg font-semibold text-accent mb-3">
            🌱 Always Learning
          </h3>
          <p className="text-ink/80 leading-relaxed">
            Technology evolves rapidly, and so do I. I'm constantly exploring new 
            frameworks, tools, and methodologies to stay at the cutting edge of 
            software development and ensure I can deliver the best solutions.
          </p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mt-6">
        <div className="grid md:grid-cols-3 gap-4 text-center">
          <div className="bg-parchment/50 p-4 rounded-lg">
            <h4 className="font-semibold text-accent mb-2">Languages</h4>
            <p className="text-sm text-ink/70">
              Python, JavaScript, TypeScript, Java, SQL
            </p>
          </div>
          <div className="bg-parchment/50 p-4 rounded-lg">
            <h4 className="font-semibold text-accent mb-2">Tools</h4>
            <p className="text-sm text-ink/70">
              Git, VS Code, Postman, Figma, Linux
            </p>
          </div>
          <div className="bg-parchment/50 p-4 rounded-lg">
            <h4 className="font-semibold text-accent mb-2">Methodologies</h4>
            <p className="text-sm text-ink/70">
              Agile, TDD, RESTful APIs, Microservices
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
