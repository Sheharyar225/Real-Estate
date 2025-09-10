import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAward, faUsers, faHome, faChartLine } from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const stats = [
    { icon: faAward, value: '15+', label: 'Years Experience' },
    { icon: faUsers, value: '500+', label: 'Happy Clients' },
    { icon: faHome, value: '1000+', label: 'Properties Sold' },
    { icon: faChartLine, value: '95%', label: 'Client Satisfaction' },
  ];

  const teamMembers = [
    {
      id: 1,
      name: 'Ali Khan',
      role: 'Founder & CEO',
      bio: 'With over 20 years in real estate, Ali has transformed the property landscape in Pakistan.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: 2,
      name: 'Fatima Ahmed',
      role: 'Sales Director',
      bio: 'Fatima specializes in luxury properties and has closed some of the biggest deals in Lahore.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: 3,
      name: 'Usman Malik',
      role: 'Investment Advisor',
      bio: 'Usman helps clients identify high-growth property investments across Pakistan.',
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
    },
  ];

  return (
    <div className="py-5">
      <div className="container">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <h1 className="display-4 fw-bold mb-4">About PrimeEstate</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '800px' }}>
            Pakistan's premier real estate agency specializing in luxury properties and investment opportunities
          </p>
        </motion.section>

        {/* Stats */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="py-5 mb-5 bg-light rounded-3"
        >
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
                <div className="icon-box bg-primary bg-opacity-10 text-primary rounded-circle mx-auto mb-3">
                  <FontAwesomeIcon icon={stat.icon} size="lg" />
                </div>
                <h2 className="fw-bold mb-2">{stat.value}</h2>
                <p className="mb-0">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Our Story */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="row align-items-center mb-5 g-5"
        >
          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">Our Story</h2>
            <p className="mb-4">
              Founded in 2008, PrimeEstate began as a small real estate agency in Lahore with a vision to redefine property services in Pakistan. 
              Our founders recognized the need for a professional, transparent approach to real estate that prioritized client needs above all else.
            </p>
            <p className="mb-4">
              Over the years, we've grown to become one of Pakistan's most trusted real estate brands, with offices in all major cities and a portfolio 
              that includes some of the country's most prestigious properties.
            </p>
            <p>
              What sets us apart is our commitment to excellence, integrity, and personalized service. We don't just sell properties - we help our clients 
              build legacies and secure their futures through strategic real estate investments.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="ratio ratio-16x9 rounded-3 overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                alt="Our Office" 
                className="object-fit-cover"
              />
            </div>
          </div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">Meet Our Team</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '700px' }}>
              Our experienced professionals are dedicated to helping you find the perfect property or investment opportunity
            </p>
          </div>

          <div className="row g-4">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className="col-md-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="card border-0 shadow-sm h-100 hover-effect">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="card-img-top rounded-top" 
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold mb-2">{member.name}</h5>
                    <p className="text-primary mb-3">{member.role}</p>
                    <p className="text-muted mb-0">{member.bio}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Our Values */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-dark text-white rounded-3 p-5"
        >
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">Our Core Values</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '700px' }}>
              The principles that guide everything we do at PrimeEstate
            </p>
          </div>

          <div className="row g-4">
            <motion.div
              className="col-md-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary bg-opacity-10 p-4 rounded-3 h-100">
                <h4 className="fw-bold mb-3">Integrity</h4>
                <p className="mb-0">
                  We believe in complete transparency and honesty in all our dealings. Our clients trust us because we always put their interests first.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="col-md-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary bg-opacity-10 p-4 rounded-3 h-100">
                <h4 className="fw-bold mb-3">Expertise</h4>
                <p className="mb-0">
                  Our team brings decades of combined experience and deep market knowledge to help you make informed decisions.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="col-md-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary bg-opacity-10 p-4 rounded-3 h-100">
                <h4 className="fw-bold mb-3">Excellence</h4>
                <p className="mb-0">
                  We strive for perfection in every aspect of our service, from property selection to after-sales support.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;