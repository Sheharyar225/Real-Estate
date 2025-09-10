import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Properties', path: '/properties' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const locations = [
    'Lahore',
    'Karachi',
    'Islamabad',
    'Faisalabad',
    'Rawalpindi',
    'Multan',
  ];

  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-4">
          <motion.div
            className="col-lg-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="fw-bold mb-4">
              <span className="text-primary">Prime</span>Estate
            </h3>
            <p className="mb-4">
              Pakistan's premier real estate agency specializing in luxury properties and investment opportunities across major cities.
            </p>
            <div className="d-flex gap-3 mb-4">
              <a href="#" className="text-white fs-5">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </motion.div>
          
          <motion.div
            className="col-lg-2 col-md-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h5 className="fw-bold mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              {quickLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <a href={link.path} className="text-white text-decoration-none">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            className="col-lg-3 col-md-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h5 className="fw-bold mb-4">Our Locations</h5>
            <ul className="list-unstyled">
              {locations.map((location, index) => (
                <li key={index} className="mb-2">
                  <a href="#" className="text-white text-decoration-none">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" />
                    {location}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            className="col-lg-3 col-md-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h5 className="fw-bold mb-4">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-3">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" />
                <span>123 Main Boulevard, DHA Phase 5, Lahore</span>
              </li>
              <li className="mb-3">
                <FontAwesomeIcon icon={faPhone} className="me-2" />
                <span>+92 300 1234567</span>
              </li>
              <li className="mb-3">
                <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                <span>info@realestatepk.com</span>
              </li>
            </ul>
          </motion.div>
        </div>
        
        <motion.div
          className="border-top mt-4 pt-3 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="mb-0">
            &copy; {new Date().getFullYear()} PrimeEstate Pakistan. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;