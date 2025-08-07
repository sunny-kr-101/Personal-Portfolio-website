import { button } from 'framer-motion/client'
import React from 'react'
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
function CopyEmailButton() {
    const [copied, setCopied] = useState(false);
    const email = "emial"
    const copyToClipboard = () => {
        navigator.clipboard.writeText(email)
        setCopied(true);
        setTimeout(() => {
            setCopied(false)
        }, 5000)
    }
    return (
        <motion.button whileHover={{y:-5}} whileTap={{scale:1.08}} onClick={copyToClipboard} className='relative px-1 py-3 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-auto'>
            <AnimatePresence mode="wait">
            {copied ? (
                < motion.p className='flex items-center justify-center gap-2'
                initial={{ opacity: 0 ,y:-10}}
                 animate={{ opacity: 1 ,y:0}}
                 exit={{ opacity: 0 ,y:-10}}
                 transition={{ duration: 0.3 ,ease: "easeInOut" }}
                 >   
                <img src="assets/copy-done.svg" alt="done" className='w-5' />
                Email has copied
            </motion.p>) : (
                <motion.p className='flex items-center justify-center gap-2'
                initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 transition={{ duration: 0.1}}
                 >
                    <img src="assets/copy.svg" alt="copy" className='w-5' />
                    Copy Email Address
                </motion.p>)}
 </AnimatePresence>

        </motion.button>
    )
}

export default CopyEmailButton
