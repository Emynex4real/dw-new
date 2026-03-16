// Navbar.jsx
import { Link } from 'react-router-dom';

function Navbar({ handleHideMenu, menuOpen }) {
  return (
    <nav className={`${menuOpen ? 'show fade-up' : ''} `}>
      <ul className='navbar'>
        <li onClick={handleHideMenu}>
          <Link className={`${window.location.pathname === '/' ? 'active' : ''}`} to="/">HOME</Link>
        </li>
        <li onClick={handleHideMenu}>
          <Link className={`${window.location.pathname === '/about' ? 'active' : ''}`} to="/about">ABOUT US</Link>
        </li>
        <li onClick={handleHideMenu}>
          <Link className={`${window.location.pathname === '/courses' ? 'active' : ''}`} to="/courses">COURSES</Link>
        </li>
        <li onClick={handleHideMenu}>
          <Link className={`${window.location.pathname === '/student-portfolio' ? 'active' : ''}`} to="/student-portfolio">STUDENT PORTFOLIOS</Link>
        </li>
      </ul>

      <div className="header-cta">
        <Link to="https://students.digitalworldtech.academy/"  target='_blank'><button className='link'>Student Login</button></Link>
        <Link onClick={handleHideMenu} to="/contact" className="button-link" >Make an Enquiry</Link>
      </div>
    </nav>
  );
}

export default Navbar;
