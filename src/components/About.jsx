import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Về mình</h2>
        <p className="section-desc">
       Chào bạn! Mình là lập trình viên Kỹ thuật phần mềm với hơn 2 năm kinh nghiệm thực chiến. Mình chuyên xây dựng website chuẩn SEO và các hệ thống phức tạp, luôn đề cao tính nền tảng và sự chỉn chu trong từng dòng code. Với mình, một website tốt phải vừa đẹp, vừa vận hành mượt mà để giải quyết hiệu quả bài toán của bạn.        </p>
        <button className="btn btn-primary">Hãy cùng hợp tác cùng mình!</button>
      </div>
    </section>
  )
}

export default About
