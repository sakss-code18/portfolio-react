import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const onScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="navbar">
      <h1 className="logo">🤎Sakshi Rathod</h1>

      <div className="nav-links">
        <a href="#home" className={active === "home" ? "active" : ""}>Home</a>
        <a href="#about" className={active === "about"? "active" : ""}>About</a>
        <a href="#projects" className={active === "projects" ? "active" : ""}>Projects</a>
        <a href="#skills" className={active === "skills" ? "active" : ""}>Skills</a>
        <a href="#contact" className={active === "contact" ? "active" : ""}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
