import "./Navbar.css";
import logo from "../../../assets/images/logo.jpg";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="nav-container">

      <div className="nav-logo">
  <a href="#hero" className="logo-link">
    <img src={logo} alt="OSB Gold Loans Logo" />
    <span>OSB Gold Loans</span>
  </a>
</div>


        <nav className="nav-links">
          <a href="#hero">Home</a>
          <a href="#why">Why Choose OSB</a>
          <a href="#how">How It Works</a>
          <a href="#calculator">Loan Calculator</a>
          <a href="#contact" className="apply-btn">Apply Now</a>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;
