import { motion } from 'framer-motion';
import { FiDownload, FiCheckCircle, FiAward, FiBookOpen } from 'react-icons/fi';
import './Resume.css';

const Resume = () => {
  const highlights = [
    "Computer Science Engineering student (AI & ML) with 8.14 SGPA at Jhulelal Institute of Technology",
    "Professional experience as Java Developer Intern at Infosys Springboard (September-November 2025)",
    "Developed 3+ major full-stack projects including AI-powered applications",
    "Expertise in Java, Spring Boot, React, Python, and modern web technologies",
    "Leadership experience as Basketball Community Head and Co-Editor at Encypherist",
    "Strong background in AI integration, OAuth authentication, and responsive web design"
  ];

  const education = [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering (AI and ML)",
      institution: "Jhulelal Institute of Technology",
      year: "Present",
      grade: "8.14 SGPA"
    },
    {
      degree: "Junior College - Science",
      institution: "Saraswati Integrated",
      year: "2022",
      grade: "82%"
    }
  ];

  const certifications = [
    "Full Stack Java Development",
    "AI and Machine Learning Integration",
    "Spring Boot Framework",
    "React.js and Modern Frontend Development",
    "Database Management (MySQL, MongoDB)",
    "RESTful API Development"
  ];

  const handleDownload = () => {
    try {
      // Create a temporary link element
      const link = document.createElement('a');
      link.href = '/Piyush_kharapkar-Full_Stack_Java_Developer.pdf';
      link.download = 'Piyush_Kharapkar_Resume.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback: open in new tab
      window.open('/Piyush_kharapkar-Full_Stack_Java_Developer.pdf', '_blank');
    }
  };


  return (
    <section id="resume" className="section resume">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Resume</h2>
          <p>Download my resume or view key highlights below</p>
        </motion.div>

        <div className="resume-content">
          <motion.div
            className="resume-summary"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="summary-header">
              <h3>Professional Summary</h3>
              <motion.button
                className="download-btn"
                onClick={handleDownload}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiDownload />
                Download Resume
              </motion.button>
            </div>

            <div className="highlights-list">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="highlight-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <FiCheckCircle className="highlight-icon" />
                  <p>{highlight}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="resume-details"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="detail-section">
              <div className="section-icon">
                <FiBookOpen />
              </div>
              <div className="section-content">
                <h4>Education</h4>
                {education.map((edu, index) => (
                  <div key={index} className="education-item">
                    <h5>{edu.degree}</h5>
                    <p className="institution">{edu.institution}</p>
                    <div className="education-meta">
                      <span className="year">{edu.year}</span>
                      <span className="grade">{edu.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <div className="section-icon">
                <FiAward />
              </div>
              <div className="section-content">
                <h4>Certifications</h4>
                <div className="certifications-grid">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      className="certification-item"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {cert}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="resume-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3>Ready to Work With Me?</h3>
            <p>
              I'm actively seeking opportunities to contribute to innovative projects 
              and grow as a developer. Let's connect and discuss how I can add value 
              to your team.
            </p>
            <div className="cta-actions">
              <button className="btn btn-primary" onClick={handleDownload}>
                <FiDownload />
                Get My Resume
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Contact Me
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;