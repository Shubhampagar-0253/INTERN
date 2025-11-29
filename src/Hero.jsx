import "./Hero.css";

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-text">
        <p>Consult Top Doctors</p>
        <h1>Find Specialized Doctors <br/> & Get Quality Treatments</h1>
        <p>Best online medical consultation with top specialists.</p>
        <button className="hero-btn">Talk to Us</button>
      </div>

      <div className="hero-img">
        <img 
        src="https://e1.pxfuel.com/desktop-wallpaper/401/734/desktop-wallpaper-doctor-white-backgrounds-doctors-and-patient.jpg" 
        alt="Doctors" 
        />
      </div>
    </div>
  );
}
