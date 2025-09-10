import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPhone, faEnvelope, faClock } from '@fortawesome/free-solid-svg-icons';

const Contact = () => {
  return (
    <div className="py-5">
      <div className="container">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <h1 className="display-4 fw-bold mb-3">Contact Us</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
            Have questions or ready to start your property journey? Get in touch with our expert team today.
          </p>
        </motion.div>

        {/* Contact Form and Info */}
        <ContactForm />

        {/* Map Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="my-5"
        >
          <div className="ratio ratio-21x9 rounded-3 overflow-hidden shadow-lg">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d435518.6817838081!2d74.05419794375002!3d31.483220875000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s" 
              allowFullScreen="" 
              loading="lazy"
              title="Our Location"
            ></iframe>
          </div>
        </motion.section>

        {/* Branches Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="my-5"
        >
          <h2 className="fw-bold mb-4 text-center">Our Branches</h2>
          
          <div className="row g-4">
            <motion.div
              className="col-md-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary me-2" />
                    Lahore Office
                  </h5>
                  <p className="mb-3">
                    123 Main Boulevard, DHA Phase 5<br />
                    Lahore, Pakistan
                  </p>
                  <p className="mb-1">
                    <FontAwesomeIcon icon={faPhone} className="me-2" />
                    +92 42 1234567
                  </p>
                  <p className="mb-1">
                    <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                    lahore@realestatepk.com
                  </p>
                  <p className="mb-0">
                    <FontAwesomeIcon icon={faClock} className="me-2" />
                    Mon-Fri: 9AM-6PM
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="col-md-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary me-2" />
                    Karachi Office
                  </h5>
                  <p className="mb-3">
                    456 Sea View Road, Clifton<br />
                    Karachi, Pakistan
                  </p>
                  <p className="mb-1">
                    <FontAwesomeIcon icon={faPhone} className="me-2" />
                    +92 21 1234567
                  </p>
                  <p className="mb-1">
                    <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                    karachi@realestatepk.com
                  </p>
                  <p className="mb-0">
                    <FontAwesomeIcon icon={faClock} className="me-2" />
                    Mon-Fri: 9AM-6PM
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="col-md-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary me-2" />
                    Islamabad Office
                  </h5>
                  <p className="mb-3">
                    789 Blue Area, F-7<br />
                    Islamabad, Pakistan
                  </p>
                  <p className="mb-1">
                    <FontAwesomeIcon icon={faPhone} className="me-2" />
                    +92 51 1234567
                  </p>
                  <p className="mb-1">
                    <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                    islamabad@realestatepk.com
                  </p>
                  <p className="mb-0">
                    <FontAwesomeIcon icon={faClock} className="me-2" />
                    Mon-Fri: 9AM-6PM
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Contact;