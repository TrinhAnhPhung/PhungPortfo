import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Về tôi</h2>
        <p className="section-desc">
        Chào bạn! Cảm ơn bạn đã ghé thăm góc nhỏ của mình.

Là một lập trình viên được đào tạo kỹ thuật phần mềm bài bản từ môi trường đại học, mình luôn đề cao tính nền tảng và sự chỉn chu trong từng dòng code. Trong hơn 2 năm qua, mình đã có cơ hội "thực chiến" thiết kế website chuẩn SEO cho nhiều lĩnh vực khác nhau – từ các dự án doanh nghiệp đến những hệ thống phức tạp như mạng xã hội.

Đối với mình, một website tốt không chỉ cần giao diện đẹp mà còn phải vận hành mượt mà và giải quyết đúng bài toán của bạn. Rất nhiều sản phẩm mình tạo ra đã nhận được sự hài lòng tuyệt đối từ khách hàng. Nếu bạn đang tìm một người cộng sự tận tâm để yên tâm giao phó dự án, mình luôn ở đây và sẵn sàng lắng nghe!  
        </p>
        <button className="btn btn-primary">Let's Talk</button>
      </div>
    </section>
  )
}

export default About
