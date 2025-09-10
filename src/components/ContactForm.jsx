import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faMapMarkerAlt, faClock } from '@fortawesome/free-solid-svg-icons';

const ContactForm = () => {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row g-5">
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title fw-bold display-5 mb-4">Get In Touch</h2>
            <p className="mb-5">
              Have questions about properties or our services? Fill out the form and our team will get
              back to you within 24 hours.
            </p>
            
            <form className="contact-form">
              <div className="mb-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  required
                />
              </div>
              
              <div className="mb-4">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                  required
                />
              </div>
              
              <div className="mb-4">
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Phone Number"
                  required
                />
              </div>
              
              <div className="mb-4">
                <select className="form-select" required>
                  <option value="">I'm interested in...</option>
                  <option value="buying">Buying a Property</option>
                  <option value="selling">Selling a Property</option>
                  <option value="renting">Renting a Property</option>
                  <option value="investment">Investment Opportunity</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>
              
              <div className="mb-4">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>
              
              <motion.button
                type="submit"
                className="btn btn-custom w-100 py-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
          
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-light p-5 rounded-3 h-100">
              <h3 className="fw-bold mb-4">Contact Information</h3>
              
              <div className="d-flex mb-4">
                <div className="me-4 text-primary">
                  <FontAwesomeIcon icon={faMapMarkerAlt} size="lg" />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Our Office</h5>
                  <p className="text-muted mb-0">
                    123 Main Boulevard, DHA Phase 5<br />
                    Lahore, Pakistan
                  </p>
                </div>
              </div>
              
              <div className="d-flex mb-4">
                <div className="me-4 text-primary">
                  <FontAwesomeIcon icon={faPhone} size="lg" />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Phone</h5>
                  <p className="text-muted mb-0">
                    +92 300 1234567<br />
                    +92 42 1234567
                  </p>
                </div>
              </div>
              
              <div className="d-flex mb-4">
                <div className="me-4 text-primary">
                  <FontAwesomeIcon icon={faEnvelope} size="lg" />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Email</h5>
                  <p className="text-muted mb-0">
                    info@realestatepk.com<br />
                    sales@realestatepk.com
                  </p>
                </div>
              </div>
              
              <div className="d-flex">
                <div className="me-4 text-primary">
                  <FontAwesomeIcon icon={faClock} size="lg" />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Working Hours</h5>
                  <p className="text-muted mb-0">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>
              
              <div className="mt-5">
                <h5 className="fw-bold mb-3">Follow Us</h5>
                <div className="d-flex gap-3">
                  <a href="#" className="text-primary fs-4">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="text-primary fs-4">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="text-primary fs-4">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="text-primary fs-4">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;