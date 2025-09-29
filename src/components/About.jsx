import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiGlobe, FiUsers } from 'react-icons/fi';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: <FiCode />,
      title: "Full Stack Development",
      description: "Proficient in both frontend and backend technologies"
    },
    {
      icon: <FiDatabase />,
      title: "Database Management",
      description: "Experience with MySQL and database design"
    },
    {
      icon: <FiGlobe />,
      title: "Web Technologies",
      description: "Modern web development with React and REST APIs"
    },
    {
      icon: <FiUsers />,
      title: "Team Collaboration",
      description: "Strong communication and teamwork skills"
    }
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>About Me</h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="about-intro">
              <p>
                I'm a passionate <strong>Full Stack Java Developer</strong> currently pursuing my 
                <strong>Bachelor of Technology in Computer Science and Engineering (AI and ML)</strong> 
                at Jhulelal Institute of Technology with an 8.14 SGPA. I bring fresh perspectives 
                and enthusiasm to every project I work on.
              </p>
              
              <p>
                My journey in software development has led me to master <strong>Java, Python, Spring Boot, 
                React, and modern web technologies</strong>. I have hands-on experience from my internship 
                at <strong>Infosys Springboard</strong> where I worked as a Java Developer Intern on a 
                Local Service Finder and booking platform, collaborating with senior developers.
              </p>
              
              <p>
                Beyond coding, I'm actively involved in leadership roles as <strong>Basketball Community Head</strong> 
                and <strong>Co-Editor at Encypherist</strong>, organizing major tech events and managing teams. 
                I believe in continuous learning and contributing to innovative projects.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="highlights-grid">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="highlight-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="highlight-icon">
                    {highlight.icon}
                  </div>
                  <h4>{highlight.title}</h4>
                  <p>{highlight.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="about-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5+</div>
              <div className="stat-label">Technologies Mastered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">8.14</div>
              <div className="stat-label">Current SGPA</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2+</div>
              <div className="stat-label">Leadership Roles</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;