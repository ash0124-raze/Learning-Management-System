
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
         
          <img className="imgcic" src="src\assets\cicadalogo.jpg" alt="Cicada Corporations" />
        
        <div className="footer-section">
          <h4>About CICADA</h4>
          <p>
            Your ultimate Learning Web for modern education. 
            Empowering students and teachers to achieve more together.
          </p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/courses">Browse Courses</Link></li>
            <li><Link to="/help&support">Help Center & Support</Link></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: support@cicada.edu</p>
          <p>Phone: +916969696969</p>
          <p>Location: Naini, Prayagraj</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CICADA LMS. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;