import { useState } from 'react';
import { motion } from 'framer-motion';
import PropertyCard from '../components/PropertyCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faSearch, faBed, faBath, faRulerCombined } from '@fortawesome/free-solid-svg-icons';

const Properties = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  // Sample property data - replace with your actual data
  const allProperties = [
    // ... (same property data as in FeaturedProperties.jsx)
    {
      id: 1,
      title: 'Luxury Villa in DHA',
      location: 'DHA Phase 5, Lahore',
      price: 350000,
      bedrooms: 5,
      bathrooms: 4,
      area: 4500,
      type: 'villa',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
    {
      id: 2,
      title: 'Modern Apartment',
      location: 'Clifton, Karachi',
      price: 180000,
      bedrooms: 3,
      bathrooms: 2,
      area: 2200,
      type: 'apartment',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
    // Add more properties...
  ];

  const propertyTypes = [
    { id: 'all', name: 'All Properties' },
    { id: 'house', name: 'Houses' },
    { id: 'apartment', name: 'Apartments' },
    { id: 'villa', name: 'Villas' },
    { id: 'commercial', name: 'Commercial' },
  ];

  const filteredProperties = activeFilter === 'all' 
    ? allProperties 
    : allProperties.filter(property => property.type === activeFilter);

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
          <h1 className="display-4 fw-bold mb-3">Explore Properties</h1>
          <p className="lead text-muted">
            Discover premium properties across Pakistan's most desirable locations
          </p>
        </motion.div>

        {/* Search and Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-5"
        >
          <div className="row g-3">
            <div className="col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0">
                  <FontAwesomeIcon icon={faSearch} />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search by location, property type, or keyword..."
                />
              </div>
            </div>
            <div className="col-md-2">
              <button 
                className="btn btn-outline-primary w-100"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FontAwesomeIcon icon={faFilter} className="me-2" />
                Filters
              </button>
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary w-100">
                Search
              </button>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="bg-light p-4 rounded-3 mt-3"
            >
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Price Range</label>
                  <select className="form-select">
                    <option>Any Price</option>
                    <option>Under $50,000</option>
                    <option>$50,000 - $100,000</option>
                    <option>$100,000 - $200,000</option>
                    <option>Over $200,000</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Bedrooms</label>
                  <select className="form-select">
                    <option>Any</option>
                    <option>1+</option>
                    <option>2+</option>
                    <option>3+</option>
                    <option>4+</option>
                    <option>5+</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Bathrooms</label>
                  <select className="form-select">
                    <option>Any</option>
                    <option>1+</option>
                    <option>2+</option>
                    <option>3+</option>
                    <option>4+</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Area (sq.ft)</label>
                  <select className="form-select">
                    <option>Any Size</option>
                    <option>Under 1,000</option>
                    <option>1,000 - 2,000</option>
                    <option>2,000 - 3,000</option>
                    <option>Over 3,000</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Property Type Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-5"
        >
          <div className="d-flex flex-wrap gap-2">
            {propertyTypes.map(type => (
              <button
                key={type.id}
                className={`btn ${activeFilter === type.id ? 'btn-primary' : 'btn-outline-primary'} rounded-pill px-4`}
                onClick={() => setActiveFilter(type.id)}
              >
                {type.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Properties Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {filteredProperties.length > 0 ? (
            <div className="row g-4">
              {filteredProperties.map((property, index) => (
                <div key={property.id} className="col-lg-4 col-md-6">
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <h4 className="mb-3">No properties found matching your criteria</h4>
              <button 
                className="btn btn-outline-primary"
                onClick={() => setActiveFilter('all')}
              >
                Reset Filters
              </button>
            </div>
          )}
        </motion.div>

        {/* Pagination */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="d-flex justify-content-center mt-5"
        >
          <nav aria-label="Page navigation">
            <ul className="pagination">
              <li className="page-item disabled">
                <a className="page-link" href="#" tabIndex="-1" aria-disabled="true">Previous</a>
              </li>
              <li className="page-item active"><a className="page-link" href="#">1</a></li>
              <li className="page-item"><a className="page-link" href="#">2</a></li>
              <li className="page-item"><a className="page-link" href="#">3</a></li>
              <li className="page-item">
                <a className="page-link" href="#">Next</a>
              </li>
            </ul>
          </nav>
        </motion.div>
      </div>
    </div>
  );
};

export default Properties;