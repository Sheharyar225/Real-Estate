import { motion } from 'framer-motion';
import PropertyCard from './PropertyCard';

const FeaturedProperties = () => {
  const properties = [
    {
      id: 1,
      title: 'Luxury Villa in DHA',
      location: 'DHA Phase 5, Lahore',
      price: 350000,
      bedrooms: 5,
      bathrooms: 4,
      area: 4500,
      type: 'Villa',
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
      type: 'Apartment',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
    {
      id: 3,
      title: 'Commercial Space',
      location: 'Blue Area, Islamabad',
      price: 500000,
      bedrooms: 0,
      bathrooms: 2,
      area: 6000,
      type: 'Commercial',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
    {
      id: 4,
      title: 'Family House',
      location: 'Gulberg, Lahore',
      price: 220000,
      bedrooms: 4,
      bathrooms: 3,
      area: 3200,
      type: 'House',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
  ];

  return (
    <section className="py-5 my-5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-5"
        >
          <h2 className="section-title fw-bold display-5">Featured Properties</h2>
          <p className="text-muted">
            Explore our handpicked selection of premium properties across Pakistan
          </p>
        </motion.div>
        
        <div className="row g-4">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              className="col-lg-3 col-md-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-5"
        >
          <button className="btn btn-custom btn-lg px-5">
            View All Properties
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProperties;