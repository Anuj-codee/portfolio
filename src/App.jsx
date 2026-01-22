import React from 'react'
import Navbar from './components/navbar/Navbar.jsx'
import About from './components/about/About.jsx'
import Work from './components/work/Work.jsx'
import Contact from './components/contact/Contact.jsx'
import Footer from './components/footer/Footer.jsx'
import Experience from './components/experience/Experience.jsx'
import './App.css'
import Blurblob from './Blurblob.jsx'
import Skills from './components/skills/Skills.jsx'
import Education from './components/education/Education.jsx'

function App() {


return (
  <>

    <div className=" bg-black">
      <Blurblob position={{top:'35%',left:'20%'}} size={{width:'30%',height:'40%'}}></Blurblob>
   
      <div className="absolute inset-0 z-0 h-full w-full bg-transparent bg-[radial-gradient(#ffffff33_1px,transparent_1px)] bg-size-[20px_20px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Content */}
      <div className="relative pt-20 ">
        <Navbar />
        <About />
        <Skills />
        {/* <Work />*/}
        <Education /> 
        <Contact />
        <Footer />
      </div>
    </div>
  </>
);
}

export default App
