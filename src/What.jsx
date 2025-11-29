import React from "react";
import "./What.css";


const What = () => {
  return (
    <div className="what-wrapper">
      <h1 className="what-title">What is HospiOne ?</h1>

      <div className="what-container">

       
        <div className="what-left">
          <img src="https://www.diginerve.com/blogs/wp-content/uploads/2024/04/Robotic-Surgery.jpg"alt="Hospital" />
        </div>

        <div className="what-right">
          <p className="main-text">
            HospiOne is a chain of hospitals, clinics and doctors, with strategic tie-ups, 
            delivering the best medical services to the patients.
          </p>

          <p className="sub-text">
            The seeds were sown one and half years ago during the first wave of covid. 
            The core Team of HospiOne managed majority of admissions, OPD consultations and 
            counselling sessions which gave desired outcomes to our patients. Hospital will 
            provide home services to senior citizens and bedridden patients in terms of 
            nursing staff, physiotherapy and bedside medical care.
          </p>

          <p className="read-more">Read More</p>
        </div>
      </div>

      <p className="bottom-text">
        HospiOne is a chain of hospitals, clinics and doctors, with strategic tie-ups, delivering
        the best medical services to the patients. The seeds were sown one and half years ago
        during the first wave of covid. The core Team of HospiOne managed majority of admissions,
        OPD consultations and counselling sessions which gave desired outcomes to our patients…
      </p>
    </div>
  );
};

export default What;
