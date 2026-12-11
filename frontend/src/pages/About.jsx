
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <section className="about-page">
      <div className="about-content">
        <p className="about-tag">ABOUT NEXORA</p>
        <h1>Shopping Made Simple & Stylish</h1>

        <p>
          Welcome to NEXORA, your destination for quality products,
          modern style and a smooth shopping experience.
          We aim to make online shopping simple, convenient and enjoyable.
        </p>

        <Link to="/shop" className="about-shop-btn">
          Explore Collection
        </Link>
      </div>
    </section>
  );
}

export default About;
