import React, { useState, useEffect } from 'react'
import { FaHandSpock } from 'react-icons/fa'
import './Navbar.css'

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('#home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      let current = ''

      sections.forEach(section => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.clientHeight

        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id')
        }
      })

      setActiveLink(`#${current}`)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-wrapper">
          <div className="logo">
            <span>Phung Trinh Dev</span>
          </div>

          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <a
                href="#home"
                className={`nav-link ${activeLink === '#home' ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                Trang chủ
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={`nav-link ${activeLink === '#about' ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                Về mình
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className={`nav-link ${activeLink === '#skills' ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                Công nghệ
              </a>
            </li>
            <li>
              <a
                href="#services"
                className={`nav-link ${activeLink === '#services' ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                Dịch vụ
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                className={`nav-link ${activeLink === '#portfolio' ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                Dự án
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                className={`nav-link ${activeLink === '#reviews' ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                Đánh giá
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={`nav-link ${activeLink === '#contact' ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                Liên hệ
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
