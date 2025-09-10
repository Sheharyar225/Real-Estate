import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBed, 
  faBath, 
  faRulerCombined, 
  faHeart,
  faMapMarkerAlt  // Added this missing import
} from '@fortawesome/free-solid-svg-icons';

const PropertyCard = ({ property }) => {
  return (
    <motion.div
      className="card curvy-card h-100 border-0"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
    >
      <div className="position-relative">
        <img
          src={property.image}
          className="card-img-top"
          alt={property.title}
        />
        <div className="price-tag">${property.price.toLocaleString()}</div>
        <button className="btn btn-sm btn-light position-absolute top-0 start-0 m-3 rounded-circle shadow-sm">
          <FontAwesomeIcon icon={faHeart} />
        </button>
        <span className="badge bg-primary position-absolute bottom-0 start-0 m-3">
          {property.type}
        </span>
      </div>
      
      <div className="card-body">
        <h5 className="card-title fw-bold">{property.title}</h5>
        <p className="card-text text-muted">
          <FontAwesomeIcon icon={faMapMarkerAlt} className="me-1" />
          {property.location}
        </p>
        
        <div className="d-flex justify-content-between border-top pt-3 mt-3">
          <div className="property-feature">
            <FontAwesomeIcon icon={faBed} />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="property-feature">
            <FontAwesomeIcon icon={faBath} />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="property-feature">
            <FontAwesomeIcon icon={faRulerCombined} />
            <span>{property.area} sq.ft</span>
          </div>
        </div>
        
        <div className="d-grid mt-4">
          <button className="btn btn-outline-primary rounded-pill">
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;