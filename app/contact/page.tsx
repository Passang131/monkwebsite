'use client';

import { useState } from 'react';
import styles from './contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        subject: '',
        message: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <main className={styles.main}>
      {/* Header */}
      <section className={styles.header}>
        <h1>Contact Us</h1>
        <p>Get in touch with our team today</p>
      </section>

      {/* Contact Section */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          {/* Contact Info */}
          <div className={styles.contactInfo}>
            <h2>Let's Connect</h2>
            <p>We'd love to hear from you. Reach out to us with any questions or inquiries.</p>
            
            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>📍</div>
                <h3>Location</h3>
                <p>New York, NY<br/>United States</p>
              </div>
              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>📧</div>
                <h3>Email</h3>
                <p>
                  <a href="mailto:info@monkservices.com">info@monkservices.com</a><br/>
                  <a href="mailto:support@monkservices.com">support@monkservices.com</a>
                </p>
              </div>
              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>📞</div>
                <h3>Phone</h3>
                <p>
                  <a href="tel:+12125551234">+1 (212) 555-1234</a><br/>
                  <a href="tel:+12125555678">+1 (212) 555-5678</a>
                </p>
              </div>
              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>🕐</div>
                <h3>Business Hours</h3>
                <p>Mon - Fri: 9:00 AM - 6:00 PM<br/>24/7 Emergency Support Available</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.formContainer}>
            <h2>Send us a Message</h2>
            {submitted && (
              <div className={styles.successMessage}>
                ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
              </div>
            )}
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="company">Company Name</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="finding">Finding Monks for Rituals</option>
                  <option value="planning">Ritual Planning & Coordination</option>
                  <option value="blessing">Blessing Ceremonies</option>
                  <option value="guidance">Spiritual Guidance</option>
                  <option value="event">Event Blessing Services</option>
                  <option value="documentation">Ritual Documentation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your project..."
                  rows={6}
                ></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <h2>Frequently Asked Questions</h2>
        <div className={styles.faqGrid}>
          <div className={styles.faqItem}>
            <h3>How long does a typical project take?</h3>
            <p>Project timelines vary based on scope and complexity. Most projects range from 4-16 weeks. We'll provide a detailed timeline during our initial consultation.</p>
          </div>
          <div className={styles.faqItem}>
            <h3>Do you offer ongoing support?</h3>
            <p>Yes! We provide comprehensive post-project support packages tailored to your needs, including maintenance, optimization, and strategic guidance.</p>
          </div>
          <div className={styles.faqItem}>
            <h3>Can you work with remote teams?</h3>
            <p>Absolutely. We have extensive experience working with distributed teams and can adapt our delivery methods to fit your organization's needs.</p>
          </div>
          <div className={styles.faqItem}>
            <h3>What industries do you serve?</h3>
            <p>We work across diverse industries including finance, healthcare, technology, manufacturing, retail, and more. Our expertise spans multiple sectors.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
