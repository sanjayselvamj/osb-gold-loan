import { useState } from "react";
import "./FAQs.css";
import { FaChevronDown } from "react-icons/fa";

const FAQs = () => {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    {
      q: "How much loan can I get for my gold?",
      a: "Loan amount depends on gold weight and purity. We offer up to 75% of gold value based on current market rate.",
    },
    {
      q: "Is my gold safe with OSB?",
      a: "Yes, your gold is stored in highly secured, insured vaults with complete safety and monitoring.",
    },
    {
      q: "How long does the loan process take?",
      a: "The entire process usually takes less than 15 minutes after valuation and verification.",
    },
  ];

  return (
    <section id="faqs" className="section faq">
      <h2 className="section-title">Frequently Asked Questions</h2>

      <div className="faq-list">
        {faqs.map((item, i) => (
          <div key={i} className={`faq-item ${open === i ? "active" : ""}`}>
            <div
              className="faq-question"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{item.q}</span>
              <FaChevronDown className={open === i ? "rotate" : ""} />
            </div>

            <div className={`faq-answer ${open === i ? "show" : ""}`}>
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQs;
