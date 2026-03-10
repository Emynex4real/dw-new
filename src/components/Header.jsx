import { useState, useEffect, useRef} from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import dwtaLogo from "../assets/images/Dwtamainlogo.png"
import { Link } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = document.querySelector('main');
  const location = useLocation(); 
  const navRef = useRef(null)
  const NavList = document.querySelectorAll('.navbar li a')
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };
   // Detect outside clicks
   useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && navRef.current && !navRef.current.contains(event.target)) {
        handleHideMenu();
      };
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside)
}, [menuOpen]);

  
  const handleHideMenu = () => {
    setMenuOpen(false);
    if (location.pathname === '/home' || location.pathname === '/') {
      menu.classList.add("menu");
    } else {
      menu.classList.remove("menu");
    }
    console.log('Menu closed');
  };



  


  return (

    <header ref={navRef}>

      		<div className="logo" >
            <Link to={'/'} onClick={()=> { scrollToTop(); }}>
            <img src={dwtaLogo} alt="Digital World logo" />
            </Link>
			
		</div>

          <i 
            className={`fa-solid fa-2x ${menuOpen ? 'fa-xmark' : 'fa-bars'} menu-icon`}
            onClick={toggleMenu}
            style={{ cursor: 'pointer' }}
          ></i>
    
          <Navbar handleHideMenu={handleHideMenu} menuOpen={menuOpen} />
    </header>
 
  );
}
