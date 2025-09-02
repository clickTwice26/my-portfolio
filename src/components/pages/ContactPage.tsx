'use client'

import { motion } from 'framer-motion'

export default function ContactPage() {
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

  const contactMethods = [
    {
      type: 'Email',
      value: 'your_email_here@example.com',
      description: 'Best for detailed discussions and project inquiries',
      icon: '📧',
      action: 'mailto:your_email_here@example.com'
    },
    {
      type: 'GitHub',
      value: 'github.com/your_github_here',
      description: 'Explore my code, contribute to projects, or collaborate',
      icon: '💻',
      action: 'https://github.com/your_github_here'
    },
    {
      type: 'LinkedIn',
      value: 'linkedin.com/in/your_linkedin_here',
      description: 'Professional networking and career opportunities',
      icon: '💼',
      action: 'https://linkedin.com/in/your_linkedin_here'
    },
  ]

  const interests = [
    {
      category: 'Project Collaboration',
      items: ['AI/ML Projects', 'Climate Tech Solutions', 'Full-Stack Development', 'Open Source Contributions'],
      icon: '🤝'
    },
    {
      category: 'Speaking & Events',
      items: ['Tech Conferences', 'Workshops', 'Mentoring Sessions', 'Panel Discussions'],
      icon: '🎤'
    },
    {
      category: 'Opportunities',
      items: ['Full-time Positions', 'Freelance Projects', 'Research Collaborations', 'Startup Ventures'],
      icon: '🚀'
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
          Let's Connect
        </h2>
        <div className="w-16 h-1 bg-gold mb-4"></div>
        <p className="text-ink/80 leading-relaxed">
          I'm always excited to connect with fellow developers, innovators, and anyone 
          passionate about using technology to make a positive impact in the world.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <h3 className="text-xl font-semibold mb-6 text-accent">
          Get in Touch
        </h3>
        <div className="space-y-4">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.type}
              href={method.action}
              target={method.type !== 'Email' ? '_blank' : undefined}
              rel={method.type !== 'Email' ? 'noopener noreferrer' : undefined}
              variants={itemVariants}
              className="block bg-parchment/30 rounded-lg p-6 border border-accent/10 hover:shadow-lg hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="flex items-start">
                <span className="text-3xl mr-4 group-hover:scale-110 transition-transform duration-300">
                  {method.icon}
                </span>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-accent mb-2 group-hover:text-accent/80">
                    {method.type}
                  </h4>
                  <p className="text-accent/80 font-mono text-sm mb-2 break-all">
                    {method.value}
                  </p>
                  <p className="text-ink/70 text-sm leading-relaxed">
                    {method.description}
                  </p>
                </div>
                <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <h3 className="text-xl font-semibold mb-6 text-accent">
          What I'm Looking For
        </h3>
        <div className="grid gap-6">
          {interests.map((interest, index) => (
            <motion.div
              key={interest.category}
              variants={itemVariants}
              className="bg-parchment/50 rounded-lg p-6 border border-accent/10"
            >
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">{interest.icon}</span>
                <h4 className="text-lg font-semibold text-accent">
                  {interest.category}
                </h4>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {interest.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></span>
                    <span className="text-ink/80 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <div className="bg-accent/10 rounded-lg p-6 border-l-4 border-accent">
          <h3 className="text-lg font-semibold text-accent mb-3">
            🌍 Remote-Friendly & Global Mindset
          </h3>
          <p className="text-ink/80 leading-relaxed mb-4">
            Based in Bangladesh but working globally. I'm experienced with remote collaboration 
            and comfortable working across different time zones. Whether you're looking for 
            immediate availability or long-term partnership, I'm flexible and adaptable.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="text-xl mb-2">🕐</div>
              <h4 className="font-semibold text-accent text-sm">Flexible Hours</h4>
              <p className="text-xs text-ink/70">Adaptable to your timezone</p>
            </div>
            <div className="text-center">
              <div className="text-xl mb-2">💬</div>
              <h4 className="font-semibold text-accent text-sm">Clear Communication</h4>
              <p className="text-xs text-ink/70">Regular updates & transparency</p>
            </div>
            <div className="text-center">
              <div className="text-xl mb-2">🎯</div>
              <h4 className="font-semibold text-accent text-sm">Results-Oriented</h4>
              <p className="text-xs text-ink/70">Focused on delivering value</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="text-center">
        <div className="inline-block p-6 bg-accent/5 rounded-lg border border-accent/20">
          <h3 className="text-lg font-semibold text-accent mb-3">
            Ready to Start Something Great?
          </h3>
          <p className="text-ink/80 leading-relaxed mb-4">
            Whether you have a specific project in mind or just want to chat about 
            technology and innovation, I'd love to hear from you. Let's build something 
            meaningful together.
          </p>
          <div className="text-accent font-semibold italic">
            "The best time to plant a tree was 20 years ago. The second best time is now."
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mt-8 text-center">
        <p className="text-sm text-ink/60 font-book italic">
          Note: Please replace the placeholder contact information above with your actual details
        </p>
      </motion.div>
    </motion.div>
  )
}
