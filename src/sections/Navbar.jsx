import React, { useState } from 'react'
import { motion } from 'framer-motion'
function Navigation() {
    return (
        <ul className='nav-ul'>
            <li className="nav-li">
                <a href="#home" className='nav-link '>Home</a>
            </li>
            <li className="nav-li">
                <a href="#about" className='nav-link'>About</a>
            </li>
            <li className="nav-li">
                <a href="#work" className='nav-link'>Work</a>
            </li>
            <li className="nav-li">
                <a href="#contact" className='nav-link'>contact</a>
            </li>

        </ul>
    )
}
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className='fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary/40'>
            <div className='mx-auto c-space max-w-7xl'>
                <div className='flex items-center justify-between p-2 sm:py-0'>
                    <a href="/" className='text-xl font-black tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-500 to-orange-600 drop-shadow-lg'>sunny</a>
                    <button onClick={() => setIsOpen(!isOpen)} className='flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden'>
                        <img src={isOpen ? "assets/close.svg" : "assets/menu.svg"} alt="toggle" className='w-6 h-6' />
                    </button>
                    <nav className='hidden sm:flex'>
                        < Navigation />
                    </nav>
                </div>
            </div>
            {isOpen && (< motion.div className=' block overflow-hidden text-center sm:hidden' initial={{ opacity: 0, x: -20}} animate={{ opacity: 2, x: 0 }} style={{ maxHeight:"100vh"  }} transition={{ duration: 1 }}>
                <nav className='pb-5'><Navigation /></nav>
            </motion.div>)}
        </div>
    )
}
