import React, { useState, useEffect } from 'react'
import './Statistics.css'

const Statistics = () => {
  const [stats, setStats] = useState([3, 5, 0])
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.5,
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true)
          animateStats()
        }
      })
    }, observerOptions)

    const statsSection = document.querySelector('.statistics')
    if (statsSection) observer.observe(statsSection)

    return () => observer.disconnect()
  }, [animated])

  const animateStats = () => {
    const final = [3, 5, 0]
    let current = [0, 0, 0]

    const interval = setInterval(() => {
      current = current.map((val, idx) => {
        if (val < final[idx]) {
          return val + 1
        }
        return val
      })

      setStats([...current])

      if (current.every((val, idx) => val >= final[idx])) {
        clearInterval(interval)
      }
    }, 100)
  }

  return (
    <section className="statistics">
      <div className="container">
        <div className="stats-box">
          <div className="stat-item">
            <h3>{stats[0]}+</h3>
            <p>Happy Client</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>{stats[1]}+</h3>
            <p>Successful Project</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>{stats[2]}+</h3>
            <p>World Domination</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Statistics
