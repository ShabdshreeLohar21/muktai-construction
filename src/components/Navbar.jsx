function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        MUKTAI CONSTRUCTION
      </div>

      <div className="nav-links">

        <a href="#">HOME</a>

        <a href="#about">
          ABOUT
        </a>

        <a href="#projects">
          PROJECTS
        </a>

        <a href="#contact">
          CONTACT
        </a>

        <a href="#contact" className="quote-btn">
          GET A QUOTE
        </a>

      </div>

    </nav>
  );
}

export default Navbar;