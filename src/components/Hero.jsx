import React from 'react'
import './Hero.css'

const Hero = () => {
  const skillIcons = [
    { id: 'figma1', image: 'images/Tailwindcss.png', class: 'icon-figma' },
    { id: 'js', image: 'images/JS.png', class: 'icon-js' },
    { id: 'css', image: 'images/CSS.png', class: 'icon-css' },
    { id: 'html', image: 'images/HTML.png', class: 'icon-html' },
    { id: 'figma2', image: 'images/Figma.png', class: 'icon-figma2' },
    { id: 'react', image: 'images/React.png', class: 'icon-react' },
    { id: 'wordpress', image: 'images/Wordpress.png', class: 'icon-wordpress' },
    { id: 'bootstrap', image: 'images/Bootstrap.png', class: 'icon-bootstrap' },
    // { id: 'firebase', image: 'images/firebase.png', class: 'icon-firebase' },
  ]

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="hero-title">Trịnh Anh Phụng</h1>
            <p className="hero-subtitle">FrontEnd Web Developer & WordPress Expert</p>
            <p className="hero-intro">
          Mình ở đây để giúp bạn biến những ý tưởng ấp ủ thành những sản phẩm số thực sự mượt mà và đẹp mắt. Không chỉ là website chuẩn thiết kế giao diện người dùng dễ sử dụng mà mình sẽ cùng bạn nâng tầm thương hiệu và thu hút khách hàng hiệu quả trên mọi thiết bị. Cùng mình bắt đầu nhé!   
           </p>
            <button className="hero-btn">Hãy bắt đầu xem những dự án mình đã tận như thế nào nhé!</button>
          </div>

          <div className="hero-right">
            <div className="profile-wrapper">
              <div className="profile-circle">
                <img
                  src="images/TrinhAnhPhung-Ava.jpg"
                  alt="Profile"
                />
              </div>

              <div className="floating-icons">
                {skillIcons.map(skill => (
                  <div key={skill.id} className={`icon-item ${skill.class}`}>
                    <img src={skill.image} alt={skill.id} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
