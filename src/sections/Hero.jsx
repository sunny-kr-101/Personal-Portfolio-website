import { section } from 'motion/react-client'
import React from 'react'
import HeroText from '../components/HeroText'
import ParallelxBackground from '../components/ParallelxBackground'

export default function Hero() {
  return (
    <section className=' flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space'>
        <HeroText/>
        <ParallelxBackground/>
    </section>
  )
}
