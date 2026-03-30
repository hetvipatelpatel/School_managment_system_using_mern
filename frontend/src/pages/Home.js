import React from "react";
import "./auth.css";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // add your logo
import pic1 from "../assets/pic11.jpg"; // add your logo
import pic2 from "../assets/pic2.jpg"; // add your logo
import pic3 from "../assets/pic3.jpg"; // add your logo
import library from "../assets/library.jpg"; 
import audi from "../assets/audi.jpg"; 
import tran from "../assets/tran.jpg"; 
import fb from "../assets/fb.png"; 
import insta from "../assets/insta.png"; 
import twitter from "../assets/twitter.png"; 

function App() {
  // Scroll to section
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    
    <>
      {/* Navbar */}
      <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} style={{height:'60px',width:'90px'}}  alt="School Logo" />
        <h2>Siksha School</h2>
      </div>

      <ul className="navbar-links">
        <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("footer")}>Contact</button>
      </ul>

      <div className="navbar-auth">
        <Link to="/login" className="btn signup-btn">Login</Link>
        <Link to="/register" className="btn signup-btn">Sign Up</Link>
      </div>
    </nav>
      {/* Home Section */}
      <section id="home" className="section home">
        <div id="demo" class="carousel slide" data-bs-ride="carousel" data-bs-ride-interval="1000">
          
            <div class="carousel-inner ">
                <div class="carousel-item active ">
                    <img src={pic1} alt="" class="img-fluid mx-auto d-block"/>
                </div>
                <div class="carousel-item">
                    <img src={pic2} alt="" class="img-fluid mx-auto d-block"/>
                </div>
                <div class="carousel-item">
                    <img src={pic3} alt="" class="img-fluid mx-auto d-block"/>
                </div>
            </div>
         </div>
        <div className="container ">
          <h1>Welcome to Siksha School</h1>
          <p >
            Siksha School is dedicated to nurturing young minds with values,
            knowledge, and creativity. Established with a vision of excellence,
            we provide holistic education that integrates academics, sports,
            culture, and moral values.
          </p>
          <p >
            Our campus offers world-class infrastructure, experienced teachers,
            and an environment that encourages curiosity and innovation. At
            Siksha, education is not just about academics—it’s about preparing
            students to lead with integrity, confidence, and compassion.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container-fluid about">
        <section className="container text-center mx-auto p-3 mission-vision"></section>
        <h1 className="mb-4">About Siksha School</h1>
        <p>
          At Siksha School, we believe education is the foundation of building
          responsible citizens and leaders of tomorrow. Our mission is to
          provide quality education that combines traditional values with
          modern learning practices.
        </p>
         <h1 className="mb-4 "> Mission & Vison</h1>
        <div className="mission row mx-auto p-5">
        <h2>Our Mission</h2>
        <ul>
          <li>Deliver academic excellence with innovative teaching methods.</li>
          <li>
            Provide equal opportunities for intellectual, emotional, and
            physical growth.
          </li>
          <li>
            Encourage leadership, responsibility, and respect for diversity.
          </li>
          <li>Instill values of honesty, integrity, and service.</li>
        </ul></div>
        <div class="vision row mx-auto p-5">
        <h2>Our Vision</h2>
        <p>
          To be a leading institution that prepares students to excel in life,
          equipped with knowledge, values, and the spirit of innovation. We aim
          to create lifelong learners who contribute positively to society.
        </p></div>

  
        <section className="facilities">
            <h1 className="text-decoration-underline">Our Facilities</h1>
            
              Siksha school is committed to providing students with state-of-the-art facilities, fostering a vibrant learning environment, 
                and ensuring access to cutting-edge resources for academic and personal growth.

            
            <div className="row">

                <div className="facilities-col">
                    <img src={library} alt=""/>
                    <h3>World className Library</h3>
                    <p>Extensive digital & physical library collections with millions of books and journals.</p>
                    <p>24/7 study areas & private research cubicles.</p>
                    <p> Collaborative spaces with AI-powered research tools.</p>
                </div>

 


                <div className="facilities-col">
                    <img src={tran} alt=""/>
                    <h3>Transportation</h3>
                    <p>Daily transportation from nearby cities and towns for commuting students.</p>
                    <p>Real-time bus tracking and route planning through the Eduford University mobile app.</p>
                    <p>Special transportation services for students with disabilities.</p>
                </div>

                <div className="facilities-col">
                    <img src={audi} alt=""/>
                    <h3>Large Auditorium</h3>
                    <p>Large, fully air-conditioned auditorium with 1,000+ seating capacity.</p>
                    <p>High-quality sound system, projectors, and LED screens for an immersive experience.</p>
                    <p>Hosts seminars, conferences, cultural performances, and workshops.</p>
                </div>
            </div>
        </section>
      </section>
    

      {/* Footer */}
      {/* Footer */}
<footer className="footer" id='footer'>
  <div className="footer-container">
    <div className="footer-logo">
      <img src={logo} alt="School Logo" />
      <h2>Siksha School</h2>
      <p>Shaping Future Leaders with Knowledge & Values</p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <ul>
        <li><button onClick={() => scrollToSection("home")}>Home</button></li>
        <li><button onClick={() => scrollToSection("about")}>About</button></li>
        <li><button onClick={() => scrollToSection("contact")}>Contact</button></li>

      </ul>
    </div>

    <div className="footer-contact">
      <h3>Contact Us</h3>
      <p><strong>Phone:</strong> +91 9876543210</p>
      <p><strong>Email:</strong> info@sikshaschool.com</p>
      <p><strong>Address:</strong> 123 Knowledge Lane, EduCity</p>
    </div>

    <div className="footer-social">
      <h3>Follow Us</h3>
      <p>Stay connected with us on social media:</p>
                        <ul class="list-inline">
                            <li class="list-inline-item"><a href="https://facebook.com" target="_parent"><img src={fb} alt=""/></a></li>
                            <li class="list-inline-item"><a href="https://twitter.com" target="_parent"><img src={twitter} alt=""/> </a></li>
                            <li class="list-inline-item"><a href="https://instagram.com" target="_parent"><img src={insta} alt=""/></a></li>
    
    
                        </ul>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2025 Siksha School | Designed with ❤️</p>
  </div>
</footer>

    </>
  );
}

export default App;
