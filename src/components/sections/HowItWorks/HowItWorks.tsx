import "./HowItWorks.css";
import { FaCoins, FaSearch, FaCheckCircle, FaUniversity } from "react-icons/fa";

const STEPS = [
  { title: "Bring Your Gold", Icon: FaCoins },
  { title: "Free Valuation", Icon: FaSearch },
  { title: "Instant Sanction", Icon: FaCheckCircle },
  { title: "Get Cash", Icon: FaUniversity },
];

const HowItWorks = () => {
  return (
    <section id="how" className="how section">
      <div className="container">
        <h2 className="section-title center">How It Works</h2>

        <div className="timeline">
          {STEPS.map(({ title, Icon }, index) => (
            <div key={index} className="timeline-step">
              <div className="timeline-icon">
                <Icon />
              </div>
              <p className="timeline-text">{title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
