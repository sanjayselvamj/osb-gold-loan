import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

import kumarImg from "../../../assets/images/kumar.jpg";
import priyaImg from "../../../assets/images/priya.jpg";
import rameshImg from "../../../assets/images/ram.jpg";

type Testimonial = {
  name: string;
  img: string;
  review: string;
  position?: string; // control image crop
};

const data: Testimonial[] = [
  {
    name: "Kumar",
    img: kumarImg,
    review:
      "Very quick and transparent gold loan process. Highly trusted and professional service.",
  },
  {
    name: "Priya",
    img: priyaImg,
    review:
      "Professional staff and best gold valuation in town. I felt very safe handing over my gold.",
  },
  {
    name: "Ramesh",
    img: rameshImg,
    position: "20% -7%", // show face correctly
    review:
      "Got instant cash when I needed it the most. Excellent experience from start to finish.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>

        <div className="testi-grid">
          {data.map((item, index) => (
            <div key={index} className="testi-card">
              <img
                src={item.img}
                alt={item.name}
                className="avatar"
                style={{ objectPosition: item.position || "center" }}
              />

              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="review">“{item.review}”</p>
              <h4 className="name">— {item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
