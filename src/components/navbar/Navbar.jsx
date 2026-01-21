import React, { useEffect, useState } from 'react'
import { FiMenu,FiX } from 'react-icons/fi'
import { FaGithub,FaLinkedin } from 'react-icons/fa'
function Navbar() {
  const [isopen,setIsOpen]=useState(false);
  const [isscrolled,setisscrolled]=useState(false);
  const [activeSection, setActiveSection] = useState("");

  //check scroll and navbar bg change
  useEffect(() => {
    const handleScroll = () => {
      setisscrolled(window.scrollY > 50);
    }
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  //smooth scroll to section
  const handleMenuItem=(id)=>{
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
    setActiveSection(id);
    setIsOpen(false);
  }

  const menuItems = [
    { id: "about", label: "About" },
    {id:"skills", label:"Skills"},
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" }
  ]
  return (
    <nav className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] large:px-[20vw]
      ${isscrolled ? "bg-black/60 bg-opacity-40 backdrop-blur-md shadow-md": 'bg-transparent'}`}>
      <div className='text-white py-5 flex justify-between items-center'>
<div className='text-lg font-bold font-mono cursor-pointer'>
  <span className='text-white'>Anuj</span>
  <span className='text-sky-400 mx-1'>//</span>
  <span className='text-white'>Kumar</span>
</div>
        <ul className='hidden md:flex space-x-8 text-gray-300'>
          {menuItems.map((item) => (
            <li key={item.id} className={`cursor-pointer hover:text-sky-500 ${activeSection === item.id ? 'text-sky-500' : 'text-gray-300'}`}>
              <button onClick={()=>handleMenuItem(item.id)}>
                {item.label}</button>
            </li>
          ))}
        </ul>

        {/* social links */}
        <div className='hidden md:flex'>
          <a href="https://github.com/AnujKumar123" target='_blank' rel='noopener noprefer' className="text-white  hover:text-sky-500 mr-4">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/anuj-kumar-790b50251/" target='_blank' rel='noopener noprefer' className="text-white hover:text-sky-500">
            <FaLinkedin size={20} />
          </a>
        </div>
        {/* mobile menu button */}
        <div className='md:hidden'>
          {isopen ?
          <FiX size={25} className='text-sky-500 cursor-pointer' onClick={() => setIsOpen(false)} />
          :
          <FiMenu size={25} className='text-sky-500 cursor-pointer' onClick={() => setIsOpen(true)} />}
        </div>
      </div>
      {/*mobile menu items*/}
      {isopen && (
        <div className='absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] backdrop-filter bg-opacity-50 backdrop-blur-lg rounded-lg shadow-lg'>
          <ul className='flex flex-col items-center space-y-4 py-4  text-gray-300'>
            {menuItems.map((item) => (
              <li key={item.id} className={`cursor-pointer hover-text-white ${activeSection === item.id ? 'text-sky-500' : 'text-gray-300'}`}>
                <button onClick={()=>handleMenuItem(item.id)}>{item.label}</button>
              </li>
            ))}
            <div className='flex space-x-4'>
               <a href="https://github.com/AnujKumar123" target='_blank' rel='noopener noprefer' className="text-gray-500 hover:text-white mr-4">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/anuj-kumar-790b50251/" target='_blank' rel='noopener noprefer' className="text-gray-500 hover:text-white">
            <FaLinkedin size={20} />
          </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar