import React from 'react'
import profilepic from '../assets/profilePic.webp'
import { HERO_CONTENT } from '../constants'
import { motion } from 'framer-motion'
const containerVariants = {
    hidden: {opacity:0, x:-100},
    visible:{
        opacity:1,
        x:0,
        transition: {
            duration: 0.5,
            staggerChildren:0.5,
        }
    }
}

const childVariants = {
    hidden: {opacity:0,x:-100},
    visible:{
        opacity:1,
        x:0,
        transition:{
            duration:0.5
        }
    }
}
function Hero() {
  return (
    <div className='pb-4 lg:mb-36'>
        <div className='flex flex-wrap lg:flex-row-reverse'>
            <div className='w-full lg:w-1/2'>
                <div className='flex justify-center lg:p-8'>
                    <motion.img src={profilepic} alt="Jerry Image" className='w-96 h-96 object-cover shadow-2xl hover:grayscale-0  transition-all duration-500 ease-in-out transform rounded-full'
                    initial={{x:100,opacity:0}}
                    animate={{x:0,opacity:1}}
                    />
                </div>
            </div>
            <div className='w-full lg:w-1/2'>
                <motion.div className='flex flex-col items-center lg:items-start mt-10'
                initial="hidden"
                animate="visible"
                variants={containerVariants}>
                    <motion.h2 variants={childVariants} className='pb-2 text-4xl tracking-tighter lg:text-8xl'>Jerry Vincent</motion.h2>
                    <motion.span variants={childVariants} className='bg-gradient-to-r from-stone-300 to-stone-600 bg-clip-text text-3xl tracking-tight text-transparent'>Junior Full-Stack Software Engineer | TypeScript · React · Node.js · Java / Spring Boot</motion.span>
                    <motion.p variants={childVariants} className='my-2 max-w-lg py-6 text-xl leading-relaxed tracking-tighter'>{HERO_CONTENT}</motion.p>
                    <motion.a variants={childVariants} href="/JerryVincent_CV.pdf" target='_blank' rel='noopener noreferrer' download={true} className='bg-white rounded-full p-4 text-sm text-stone-800 mb-10'>
                    Download Resume</motion.a>
                </motion.div>
            </div>
        </div>
    </div>
  )
}

export default Hero