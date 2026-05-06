import React, { useState } from 'react'
import './Portfolio.css'

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const portfolioItems = [
    { id: 1, category: 'wordpress', image: 'https://via.placeholder.com/400x300/4a5568/00d4ff?text=WordPress+Project' },
    { id: 2, category: 'ecommerce', image: 'https://via.placeholder.com/400x300/667eea/00d4ff?text=Ecommerce+Site' },
    { id: 3, category: 'coding', image: 'https://via.placeholder.com/400x300/764ba2/00d4ff?text=Coding+Project' },
    { id: 4, category: 'wordpress', image: 'https://via.placeholder.com/400x300/f093fb/00d4ff?text=WordPress+Site' },
     ]

  const filteredItems =
    activeFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter(item => item.category === activeFilter)

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2 className="section-title">
          Portfolio <span className="highlight">Showcase</span>
        </h2>

        <div className="portfolio-filters">
          <button
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            ALL
          </button>
          <button
            className={`filter-btn ${activeFilter === 'wordpress' ? 'active' : ''}`}
            onClick={() => setActiveFilter('wordpress')}
          >
            WORDPRESS
          </button>
          <button
            className={`filter-btn ${activeFilter === 'ecommerce' ? 'active' : ''}`}
            onClick={() => setActiveFilter('ecommerce')}
          >
            ECOMMERCE
          </button>
          <button
            className={`filter-btn ${activeFilter === 'coding' ? 'active' : ''}`}
            onClick={() => setActiveFilter('coding')}
          >
            CODING
          </button>
        </div>

        <div className="portfolio-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="portfolio-item">
              <img src={item.image} alt="Project" />
            </div>
          ))}
        </div>

        <button className="btn btn-primary view-all-btn">View All</button>
      </div>
    </section>
  )
}

export default Portfolio
