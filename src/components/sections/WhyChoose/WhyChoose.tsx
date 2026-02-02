import "./WhyChoose.css";
import {
  FaClock,
  FaClipboardList,
  FaChartLine,
  FaLock,
  FaMapMarkerAlt,
} from "react-icons/fa";

const FEATURES = [
  {
    title: "Fast Loan Approval",
    desc: "Quick processing with minimal paperwork and instant approval.",
    Icon: FaClock,
  },
  {
    title: "Transparent Valuation",
    desc: "Accurate gold valuation with zero hidden charges.",
    Icon: FaClipboardList,
  },
  {
    title: "Competitive Interest",
    desc: "Best market interest rates with flexible repayment options.",
    Icon: FaChartLine,
  },
  {
    title: "Safe Storage",
    desc: "Your gold is stored securely in insured vault facilities.",
    Icon: FaLock,
  },
  {
    title: "Local & Personalized Service",
    desc: "Friendly support from nearby branches you can trust.",
    Icon: FaMapMarkerAlt,
  },
];

const WhyChoose = () => {
  return (
    <section id="why" className="why section">
      <div className="container">
        <h2 className="section-title center">Why Choose OSB</h2>

        <div className="why-grid">
          {FEATURES.map(({ title, desc, Icon }, index) => (
            <div key={index} className="why-card">
              <div className="why-icon">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
