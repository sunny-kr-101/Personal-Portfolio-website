import React from 'react'
import { motion } from 'framer-motion'
import { FlipWords } from './FlipWord'

function HeroText() {
  return (
    <div className='z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text'>
      {/* Desktop */}
      <div className='flex-col hidden md:flex c-space'>
        <motion.h1
          className='text-4xl font-medium'
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hi I'm SUNNY
        </motion.h1>

        <div className='flex flex-col items-start'>
          <motion.p
            className='text-5xl font-medium text-neutral-300'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1}}
          >
            A Developer <br /> Dedicated to Crafting
          </motion.p>

          < motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <FlipWords
              words={["Secure", "Modern", "Scalable", "Production -Grade"]}
              className='text-7xl font-black text-white'
            />
          </motion.div>

          <motion.p
            className='text-4xl font-medium text-neutral-300'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Web Solutions
          </motion.p>
        </div>
      </div>

      {/* Mobile */}
      <div className='flex-col space-y-6 md:hidden'>
        <motion.p
          className='text-4xl font-medium'
          initial={{ opacity: 0 , x:-50 }}
          animate={{ opacity: 1,  x:0}}
          transition={{ duration: 0.4 }}
        >
          Hi I'm Sunny
        </motion.p>
        <div>
          <motion.p
            className='text-5xl font-black text-neutral-300'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Building
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8}}
          >
            <FlipWords
              words={["Secure", "Modern", "Scalable", ]}
              className='font-bold text-white text-7xl'
            />
          </motion.div>
          <motion.p
            className='text-4xl font-black text-neutral-300'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 ,duration: 1}}
          >
            Web Applications
          </motion.p>
        </div>
      </div>
    </div>
  )
}

export default HeroText
