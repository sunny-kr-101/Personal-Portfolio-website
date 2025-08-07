import { section } from 'framer-motion/client'
import React, { useRef } from 'react'
import Card from '../components/Card'
import Globe from '../components/Globe';
import CopyEmailButton from '../components/CopyEmailButton';
import FrameWorks from '../components/FrameWorks';
const About = () => {
  const grid2container = useRef();
  return (
  <section className='c-space section-spacing'>
 <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="assets/coding-pov.png"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <p className="headtext"> I'm Sunny</p>
            <p className="subtext  ">
              Over the last 3 years, I developed my frontend and backend dev
              skills to deliver dynamic and secure  software and web applications.
              I've built and maintained a wide range of projects—from visually compelling user interfaces to robust, scalable backend systems
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-evets-none -bottom-5 h-2 sm:h-1/2 bg-gradient-to-t from-indigo" />
        </div>

    {/* grid2 */}
    <div className='grid-default-color grid-2'>
        <div className='flex items-center justify-center w-full h-full'  ref={grid2container}>
         
            <p className='flex items-end text-6xl text-gray-500'>CODE IS CRAFT</p>
            <Card containerRef={grid2container} style={{rotate:"75deg " ,top:"30%",left:"20%"}} text={"GRASP"}/>
            <Card containerRef={grid2container}  style={{rotate:"55deg " ,top:"25%",left:"70%"}}text={"SOLID"}/>
            <Card containerRef={grid2container} style={{rotate:"5deg " ,top:"50%",left:"5%"}}text={"Design pattern"}/>
              <Card containerRef={grid2container} style={{rotate:"0deg " ,top:"60%",left:"45%"}}text={"Design Principal"}/>

            <Card containerRef={grid2container} style={{rotate:"20deg " ,top:"70%",left:"70%"}} image="assets/logos/react.svg"/>
            <Card  containerRef={grid2container} style={{rotate:"0deg " ,top:"10%",left:"40%",borderRadius:"50px"}} image="assets/logos/javascript.svg"/>
            <Card  containerRef={grid2container}  style={{rotate:"0deg " ,top:"20%",left:"5%"}} image="assets/logos/threejs.svg"/>
            <Card  containerRef={grid2container} style={{rotate:"0deg " ,top:"80%",left:"10%"}} image="assets/logos/github.svg"/>
            <Card  containerRef={grid2container}style={{rotate:"5deg " ,top:"30%",right:"20%"}}text={"SECURE"}/>
        </div>
    </div>
    {/* grid3 */}
    <div className='grid-black-color grid-3'>
      <div className='z-10 w-[50%]'>
        <p className='headtext'>Time Zone</p>
      <p className='subtext'>I am open to work remote Worldwide</p>
      </div>
      <figure className='absolute left-[30%] top-[10%]'>
        <Globe/>
      </figure>
  
    </div>
   
    {/* grid4 */}
    <div className='grid-special-color grid-4'>


      <div className='flex flex-col items-center justify-center gap-4 size-full'>
        <div className='text-centre headtext'>
         <p> Do you want to work with me?</p>
         <CopyEmailButton/>
        </div>
      </div>
    </div>
    {/* grid5 */}
    <div className='relative grid-default-color grid-5'>
  <div className='relative w-full h-full' >
    
    {/* Background text */}
    <p className='absolute text-6xl text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15 whitespace-nowrap pointer-events-none z-0'>
      MY SKILLS
    </p>

    {/* Foreground component */}
    <div className='relative z-10'>
      <FrameWorks />
    </div>
    
  </div>
</div>   
</div>


  </section>
  )
}

export default About
