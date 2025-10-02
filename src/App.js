import React from "react";
import "./App.css";

import logo1 from "./images/logo1.png";
import logo2 from "./images/logo2.png";
import logo3 from "./images/logo3.png";
import logo4 from "./images/logo4.png";
import logo5 from "./images/logo5.png";
import logo6 from "./images/logo6.png";
import logo7 from "./images/logo7.png";
import logo8 from "./images/logo8.png";
import logo9 from "./images/logo9.png";
import arrow from "./images/right-arrow.png";

function App() {
  const services = [
    {
      logo: logo1,
      title: "Web Designing",
      desc: "A flunking website can leave your company in ashes. Our objective is not just to make",
    },
    {
      logo: logo2,
      title: "Web & App Development",
      desc: "Work in fostering the greatest responsive sites and versatile applications",
    },
    {
      logo: logo3,
      title: "Ecommerce",
      desc: "You understand your clients better than anybody. We know that, and we can assist",
    },
    {
      logo: logo4,
      title: "Frameworks",
      desc: "A flunking website can leave your company in ashes. Our objective is not just to make",
    },
    {
      logo: logo5,
      title: "ERP Integration",
      desc: "Precision and timeliness are critical for any business prosperity and so for organization",
    },
    {
      logo: logo6,
      title: "Digital Marketing",
      desc: "We develop brands with digital and imaginative perspicuity. Our kin's first way",
    },
    {
      logo: logo7,
      title: "QA & Testing",
      desc: "We assist you with conveying quality programming and give your end clients",
    },
    {
      logo: logo8,
      title: "Maintenance & Support",
      desc: "Upgrade your business usefulness by injecting adaptability, versatility",
    },
    {
      logo: logo9,
      title: "Dedicated Team",
      desc: "Streamline and scale your business conveyance by recruiting dedicated",
    },
  ];

  return (
    <div className="container">
      {/* Head Section */}
      <div className="head-container">
        <p className="head-title">Services</p>
        <p className="head-para">We Offer</p>
        <p className="head-para">On-Demand IT Services</p>
      </div>


      <div className="boxes-container">
        {services.map((service, index) => (
          <div className="box" key={index}>
            <div className="logo">
              <img src={service.logo} alt={service.title} />
            </div>
            <div className="box-content">
              <p className="box-title">{service.title}</p>
              <p className="box-des">{service.desc}</p>
            </div>
            <div className="box-bottom">
              <button className="btn">Read More</button>
              <img src={arrow} alt="right-arrow" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
