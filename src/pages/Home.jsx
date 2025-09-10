import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSearch,
  faBed,
  faBath,
  faRulerCombined,
  faHeart,
  faMapMarkerAlt,
  faAward,
  faUsers,
  faHome,
  faBuilding,
  faCity,
  faHotel,
  faChartLine
} from '@fortawesome/free-solid-svg-icons';
import HeroSection from '../components/HeroSection';
import FeaturedProperties from '../components/FeaturedProperties';
import Testimonials from '../components/Testimonials';

const Home = () => {
  const stats = [
    { icon: faAward, value: '15+', label: 'Years Experience' },
    { icon: faUsers, value: '500+', label: 'Happy Clients' },
    { icon: faHome, value: '1000+', label: 'Properties Sold' },
    { icon: faChartLine, value: '95%', label: 'Client Satisfaction' },
  ];

  const services = [
    {
      title: 'Residential Sales',
      description: 'Find your dream home from our extensive collection of houses, apartments, and villas.',
    },
    {
      title: 'Commercial Properties',
      description: 'Premium office spaces, retail outlets, and commercial buildings for your business.',
    },
    {
      title: 'Investment Opportunities',
      description: 'Expert advice on real estate investments with high return potential.',
    },
    {
      title: 'Property Management',
      description: 'Comprehensive management services for property owners and landlords.',
    },
  ];

  return (
    <>
      <HeroSection />
      
      {/* Stats section */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="col-md-3 col-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="icon-box bg-white bg-opacity-10 text-white rounded-circle mx-auto mb-3">
                  <FontAwesomeIcon icon={stat.icon} size="lg" />
                </div>
                <h2 className="fw-bold mb-2">{stat.value}</h2>
                <p className="mb-0">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Properties */}
      <FeaturedProperties />
      
      {/* Services */}
      <section className="py-5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="section-title fw-bold display-5">Our Services</h2>
            <p className="text-muted">
              Comprehensive real estate solutions tailored to your needs
            </p>
          </motion.div>
          
          <div className="row g-4">
  {services.map((service, index) => {
    // Define different gradient colors for each card
    const gradients = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)',
      'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
      'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    ];
    
    const iconColors = ['#ffffff', '#ffffff', '#4a6cf7', '#ff6b6b'];
    
    return (
      <motion.div
        key={index}
        className="col-md-3 col-sm-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
      >
        <div 
          className="card border-0 h-100 overflow-hidden"
          style={{
            background: gradients[index % gradients.length],
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease'
          }}
          whileHover={{ 
            y: -10,
            boxShadow: '0 15px 40px rgba(0,0,0,0.2)'
          }}
        >
          <div className="card-body text-center p-4 text-white">
            <div 
             
            >
             
            </div>
            <h5 className="fw-bold mb-3" style={{ color: '#fff' }}>{service.title}</h5>
            <p className="mb-0" style={{ opacity: 0.9 }}>{service.description}</p>
          </div>
        </div>
      </motion.div>
    );
  })}
</div>
        </div>
      </section>
      
      {/* Testimonials */}
      <Testimonials />
      
      {/* Call to action */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row align-items-center">
            <motion.div
              className="col-md-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="fw-bold mb-3">Ready to Find Your Dream Property?</h2>
              <p className="mb-0">
                Our expert agents are ready to help you find the perfect home or investment property.
              </p>
            </motion.div>
            
            <motion.div
              className="col-md-4 text-md-end mt-4 mt-md-0"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <button className="btn btn-light btn-lg px-4 rounded-pill">
                Contact Us Now
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;