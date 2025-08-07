import React from 'react'
import {motion} from 'framer-motion'
function Card({ style, text, image ,containerRef}){
    return image && !text ? (
        <motion.img src={image} alt="Card" className="absolute w-15 cursor-grab" style={style}  whileHover={{ scale:1.05}}  drag  dragElastic={1} dragConstraints={containerRef}/>
    ) : (
        <motion.div className='absolute  px-1.2 py-2.5 text-xl text-center rounded-full ring ring-gray-700 font-extralight bg-storm w-[10rem]   cursor-grab' style={style} dragElastic={1} dragConstraints={containerRef} whileHover={{ scale:1.05 }} drag >
            {text}
        </motion.div>
    )
}

export default Card
