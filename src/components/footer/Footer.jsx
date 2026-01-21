import React from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

function Footer() {

  const handleScroll = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      
      <div className="text-center">
        <h2 className="text-xl text-sky-400 font-semibold">
          Anuj Kumar
        </h2>
      </div>

      {/* Navigation */}
      <nav className="flex flex-wrap justify-center gap-4 mt-4">
        {[
          { name: "About", id: "about" },
          { name: "Skills", id: "skills" },
          { name: "Education", id: "education" },
          { name: "Contact", id: "contact" }
        ].map((item, index) => (
          <button
            key={index}
            onClick={() => handleScroll(item.id)}
            className="hover:text-sky-400 text-sm sm:text-base"
          >
            {item.name}
          </button>
        ))}
      </nav>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 mt-6">
        {[
          { icon: <FaGithub />, link: "https://github.com/Anuj-codee" },
          { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/anuj-codeee/" }
        ].map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="social link"
            className="text-xl hover:text-sky-400 transition-transform hover:scale-110"
          >
            {item.icon}
          </a>
        ))}
      </div>

      <p className="text-sm text-gray-500 text-center mt-6">
        © {new Date().getFullYear()} Anuj Kumar. All rights reserved.
      </p>

    </footer>
  )
}

export default Footer
