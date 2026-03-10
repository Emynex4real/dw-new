import React from 'react';
import { Link } from 'react-router-dom';
import tiktok from '../assets/images/Tiktok.png'
import facebook from '../assets/images/facebook.png'
import instagram from '../assets/images/instagram.png'
import twitter from '../assets/images/X.png'
import youtube from '../assets/images/youtube.svg'
import linklden from '../assets/images/linkedin.svg'
import DwtaLogo from "../assets/images/dwta logo.png"


export default function Footer() {
    const year = new Date().getFullYear();
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    return (
        <>
      
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <img className='logo' src={DwtaLogo} alt="Dwta Logo" />
            <div>
            <div className="social-icons">
              <p className='social-text'>Follow us on our social media platform</p>
            <div className="underline"></div>
                <ul>
                    <li><a href="https://www.facebook.com/share/18qLhSNQsW/" target='_blank'><img src={facebook} alt="" /></a></li>
                    <li><a href="https://www.instagram.com/digitalworldtechacademy?igsh=czV6dGw2aTk2bnhu" target='_blank'><img src={instagram} alt="" /></a></li>
                    <li><a href="https://x.com/DigitalWorld_Ac?t=2PwgBFXq08p8R0n1MispCQ&s=09" target='_blank'><img src={twitter} alt="" /></a></li>
                    <li><a href="https://www.tiktok.com/@digitalworldtechacademy?_t=ZM-8vziQRrDlYt&_r=1" target='_blank'><img src={tiktok} alt="" /></a></li>
                    <li><a href="https://youtube.com/@digitalworldtraining?si=_hgjiiG0aiFt_fSO" target='_blank'><img src={youtube} alt="" /></a></li>
                    <li><a href="https://www.tiktok.com/@digitalworldtechacademy?_t=ZM-8vziQRrDlYt&_r=1" target='_blank'><img src={linklden} alt="" /></a></li>
                </ul>
            </div>
            </div>
            <div>
                <div>
                </div>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Company</h3>
            <div className="underline"></div>
            <ul>
            <li><Link onClick={scrollToTop} to="/">Home</Link></li>
            <li><Link onClick={scrollToTop} to="/about">About Us</Link></li>
            <li><Link onClick={scrollToTop} to="/courses">Courses</Link></li>
            <li><Link onClick={scrollToTop} to="/student-portfolio">Student Portfolio</Link></li>
            <li><Link onClick={scrollToTop} to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Student</h3>
            <div className="underline"></div>
            <ul>
              <li ><a href="https://students.digitalworldtech.academy/" target='_blank'>Student Login</a></li>
              {/* <li>Drop A Review</li> */}
              <li><Link  onClick={scrollToTop}  to="/blog">Digital World Blog</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Us</h3>
            <div className="underline"></div>
            <ul className="contact-list">
                        <li><p><i className="fas fa-phone"></i> <a href="tel:+2348120160899">+234-812-016-0899</a></p></li>
                       <li> <p><i className="fas fa-phone" ></i><a href="tel:+2349164938620"> +234-916-493-8620</a></p></li>
                       <li> <p><i className="fas fa-phone"></i> <a href="tel:+23470468620">+234-704-6-8620</a></p></li>
                        <li><p className='break-word'><i className="fas fa-envelope"></i> contactdigitalworldnow@gmail.com</p></li>
            </ul>
          </div>
        </div>
      </footer>
        <div className="copyright">
          <p>Digital World Tech Academy &copy; {year}</p>
        </div>
      </>
    );
}
