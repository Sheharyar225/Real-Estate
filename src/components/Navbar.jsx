import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-dark text-white py-2 d-none d-lg-block">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <FontAwesomeIcon icon={faPhone} className="me-2" />
              <span>+92 300 1234567</span>
            </div>
            <div className="col-md-4 text-center">
              <FontAwesomeIcon icon={faEnvelope} className="me-2" />
              <span>info@realestatepk.com</span>
            </div>
            <div className="col-md-4 text-end">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" />
              <span>Lahore, Pakistan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className={`navbar navbar-expand-lg ${scrolled ? 'navbar-dark bg-dark py-2' : 'navbar-light bg-light py-3'} fixed-top`}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link className="navbar-brand fw-bold fs-3" to="/">
              <span className="text-primary">Prime</span>Estate
            </Link>
          </motion.div>

          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {navLinks.map((link, index) => (
                <motion.li
                  key={index}
                  className="nav-item"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    className="nav-link px-3 fw-medium"
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                className="nav-item ms-lg-3"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: navLinks.length * 0.1 }}
              >
                <Link
                  className="btn btn-custom rounded-pill px-4"
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get In Touch
                </Link>
              </motion.li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;