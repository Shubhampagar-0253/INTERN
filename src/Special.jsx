import "./Special.css";


export default function Special() {
  return (
    <div className="specialities container">
      <h1>Our Specialities</h1>

      <div className="spec-grid">
        <div className="spec-card">
            <img src="https://media.istockphoto.com/id/1225961094/vector/heart-flat-line-icon-vector-outline-illustration-of-human-organ-cardiovascular-cardiology.jpg?s=612x612&w=0&k=20&c=uwy1tY5BIzPMhCZhtDvGSv_Vmyv6-d9jpGlSoBlEiIY="alt="" />
          <p>Heart Replacement</p>
        </div>

        <div className="spec-card">
           <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxkiUxIL-oclZAZlG152mEzPObMQ4GxdeElw&s"alt="" />
          <p>Spine Surgery</p>
        </div>

        <div className="spec-card">
           <img src="https://thumbs.dreamstime.com/z/arthroplasty-line-black-icon-hip-replacement-implant-installed-pelvis-bone-isolated-vector-element-arthroplasty-line-black-181173553.jpg"alt="" />
          <p>Hip Surgery</p>
        </div>

        <div className="spec-card">
          <img src="https://www.shutterstock.com/image-vector/ent-health-icon-vector-design-260nw-2030688989.jpg"alt="" />
          <p>ENT</p>
        </div>
      </div>
      <div>
        <h3>How HospiOne Works</h3>
        <h1>A Simple Procedure To Cure Your health</h1>
        </div>
        <div className="steps-container">

          <div className="step-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI0En8m68RoZ0u8I0HzV3mdAn6O2n3bqO0pQ&s" alt="Registration" />
            <p>Registration</p>
          </div>

          <div className="step-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9JnydXYYX9MKIUmxnrPLy-s7rxApKeHwnjg&s" alt="Talk to Specialist" />
            <p>Talk To Specialist</p>
          </div>

          <div className="step-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjs4pKiNh_VkJqAYHHJItB6-QHYoaJPi0k7w&s"alt="Book Appointment" />
            <p>Book Appointment</p>
          </div>

          <div className="step-card">
            <img src="https://blog.practo.com/wp-content/uploads/2023/04/wa-webinar-5-13-1220x600.png"alt="Choose a Doctor" />
            <p>Choose A Doctor</p>
          </div>
        </div>

        <div className="contact-box">
          <p>If you have difficulty understanding our work process, please <span>contact us</span> for better information.</p>
        </div>
        <div className="appointment-box">
  <h2>Let's Schedule Your Appointment</h2>

  <div className="form-row">
    <input type="text" placeholder="Enter Full Name" />
    <input type="text" placeholder="Enter Mobile Number" />
  </div>

  <div className="form-row">
    <select>
      <option>Select City</option>
    </select>

    <select>
      <option>Select Disease</option>
    </select>

    <select>
      <option>Select Sub- Disease</option>
    </select>
  </div>

  <button className="book-btn">Book Now</button>
</div>

    </div>
  );
}
