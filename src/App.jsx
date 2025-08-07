import React from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
function App() {
  return (
    <div className='container mx-auto max-w-7xl'>
    {/* navbar
    hero 
    about
    projects
    experience
    testionials
    constact
    footer
   */}
<Navbar/>
<Hero/>
<About/>
<Projects/>
<Contact/>
<Footer/>




    </div>
  )
}

export default App
