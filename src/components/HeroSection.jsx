import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faBed, faBath, faRulerCombined } from '@fortawesome/free-solid-svg-icons';

const HeroSection = () => {
  const propertyTypes = ['House', 'Apartment', 'Villa', 'Commercial'];

  return (
    <section className="hero-section position-relative">
      <div className="container">
        <div className="hero-content text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Find Your Dream <span className="text-primary">Home</span> in Pakistan
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Discover premium properties across Pakistan's most desirable locations. Luxury living redefined.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="d-flex gap-2"
          >
            <button className="btn btn-custom">Explore Properties</button>
            <button className="btn btn-outline-light rounded-pill px-4">Learn More</button>
          </motion.div>
        </div>
      </div>

      {/* Search box */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="container position-absolute bottom-0 start-50 translate-middle-x mb-n5"
      >
        <div className="bg-white p-4 rounded-3 shadow-lg">
          <div className="row g-3">
            <div className="col-md-4">
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0">
                  <FontAwesomeIcon icon={faSearch} />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search by location..."
                />
              </div>
            </div>
            
            <div className="col-md-3">
              <select className="form-select">
                <option value="">Property Type</option>
                {propertyTypes.map((type, index) => (
                  <option key={index} value={type.toLowerCase()}>{type}</option>
                ))}
              </select>
            </div>
            
            <div className="col-md-3">
              <select className="form-select">
                <option value="">Price Range</option>
                <option value="1">Under $50,000</option>
                <option value="2">$50,000 - $100,000</option>
                <option value="3">$100,000 - $200,000</option>
                <option value="4">Over $200,000</option>
              </select>
            </div>
            
            <div className="col-md-2">
              <button className="btn btn-primary w-100">
                <FontAwesomeIcon icon={faSearch} className="me-2" />
                Search
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;