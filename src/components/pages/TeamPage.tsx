'use client'

import { motion } from 'framer-motion'

export default function TeamPage() {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  }

  const collaborations = [
    {
      title: 'NASA Space Apps Challenge',
      year: '2024',
      role: 'Team Member & Developer',
      description: 'Participated in the global hackathon addressing real-world challenges using NASA\'s open data and technologies.',
      impact: 'Developed innovative solutions for space exploration and Earth observation challenges',
      skills: ['Space Technology', 'Data Analysis', 'Team Collaboration', 'Innovation'],
      icon: '🚀'
    },
    {
      title: 'Climate Tech Initiatives',
      year: 'Ongoing',
      role: 'Contributor & Advocate',
      description: 'Actively involved in global climate technology projects, focusing on sustainable solutions and environmental awareness.',
      impact: 'Contributing to open-source climate monitoring and awareness tools',
      skills: ['Environmental Tech', 'Sustainability', 'Open Source', 'Global Impact'],
      icon: '🌍'
    },
    {
      title: 'Open Source Community',
      year: 'Continuous',
      role: 'Active Contributor',
      description: 'Regular contributor to various open-source projects, sharing knowledge and collaborating with developers worldwide.',
      impact: 'Helping build better tools and libraries for the developer community',
      skills: ['Git/GitHub', 'Code Review', 'Documentation', 'Community Building'],
      icon: '💻'
    },
  ]

  const futureGoals = [
    {
      area: 'Climate Technology',
      goal: 'Build a global network of climate tech innovators',
      icon: '🌱'
    },
    {
      area: 'AI for Good',
      goal: 'Develop AI solutions that address social challenges',
      icon: '🤖'
    },
    {
      area: 'Education Tech',
      goal: 'Create accessible learning platforms for underserved communities',
      icon: '📚'
    },
    {
      area: 'Sustainable Development',
      goal: 'Contribute to UN SDGs through technology initiatives',
      icon: '🎯'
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
          Team & Collaborations
        </h2>
        <div className="w-16 h-1 bg-gold mb-4"></div>
        <p className="text-ink/80 leading-relaxed">
          Building meaningful connections and collaborating on projects that make a difference
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <h3 className="text-xl font-semibold mb-6 text-accent">
          Notable Collaborations
        </h3>
        <div className="space-y-6">
          {collaborations.map((collab, index) => (
            <motion.div
              key={collab.title}
              variants={itemVariants}
              className="bg-parchment/30 rounded-lg p-6 border border-accent/10"
            >
              <div className="flex items-start mb-4">
                <span className="text-3xl mr-4">{collab.icon}</span>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-semibold text-accent">
                      {collab.title}
                    </h4>
                    <span className="text-sm text-accent/70 bg-accent/10 px-2 py-1 rounded">
                      {collab.year}
                    </span>
                  </div>
                  <p className="text-accent/80 font-medium mb-2">{collab.role}</p>
                </div>
              </div>
              
              <p className="text-ink/80 leading-relaxed mb-4">
                {collab.description}
              </p>
              
              <div className="mb-4">
                <h5 className="font-semibold text-accent mb-2">Impact:</h5>
                <p className="text-ink/70 text-sm italic">
                  {collab.impact}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {collab.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <h3 className="text-xl font-semibold mb-6 text-accent">
          Future Collaboration Goals
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {futureGoals.map((goal, index) => (
            <motion.div
              key={goal.area}
              variants={itemVariants}
              className="bg-parchment/50 p-4 rounded-lg border border-accent/10 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-3">{goal.icon}</span>
                <h4 className="font-semibold text-accent">{goal.area}</h4>
              </div>
              <p className="text-ink/70 text-sm leading-relaxed">
                {goal.goal}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-6">
        <div className="bg-accent/10 rounded-lg p-6 border-l-4 border-accent">
          <h3 className="text-lg font-semibold text-accent mb-3">
            🤝 Looking to Collaborate?
          </h3>
          <p className="text-ink/80 leading-relaxed mb-4">
            I'm always excited to work with like-minded individuals and organizations 
            who are passionate about using technology to solve real-world problems. 
            Whether it's climate tech, AI for social good, or educational innovation, 
            let's create something meaningful together.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="text-2xl mb-2">🌍</div>
              <h4 className="font-semibold text-accent text-sm">Global Impact</h4>
              <p className="text-xs text-ink/70">Projects that make a difference</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">💡</div>
              <h4 className="font-semibold text-accent text-sm">Innovation</h4>
              <p className="text-xs text-ink/70">Cutting-edge solutions</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">🤲</div>
              <h4 className="font-semibold text-accent text-sm">Open Source</h4>
              <p className="text-xs text-ink/70">Sharing knowledge freely</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="text-center">
        <div className="inline-block p-4 bg-accent/5 rounded-lg border border-accent/20">
          <p className="text-accent font-semibold italic">
            "Collaboration is the key to solving humanity's greatest challenges"
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
