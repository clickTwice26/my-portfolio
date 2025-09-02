'use client'

import { motion } from 'framer-motion'

interface BookCoverProps {
  onOpen: () => void
}

export default function BookCover({ onOpen }: BookCoverProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 1.1, opacity: 0, rotateY: -15 }}
      transition={{ duration: 0.8 }}
      className="w-80 h-96 md:w-96 md:h-[28rem] relative cursor-pointer group"
      onClick={onOpen}
    >
      {/* Book cover with shadow */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 rounded-lg book-shadow transform group-hover:scale-105 transition-transform duration-300">
        {/* Book spine shadow */}
        <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-amber-950 to-amber-900 rounded-l-lg"></div>
        
        {/* Decorative border */}
        <div className="absolute inset-4 border-2 border-gold rounded border-opacity-60">
          <div className="absolute inset-2 border border-gold rounded border-opacity-40">
            
            {/* Title area */}
            <div className="flex flex-col items-center justify-center h-full text-center p-6">
              {/* Ornamental top */}
              <div className="mb-6">
                <div className="w-16 h-px bg-gold mb-2"></div>
                <div className="w-8 h-px bg-gold"></div>
              </div>
              
              {/* Main title */}
              <h1 className="font-book text-2xl md:text-3xl font-semibold text-gold mb-4 leading-tight">
                The Story of
              </h1>
              <h2 className="font-book text-3xl md:text-4xl font-bold text-gold mb-6 tracking-wide">
                asd
              </h2>
              
              {/* Subtitle */}
              <p className="font-book text-lg text-gold opacity-80 mb-8 italic">
                A Digital Portfolio
              </p>
              
              {/* Ornamental bottom */}
              <div className="mt-auto">
                <div className="w-8 h-px bg-gold mb-2"></div>
                <div className="w-16 h-px bg-gold"></div>
              </div>
              
              {/* Click instruction */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-gold text-sm font-light"
                >
                  Click to open
                </motion.p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Texture overlay */}
        <div className="absolute inset-0 bg-paper-texture opacity-10 rounded-lg"></div>
      </div>
      
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300 blur-xl"></div>
    </motion.div>
  )
}
