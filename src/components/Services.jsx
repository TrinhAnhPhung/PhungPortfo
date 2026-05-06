import React from 'react'
import { FaLaptop, FaShoppingCart } from 'react-icons/fa'
import './Services.css'

const Services = () => {
  const servicesData = [
    {
      id: 1,
      title: 'Landing Page Design',
      price: '$99',
      icon: FaLaptop,
      description:
        'Farzan Bithi Provides You A Responsive Landing,Blog,Simple From,Parallax,Speed Optimized And Social Icons.',
    },
    {
      id: 2,
      title: 'Full Website Creation',
      price: '$199',
      icon: FaLaptop,
      description:
        'Farzan Bithi Provides You Any Type Of Website What You Want. Services:1- 5spaces Custom Mobile Responsive Design,Blog,On-Page SEO Optimized & Speed.',
    },
    {
      id: 3,
      title: 'E-Commerce Website',
      price: '$299',
      icon: FaShoppingCart,
      description:
        'Farzan Bithi Provides You A Professional Ecommrce Website For Your Business. Services:Full Custom Build Ecommerce Website,Unlimited Page & Product,Pro Theme & Plugin,SEO,CDN,Speed & More.',
    },
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">I Provide My Clients With The Following</h2>
        <h3 className="section-subtitle">Valuable Services</h3>
        <p className="section-desc">
          I Always Want To Be Able To Meet The Goals Of My Clients, I Value My Services
          As A Designer Through My Work. You May Like My Services.
        </p>

        <div className="services-grid">
          {servicesData.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <service.icon />
              </div>
              <h4>{service.title}</h4>
              <p className="price">
                Starts From <span>{service.price}</span>
              </p>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
