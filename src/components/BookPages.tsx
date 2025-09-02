'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AboutPage from '@/components/pages/AboutPage'
import SkillsPage from '@/components/pages/SkillsPage'
import ProjectsPage from '@/components/pages/ProjectsPage'
import TeamPage from '@/components/pages/TeamPage'
import ContactPage from '@/components/pages/ContactPage'

const pages = [
  { id: 'about', component: AboutPage, title: 'About Me' },
  { id: 'skills', component: SkillsPage, title: 'Skills' },
  { id: 'projects', component: ProjectsPage, title: 'Projects' },
  { id: 'team', component: TeamPage, title: 'Team & Collaborations' },
  { id: 'contact', component: ContactPage, title: 'Contact' },
]

export default function BookPages() {
  const [currentPage, setCurrentPage] = useState(0)
  const [direction, setDirection] = useState(0)

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setDirection(1)
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setDirection(-1)
      setCurrentPage(currentPage - 1)
    }
  }

  const goToPage = (pageIndex: number) => {
    setDirection(pageIndex > currentPage ? 1 : -1)
    setCurrentPage(pageIndex)
  }

  const CurrentComponent = pages[currentPage].component

  const pageVariants = {
    enter: (direction: number) => ({
      rotateY: direction > 0 ? 90 : -90,
      opacity: 0,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      rotateY: direction < 0 ? 90 : -90,
      opacity: 0,
    }),
  }

  const pageTransition = {
    type: 'tween',
    duration: 0.6,
    ease: 'easeInOut',
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-4xl mx-auto relative"
    >
      {/* Book Container */}
      <div className="relative bg-paper rounded-lg shadow-book p-8 min-h-[600px] md:min-h-[700px] page-3d">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8 border-b border-accent/20 pb-4">
          <h1 className="text-2xl font-book font-semibold text-ink">
            {pages[currentPage].title}
          </h1>
          <div className="text-sm text-accent font-book">
            Page {currentPage + 1} of {pages.length}
          </div>
        </div>

        {/* Page Content */}
        <div className="relative overflow-hidden min-h-[400px]">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentPage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={pageTransition}
              className="absolute inset-0"
            >
              <CurrentComponent />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-accent/20">
          {/* Previous Page Button */}
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-book transition-all duration-200 ${
              currentPage === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-accent hover:bg-accent/10 hover:text-accent/80'
            }`}
          >
            <span>←</span>
            <span>Previous</span>
          </button>

          {/* Page Indicators */}
          <div className="flex space-x-2">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToPage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentPage
                    ? 'bg-accent'
                    : 'bg-accent/30 hover:bg-accent/50'
                }`}
              />
            ))}
          </div>

          {/* Next Page Button */}
          <button
            onClick={nextPage}
            disabled={currentPage === pages.length - 1}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-book transition-all duration-200 ${
              currentPage === pages.length - 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-accent hover:bg-accent/10 hover:text-accent/80'
            }`}
          >
            <span>Next</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Keyboard Navigation Hint */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-sm text-accent/60 font-book">
          Use ← → arrow keys or click buttons to navigate
        </p>
      </div>
    </motion.div>
  )
}
