
import React from 'react'
import { useScroll, motion, useTransform, useSpring } from 'motion/react'

function ParallelxBackground() {
    
    const { scrollYProgress } = useScroll();
    const x = useSpring(scrollYProgress, { damping: 40,  });
    const mountain3y = useTransform(x, [0, 0.5], ['0%', '80%']);
    const planet = useTransform(x, [0, 0.5], ['0%', '-20%']);

    const mountain2y = useTransform(x, [0, 0.5], ['0%', '30%']);

    const mountain1y = useTransform(x, [0, 0.5], ['0%', '0%']);

    return (
        <section className='absolute inset-0 bg-black/40'>
            <div className=' relative h-screen overflow-y-hidden'>


                {/* // Background layers */}
                <div className='absolute  inset-0 w-full h-screen -z-50'
                    style={{ backgroundImage: "url(/assets/sky.jpg)", backgroundSize: 'cover', backgroundPosition: 'bottom' }} ></div>


                {/* //moution layer3 */}

                <motion.div className=' absolute inset-0 -z-40'
                    style={{ y: mountain3y, backgroundImage: "url(/assets/mountain-3.png)", backgroundSize: 'cover', backgroundPosition: 'bottom' }}>
                </motion.div>

                {/* //planet */}

                <motion.div className=' absolute inset-0 -z-30'
                    style={{ x: planet, backgroundImage: "url(/assets/planets.png)", backgroundSize: 'cover', backgroundPosition: 'bottom' }}>
                </motion.div>

                {/* //mautation layer2 */}

                <motion.div className=' absolute inset-0 -z-20'
                    style={{ y: mountain2y, backgroundImage: "url(/assets/mountain-2.png)", backgroundSize: 'cover', backgroundPosition: 'bottom' }}>
                </motion.div>

                {/* //mautation layer1   */}

                <motion.div className=' absolute inset-0  -z-10'
                    style={{ y: mountain1y, backgroundImage: "url(/assets/mountain-1.png)", backgroundSize: 'cover', backgroundPosition: 'bottom' }}>
                </motion.div>

            </div>
        </section>
    )
}

export default ParallelxBackground
