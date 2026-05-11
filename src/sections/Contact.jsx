import { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { CONTACT_INFO } from '../data/constants';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm]   = useState({ name: '', email: '', message: '' });
  const [sent, setSent]   = useState(false);
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className={`${styles.contact} section-padding`}>
      <AnimatedSection>
        <p className={styles.label}>// Contact</p>
        <h2 className={styles.title}>Let's Connect</h2>
        <div className={styles.divider} />
        <p className={styles.sub}>Have a project in mind? Let's build something amazing together.</p>
      </AnimatedSection>

      <div className={styles.grid}>
        {/* Info */}
        <AnimatedSection delay={100}>
          <div className={styles.info}>
            {CONTACT_INFO.map(({ icon, label, value }) => (
              <div key={label} className={styles.infoItem}>
                <div className={styles.infoIcon}>{icon}</div>
                <div>
                  <div className={styles.infoLabel}>{label}</div>
                  <div className={styles.infoValue}>{value}</div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Form */}
        <AnimatedSection delay={200}>
          <div className={styles.form}>
            <input
              className={styles.input}
              placeholder="Your Name"
              value={form.name}
              onChange={update('name')}
            />
            <input
              className={styles.input}
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={update('email')}
            />
            <textarea
              className={styles.textarea}
              placeholder="Your Message..."
              value={form.message}
              onChange={update('message')}
            />
            {error && <p className={styles.error}>{error}</p>}
            {sent ? (
              <div className={styles.success}>
                ✅ Message sent! I'll get back to you soon.
              </div>
            ) : (
              <button className={styles.btn} onClick={handleSend}>
                Send Message →
              </button>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
