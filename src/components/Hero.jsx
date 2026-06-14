function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-tag">
          RESIDENTIAL & COMMERCIAL
        </p>

        <h1>
          Turning Ideas
          <br />
          Into Landmarks
        </h1>

        <p className="hero-text">
          Premium residential and commercial
          construction with quality materials,
          experienced craftsmanship and
          modern design.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="btn-white">
            VIEW PROJECTS
          </a>

          <a href="#contact" className="btn-outline">
            CONTACT US
          </a>

        </div>

        <div className="hero-features">

          <div className="feature">
            <span>🏗️</span>
            <p>Quality Materials</p>
          </div>

          <div className="feature">
            <span>⏱️</span>
            <p>On-Time Delivery</p>
          </div>

          <div className="feature">
            <span>👷</span>
            <p>Expert Team</p>
          </div>

          <div className="feature">
            <span>⭐</span>
            <p>Client Satisfaction</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;