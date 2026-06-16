import './Bezportfolio.css'
import Bezawit from '../assets/bez1.jpg'
function Portfolio(){
    return(
        <>
        <title>Bezawit | Portfolio</title>

  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>

  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet"></link>
        <nav>

    <div class="logo">Bezawit.</div>

    <ul>
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>

  </nav>

 

  <section class="hero" id="home">

    <div class="hero-text">

      <h3>Hello, I'm</h3>

      <h1>Bezawit Abere</h1>

      <p>
        A recent Computer Science graduate and front-end developer focused on creating modern, responsive, and user-friendly websites with clean design and smooth user experience.
      </p>

      <div class="buttons">

        <a href="#projects" class="btn btn-primary">View Projects</a>

        <a href="#contact" class="btn btn-secondary">Contact Me</a>

      </div>

    </div>

    <div class="hero-image">

      <img src={Bezawit} alt="profile"/>
      
    </div>

  </section>

  

  <section id="about">

    <h2 class="section-title">About Me</h2>

    <div class="about-container">

      <div class="about-box">

        <p>
          I am a recent Computer Science graduate and learning modern web development technologies. I enjoy building beautiful websites and improving my front-end development skills every day.
        </p>

      </div>

      <div class="about-box">

        <p>
          My goal is to become a professional software engineer and create creative digital experiences that are both visually attractive and easy to use.
        </p>

      </div>

    </div>

  </section>

  

  <section id="skills">

    <h2 class="section-title">My Skills</h2>

    <div class="skills-container">

      <div class="skill">
        <h3>HTML</h3>
      </div>
      <div class="skill">
        <h3>CSS</h3>
      </div>

      <div class="skill">
        <h3>JavaScript</h3>
      </div>

      <div class="skill">
        <h3>Responsive Design</h3>
      </div>

      <div class="skill">
        <h3>UI Design</h3>
      </div>

      

    </div>

  </section>



  <section id="projects">

    <h2 class="section-title">Projects</h2>

    <div class="projects-container">

      <div class="project">

        <img src="e_commerce.png" alt="project"/>

        <div class="project-content">

          <h3>E_Commerce Website</h3>

          <p>
            A modern E_Commerce website built using HTML and CSS with professional UI design.
          </p>

          <a href="ecomerce\proex(1)\index.html" class="btn btn-primary">View Project</a>

        </div>

      </div>

      <div class="project">

        <img src="NGO.png" alt="project"/>

        <div class="project-content">

          <h3>NGO Website</h3>

          <p>
            A clean and creative NGO website.
          </p>

          <a href="NGO website1\NGO website1\index.html" class="btn btn-primary">View Project</a>

        </div>

      </div>

      <div class="project">

        <img src="ali.png" alt="project"/>

        <div class="project-content">

          <h3>AliExpress</h3>

          <p>
            AliExpress website with responsive layout.
          </p>

          <a href="AliExpress\AliExpress\Home.html" class="btn btn-primary">View Project</a>

        </div>

      </div>

    </div>

  </section>

  

  <section id="contact">

    <h2 class="section-title">Contact Me</h2>

    <div class="contact-container">

      <p>Email: bezawitabere1@gmail.com</p>

      <p>Phone: +251 985 155 316</p>

      <p>Location: Addis Ababa, Ethiopia</p>

      <div class="socials">

        <a href="https://www.instagram.com/bezawit_abere_?igsh=Yzc2ZW9vOTFlNTlw">IG</a>

        <a href="https://www.tiktok.com/@gods_favorite57?_r=1&_t=ZS-96TXPFHgOs0">TikTok</a>

        <a href="https://www.facebook.com/share/1GiEj1FBzf/">FB</a>

      </div>

    </div>

  </section>

  

  <footer>

    © 2026 Bezawit Abere | All Rights Reserved

  </footer>

        </>
    )
}
export default Portfolio