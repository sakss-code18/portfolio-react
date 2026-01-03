function Contact() {
  return (
    <section id="contact" style={sectionStyle}>
      <h2>Contact Me</h2>

      <p>I’m actively looking for internship opportunities in web development.
        Feel free to reach out!</p>

          <div style={infoStyle}>
        <p><strong>Email:</strong> rathodsakshi1807@gmail.com</p>
        <p><strong>LinkedIn:</strong> linkedin.com/in/sakshi-rathod</p>
        <p><strong>GitHub:</strong> github.com/sakss-code18</p>
      </div>

      <a
        href="/SAKSHI RATHOD Resume.pdf"
        download
        style={resumeBtn}
      >
        Download Resume
      </a>
    </section>
  )
}

const sectionStyle = {
  padding: '80px',
  background: '#36271aff',
  textAlign: 'center'
}

const infoStyle = {
  marginTop: '20px',
  lineHeight: '1.8'
}

const resumeBtn = {
  display: 'inline-block',
  marginTop: '30px',
  padding: '12px 30px',
  background: '#4e4137ff',
  color: '#fff',
  textDecoration: 'none',
  borderRadius: '6px'
}

export default Contact
