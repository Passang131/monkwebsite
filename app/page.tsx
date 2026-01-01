import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Welcome to Monk Services</h1>
          <p>Transforming businesses through expert consulting and digital innovation</p>
          <div className={styles.ctaButtons}>
            <Link href="/services" className={`${styles.btn} ${styles.btnPrimary}`}>
              Explore Services
            </Link>
            <Link href="/contact" className={`${styles.btn} ${styles.btnSecondary}`}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className={styles.servicesPreview}>
        <h2>Our Services</h2>
        <div className={styles.servicesGrid}>
          <div className={styles.serviceCard}>
            <div className={styles.icon}>�</div>
            <h3>Finding Monks for Rituals</h3>
            <p>Connect with qualified monks for your spiritual ceremonies and rituals</p>
          </div>
          <div className={styles.serviceCard}>
            <div className={styles.icon}>⛩️</div>
            <h3>Ritual Planning & Coordination</h3>
            <p>Complete organization and management of spiritual ceremonies and events</p>
          </div>
          <div className={styles.serviceCard}>
            <div className={styles.icon}>✨</div>
            <h3>Blessing Ceremonies</h3>
            <p>Arrange sacred blessings for homes, businesses, and special occasions</p>
          </div>
          <div className={styles.serviceCard}>
            <div className={styles.icon}>📿</div>
            <h3>Spiritual Guidance</h3>
            <p>Connect with monks for personal spiritual counseling and meditation guidance</p>
          </div>
        </div>
        <Link href="/services" className={styles.viewAllLink}>
          View All Services →
        </Link>
      </section>

      {/* Why Choose Us */}
      <section className={styles.whyUs}>
        <h2>Why Choose Monk Services?</h2>
        <div className={styles.featuresList}>
          <div className={styles.feature}>
            <h4>✓ Expert Team</h4>
            <p>Seasoned professionals with decades of industry experience</p>
          </div>
          <div className={styles.feature}>
            <h4>✓ Proven Results</h4>
            <p>Consistent track record of successful project delivery</p>
          </div>
          <div className={styles.feature}>
            <h4>✓ Custom Solutions</h4>
            <p>Tailored approaches designed for your unique challenges</p>
          </div>
          <div className={styles.feature}>
            <h4>✓ 24/7 Support</h4>
            <p>Dedicated support team always ready to assist</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <h2>Ready to Transform Your Business?</h2>
        <p>Let's discuss how Monk Services can help you achieve your goals.</p>
        <Link href="/contact" className={`${styles.btn} ${styles.btnLarge}`}>
          Contact Us Today
        </Link>
      </section>
    </main>
  );
}
