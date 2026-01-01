import styles from './about.module.css';

export default function About() {
  return (
    <main className={styles.main}>
      {/* Header */}
      <section className={styles.header}>
        <h1>About Monk Services</h1>
        <p>Transforming businesses through expertise and innovation</p>
      </section>

      {/* Mission Section */}
      <section className={styles.missionSection}>
        <div className={styles.container}>
          <div className={styles.missionContent}>
            <h2>Our Mission</h2>
            <p>
              At Monk Services, we are dedicated to helping organizations achieve their full potential through strategic consulting, innovative solutions, and unwavering commitment to excellence. We believe that every business has the capacity to transform and thrive when equipped with the right guidance and tools.
            </p>
            <p>
              Our mission is to be your trusted partner in navigating change, overcoming challenges, and seizing opportunities for growth and success.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.valuesSection}>
        <h2>Our Core Values</h2>
        <div className={styles.valuesGrid}>
          <div className={styles.valueCard}>
            <div className={styles.valueIcon}>🎯</div>
            <h3>Excellence</h3>
            <p>We strive for excellence in every project, delivering exceptional results that exceed expectations.</p>
          </div>
          <div className={styles.valueCard}>
            <div className={styles.valueIcon}>🤝</div>
            <h3>Integrity</h3>
            <p>We conduct our business with honesty, transparency, and ethical practices in all interactions.</p>
          </div>
          <div className={styles.valueCard}>
            <div className={styles.valueIcon}>💡</div>
            <h3>Innovation</h3>
            <p>We embrace creativity and forward-thinking approaches to solve complex business challenges.</p>
          </div>
          <div className={styles.valueCard}>
            <div className={styles.valueIcon}>🚀</div>
            <h3>Growth</h3>
            <p>We are committed to continuous improvement and helping our clients achieve sustainable growth.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.teamSection}>
        <h2>Why Choose Monk Services?</h2>
        <div className={styles.reasonsGrid}>
          <div className={styles.reasonCard}>
            <div className={styles.reasonNumber}>1</div>
            <h3>Industry Expertise</h3>
            <p>Decades of combined experience across multiple industries and business sectors.</p>
          </div>
          <div className={styles.reasonCard}>
            <div className={styles.reasonNumber}>2</div>
            <h3>Proven Track Record</h3>
            <p>Successful project completion and measurable results for hundreds of satisfied clients.</p>
          </div>
          <div className={styles.reasonCard}>
            <div className={styles.reasonNumber}>3</div>
            <h3>Customized Solutions</h3>
            <p>Tailored approaches that address your unique business challenges and goals.</p>
          </div>
          <div className={styles.reasonCard}>
            <div className={styles.reasonNumber}>4</div>
            <h3>Dedicated Support</h3>
            <p>24/7 availability and ongoing support to ensure your success at every stage.</p>
          </div>
          <div className={styles.reasonCard}>
            <div className={styles.reasonNumber}>5</div>
            <h3>Cutting-Edge Tools</h3>
            <p>Access to latest technologies and methodologies for optimal results.</p>
          </div>
          <div className={styles.reasonCard}>
            <div className={styles.reasonNumber}>6</div>
            <h3>Partnership Approach</h3>
            <p>We view our clients as partners, invested in your long-term success.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <h2>Let's Work Together</h2>
        <p>Ready to learn more about how Monk Services can help your organization?</p>
        <a href="/contact" className={styles.ctaButton}>Get in Touch</a>
      </section>
    </main>
  );
}
