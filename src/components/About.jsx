import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Về tôi</h2>
        <p className="section-desc">
          Chào bạn, tôi là một sinh viên năm cuối chuyên ngành Kỹ thuật Phần mềm tại trường HUFLIT. Với nền tảng kỹ thuật vững chắc và niềm đam mê mãnh liệt dành cho công nghệ, tôi không chỉ xây dựng website mà còn kiến tạo những trải nghiệm số tối ưu và hiệu quả.
        </p>
        <button className="btn btn-primary">Let's Talk</button>
      </div>
    </section>
  )
}

export default About
