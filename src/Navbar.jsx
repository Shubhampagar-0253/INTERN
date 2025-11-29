import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="nav-left">
         <img 
          src="https://digitalmarketingstudio.in/assets/demo/default/images/client/new/2.jpg" 
          alt="Hospion Logo" 
          className="logo"
        />
      </div>

      <div className="nav-right">
        <a>Home</a>
        <a>Specialities</a>
        <a>Doctors</a>
        <a>Contact</a>
        <button className="nav-btn">Book Appointment</button>
      </div>
    </div>
  );
}
