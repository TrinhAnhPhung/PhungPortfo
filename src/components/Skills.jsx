import React from 'react'
import { FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaWordpress } from 'react-icons/fa'
import './Skills.css'
import figmaImage from '/images/Figma.png'
import wordpressImage from '/images/Wordpress.png'
const Skills = () => {
  const skillsData = [
    { name: 'Html', percentage: 95 },
    { name: 'Css3', percentage: 95 },
    { name: 'JavaScript', percentage: 88 },
    { name: 'jQuery', percentage: 85 },
    { name: 'Bootstrap', percentage: 90 },
    { name: 'WordPress & eCommerce', percentage: 95 },
    { name: 'Email Marketing', percentage: 85 },
    { name: 'React', percentage: 80 },
  ]

 const skillIcons = [
  FaHtml5,
  FaCss3Alt,
  figmaImage,
  FaBootstrap,
  null,  // jQuery không có icon
  wordpressImage,
  FaReact,
]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">
          Là một <span className="highlight">Front End Developer</span> tôi giỏi sử dụng:
        </h2>

        <div className="skills-wrapper">
          <div className="skills-icons">
            {skillIcons.map((Icon, idx) => (
              <div key={idx} className="skill-icon">
                {typeof Icon === 'string' || (Icon && Icon.src) ? (
                  <img src={Icon} alt="skill-icon" className="skill-image" />
                ) : Icon ? (
                  <Icon />
                ) : (
                  ''
                )}
              </div>
            ))}
          </div>

          <div className="skills-bars">
            {skillsData.map((skill, idx) => (
              <div key={idx} className="skill-item">
                <div className="skill-label">
                  <span>{skill.name}</span>
                  <span className="percentage">{skill.percentage}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
