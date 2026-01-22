import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import Anujresume from '../../assets/Anujresume.pdf'
import Profilepicture from '../../assets/Profilepicture.png'
import Tilt from 'react-parallax-tilt'
function About() {
  return (
    <section id='about' className='py-4 px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32'>
      <div className='flex flex-col-reverse md:flex-row justify-between items-center'>
        {/*left side*/}
        <div className='md:w-1/2 text-center md:text-left mt-8 md:mt-0'>
        {/*greeting*/}
        <h1 className='text-3xl text-white sm:text-5xl md:text-6xl font-bold mb-2 leading-tight'>
          Hi, I am
        </h1>
        {/*name*/}
        <h1 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight'>
          Anuj Kumar</h1>
        {/*skills heading with typing effect*/}
        <h3 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-4  text-sky-400 leading-tight'>
          <span className='text-white'>I am a </span>
             <Typewriter
                words={['Web Developer', 'Frontend Developer', 'React Developer']}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1500}
              />
        </h3>
        {/*About me*/}
        <p className='text-base text-gray-400 sm:text-lg md:text-lg mt-8 leading-relaxed'> 
          I am a Frontend Developer with 1+ year of experience building responsive web applications. I focus on clean UI, performance, and maintainable code. I am currently learning backend development and the MERN stack to expand my full-stack skills.
        </p>
        {/*Resume button  */}

        <a href={Anujresume} download>
          <button className='mt-6 px-6 py-3 bg-sky-500  text-white rounded-lg hover:bg-sky-700 transition-colors duration-300'>
            Download Resume     
          </button>
        </a>
        </div>
        {/*right side - image*/}
        <div className='md:w-1/2 flex justify-center md:justify-end'>
          <Tilt className='w-64 h-64 md:w-80 md:h-80'
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1000}
            transitionSpeed={1000}
            scale={1.05}
            gyroscope={true}
          >
          <img
            src={Profilepicture}
            alt="Anuj Kumar"
            className='w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-sky-400'
          />
          </Tilt>
        </div>
      </div>
    </section>
  )
}

export default About