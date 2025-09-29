import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi';
import { submitContactForm, testConnection } from '../lib/supabase';
import { sendContactNotification, sendEmailFallback } from '../lib/emailService';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null
  const [debugInfo, setDebugInfo] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setDebugInfo('Testing connection...');

    try {
      // Test connection first
      const connectionTest = await testConnection();
      if (!connectionTest) {
        setDebugInfo('❌ Database connection failed');
        throw new Error('Cannot connect to database');
      }
      
      setDebugInfo('✅ Connected! Submitting form...');
      
      // Submit to Supabase database
      const dbResult = await submitContactForm(formData);
      
      if (dbResult.success) {
        setDebugInfo('✅ Form submitted to database!');
        
        // Try to send email notification
        const emailResult = await sendContactNotification(formData);
        
        if (!emailResult.success) {
          // If email service fails, use fallback
          console.log('Email service failed, using fallback...');
          setDebugInfo('✅ Form saved! Email notification pending...');
          await sendEmailFallback(formData);
        }
        
        // Success - reset form and show success message
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        
        setSubmitStatus('success');
        setDebugInfo('');
      } else {
        throw new Error(dbResult.error || 'Failed to submit form');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      setDebugInfo(`❌ Error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: "Email",
      value: "piyushkharapkar@gmail.com",
      link: "mailto:piyushkharapkar@gmail.com"
    },
    {
      icon: <FiPhone />,
      title: "Phone",
      value: "+91 9322813655",
      link: ""
    },
    {
      icon: <FiMapPin />,
      title: "Location",
      value: "Nagpur, Maharashtra, India",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <FiLinkedin />,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/piyush-kharapkar-861573274/",
      color: "#0077b5"
    },
    {
      icon: <FiGithub />,
      name: "GitHub",
      url: "https://github.com/Piyushkharapkar",
      color: "#333"
    },
    {
      icon: <FiMail />,
      name: "Email",
      url: "mailto:piyushkharapkar@gmail.com",
      color: "#ea4335"
    }
  ];

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Get In Touch</h2>
          <p>Let's connect and discuss opportunities to work together</p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="info-header">
              <h3>Let's Start a Conversation</h3>
              <p>
                I'm always excited to discuss new opportunities, projects, or just 
                chat about technology. Feel free to reach out!
              </p>
            </div>

            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="contact-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="contact-icon">
                    {info.icon}
                  </div>
                  <div className="contact-content">
                    <h4>{info.title}</h4>
                    <a href={info.link} className="contact-link">
                      {info.value}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="social-section">
              <h4>Connect with me</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{ '--social-color': social.color }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {social.icon}
                    <span>{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What would you like to discuss?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <motion.button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend />
                    Send Message
                  </>
                )}
              </motion.button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <motion.div
                  className="status-message success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ✅ Thank you! Your message has been sent successfully. I'll get back to you soon!
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  className="status-message error"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ❌ Sorry, there was an error sending your message. Please try again or contact me directly.
                </motion.div>
              )}

              {/* Debug Info (remove in production) */}
              {debugInfo && (
                <motion.div
                  className="status-message"
                  style={{ 
                    background: 'rgba(59, 130, 246, 0.1)', 
                    color: '#3b82f6',
                    border: '1px solid rgba(59, 130, 246, 0.2)',
                    fontSize: '0.9rem'
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {debugInfo}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;