import React from 'react'
import { FaGoogle, FaStar, FaThumbsUp, FaShare } from 'react-icons/fa'
import './Reviews.css'

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Tanvir Hossain',
      reviews: 5,
      photos: 2,
      rating: 5,
      timeAgo: 'a month ago',
      text: 'Farzan Bithi is a very remarkable individual and a highly accomplished wordpress developer.',
      image: 'https://via.placeholder.com/50',
    },
    {
      id: 2,
      name: 'SHAKTI KUMER SHAHA',
      reviews: 5,
      rating: 5,
      timeAgo: 'a month ago',
      text: 'Very Professional & Provided Great Service.',
      image: 'https://via.placeholder.com/50',
    },
  ]

  return (
    <section id="reviews" className="reviews">
      <div className="container">
        <button className="btn btn-primary view-all-btn">View All</button>

        <h2 className="section-title">
          Client & <span className="highlight">Reviews</span>
        </h2>

        <div className="reviews-wrapper">
          <div className="google-review">
            <div className="google-logo">
              <FaGoogle />
            </div>
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <h4>EXCELLENT</h4>
            <p>BASED ON SOME REVIEWS</p>
          </div>

          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="reviewer-info">
                <img src={review.image} alt={review.name} />
                <div>
                  <h5>{review.name}</h5>
                  <p className="review-meta">
                    {review.reviews} reviews {review.photos ? `${review.photos} photos` : ''}
                  </p>
                </div>
                <span className="menu-dots">⋮</span>
              </div>
              <div className="stars">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="review-time">{review.timeAgo}</p>
              <p className="review-text">{review.text}</p>
              <div className="review-actions">
                <button>
                  <FaThumbsUp />
                </button>
                <button>
                  <FaShare />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
