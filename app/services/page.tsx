import styles from './services.module.css';

export default function Services() {
  const services = [
    {
      icon: '�',
      title: 'Finding Monks for Rituals',
      description: 'Expert matching of qualified monks for your spiritual ceremonies and rituals.',
      features: [
        'Access to network of certified monks',
        'Matching based on ritual requirements',
        'Availability verification & scheduling',
        'Monk credentials and background verification'
      ]
    },
    {
      icon: '⛩️',
      title: 'Ritual Planning & Coordination',
      description: 'Complete end-to-end management of spiritual ceremonies and religious events.',
      features: [
        'Ceremony design & customization',
        'Logistics and venue coordination',
        'Monk scheduling & management',
        'Pre-ritual consultation & guidance'
      ]
    },
    {
      icon: '✨',
      title: 'Blessing Ceremonies',
      description: 'Arrange sacred blessings for homes, businesses, and special occasions.',
      features: [
        'Housewarming blessings',
        'Business opening ceremonies',
        'Marriage & relationship blessings',
        'Protection & prosperity rituals'
      ]
    },
    {
      icon: '📿',
      title: 'Spiritual Guidance',
      description: 'Personal spiritual counseling and guidance from experienced monks.',
      features: [
        'One-on-one spiritual consultations',
        'Meditation guidance & training',
        'Spiritual life coaching',
        'Religious ceremony explanations'
      ]
    },
    {
      icon: '🎊',
      title: 'Event Blessing Services',
      description: 'Professional blessing services for celebrations and special events.',
      features: [
        'Birthday celebrations & milestones',
        'Festival ceremonies',
        'Grand opening blessings',
        'Personal achievement ceremonies'
      ]
    },
    {
      icon: '📋',
      title: 'Ritual Documentation',
      description: 'Professional recording and documentation of your sacred ceremonies.',
      features: [
        'Video & photography services',
        'Ceremony documentation',
        'Archival storage & preservation',
        'Digital copies & certificates'
      ]
    }
  ];

  return (
    <main className={styles.main}>
      {/* Header */}
      <section className={styles.header}>
        <h1>Our Services</h1>
        <p>Professional monk services for spiritual ceremonies and rituals</p>
      </section>

      {/* Services Grid */}
      <section className={styles.servicesContainer}>
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceBox}>
              <div className={styles.serviceIcon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
              <ul className={styles.featuresList}>
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className={styles.processSection}>
        <h2>How We Work</h2>
        <div className={styles.processSteps}>
          <div className={styles.step}>
            <div className={styles.stepNumber}>01</div>
            <h3>Consultation</h3>
            <p>Discuss your ritual needs and spiritual requirements</p>
          </div>
          <div className={styles.arrow}>→</div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>02</div>
            <h3>Monk Selection</h3>
            <p>We match the perfect monks for your ceremony</p>
          </div>
          <div className={styles.arrow}>→</div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>03</div>
            <h3>Planning</h3>
            <p>Coordinate all details and logistics for your ritual</p>
          </div>
          <div className={styles.arrow}>→</div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>04</div>
            <h3>Ceremony</h3>
            <p>Execute your spiritual ceremony with care and reverence</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <h2>Ready to Schedule a Sacred Ceremony?</h2>
        <p>Let's help you find the perfect monks for your spiritual needs.</p>
        <a href="/contact" className={styles.ctaButton}>Contact Us Today</a>
      </section>
    </main>
  );
}
