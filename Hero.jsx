import './Hero.css'
import profile from '../assets/profile.jpg'

function Hero() {
  return (
    <section className="hero" id="home">
      <img src={profile} alt="Sakshi Profile" className="profile-img" />
      <div className="hero-text">
      <h1>Heyy, I'm Sakshi</h1>
      <p> Web developer and Frontend Developement Enthusiast</p>
         <p> HTML | CSS | JavaScript | React</p>
      

      </div>
    </section>
  )
}

export default Hero

