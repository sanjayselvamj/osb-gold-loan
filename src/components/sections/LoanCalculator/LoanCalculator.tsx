import { useState } from "react";
import "./LoanCalculator.css";
import calcImg from "../../../assets/images/calculator.webp";

const LoanCalculator = () => {
  const [grams, setGrams] = useState(100);

  const rate = 5845;
  const loan = Math.round(grams * rate * 0.75);

  return (
    <section id="calculator" className="section calculator">
      <div className="calc-left">
        <h2 className="section-title">Loan Calculator / Quick Estimator</h2>

        <label>Enter Gold Weight (grams)</label>
        <input
          type="number"
          value={grams}
          onChange={(e) => setGrams(Number(e.target.value))}
        />

        <div className="result-box">
          <p>Estimated Loan Amount</p>
          <h1>₹ {loan.toLocaleString()}</h1>
        </div>

        <button className="primary">Apply Now</button>
      </div>

      <div className="calc-right">
        <img src={calcImg} alt="Gold valuation" />
      </div>
    </section>
  );
};

export default LoanCalculator;
