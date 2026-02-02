import "./Hero.css";
import hero from "../../../assets/images/1.jpg";

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <img src={hero} className="hero-bg" />

      <div className="hero-overlay"></div>

      <div className="container">
        <div className="hero-box">
          <p className="hero-title">
            Trusted Gold Loan Experts for Your Community
          </p>

          <div className="rate-box">
            <span>Gold Rate (22K)</span>
            <h1>₹5,845 <small>/ gram</small></h1>
          </div>

          <div className="hero-tags">
            <span>Transparent</span>
            <span>Instant Approval</span>
          </div>

          <div className="hero-btns">
            <button className="primary">Apply for Loan</button>
            <button className="secondary">Visit Our Branch</button>
          </div>

          <p className="promise">
            Your trust, our promise — OSB Gold Loans.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
