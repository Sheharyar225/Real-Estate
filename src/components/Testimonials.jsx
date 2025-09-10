import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft } from '@fortawesome/free-solid-svg-icons';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Khan',
      role: 'Property Investor',
      content: 'PrimeEstate helped me find the perfect commercial space in Islamabad. Their service was exceptional and they understood exactly what I was looking for.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      rating: 5,
    },
    {
      id: 2,
      name: 'Fatima Ali',
      role: 'Home Buyer',
      content: 'As a first-time home buyer, I was nervous about the process. The team guided me through every step and found me a beautiful home in Lahore.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      rating: 5,
    },
    {
      id: 3,
      name: 'Usman Malik',
      role: 'Real Estate Developer',
      content: 'We\'ve partnered with PrimeEstate for several projects. Their market knowledge and client network are unmatched in Pakistan.',
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
      rating: 4,
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-5"
        >
          <h2 className="section-title fw-bold display-5">Client Testimonials</h2>
          <p className="text-muted">What our clients say about us</p>
        </motion.div>
        
        <div className="row g-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="col-md-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="testimonial-card bg-white h-100">
                <div className="d-flex align-items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="testimonial-img me-3"
                  />
                  <div>
                    <h5 className="mb-1 fw-bold">{testimonial.name}</h5>
                    <p className="text-muted mb-0">{testimonial.role}</p>
                  </div>
                </div>
                
                <FontAwesomeIcon
                  icon={faQuoteLeft}
                  className="text-primary mb-3"
                  size="lg"
                />
                
                <p className="mb-4">{testimonial.content}</p>
                
                <div className="text-warning">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                  {[...Array(5 - testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-muted">★</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;