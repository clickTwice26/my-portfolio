'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BookCover from '@/components/BookCover'
import BookPages from '@/components/BookPages'

export default function Home() {
  const [isBookOpen, setIsBookOpen] = useState(false)

  const openBook = () => {
    setIsBookOpen(true)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
      <div className="book-perspective">
        <AnimatePresence mode="wait">
          {!isBookOpen ? (
            <BookCover key="cover" onOpen={openBook} />
          ) : (
            <BookPages key="pages" />
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
