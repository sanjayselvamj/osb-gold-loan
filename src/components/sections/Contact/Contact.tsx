import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="contact-box">
        <h2>Apply for Your Gold Loan Today</h2>
        <p>Quick approval, best valuation, instant cash.</p>

        <div className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="tel" placeholder="Phone Number" />
          <button className="primary">Apply Now</button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
