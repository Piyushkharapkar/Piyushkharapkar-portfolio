import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiBriefcase, FiCode, FiUsers, FiTrendingUp } from 'react-icons/fi';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: "Java Developer Intern",
      company: "Infosys Springboard",
      duration: "September 2025 - November 2025",
      location: "Remote",
      type: "Internship",
      description: "Worked on developing a comprehensive Local Service Finder and booking platform, gaining hands-on experience in full-stack Java development and modern web technologies.",
      responsibilities: [
        "Developed backend services using Java and Spring Boot framework",
        "Implemented service discovery and booking functionality",
        "Collaborated with senior developers on platform architecture",
        "Built RESTful APIs for service management and user interactions",
        "Worked on database design and optimization for service listings",
        "Participated in code reviews and agile development practices"
      ],
      technologies: ["Java", "Spring Boot", "MySQL", "REST APIs", "Git", "Agile Methodology"],
      achievements: [
        "Successfully delivered key features for the booking platform",
        "Improved code quality through peer reviews and best practices",
        "Gained practical experience in enterprise-level development"
      ]
    },
    {
      id: 2,
      title: "Web Developer",
      company: "Ace Tech Pvt. Ltd.",
      duration: "March 2024 - April 2024",
      location: "On-site",
      type: "Internship",
      description: "Gained foundational experience in web development, working on responsive web applications and collaborating with development teams.",
      responsibilities: [
        "Developed responsive and user-friendly web pages using HTML, CSS, and JavaScript",
        "Collaborated with senior developers to implement interactive features",
        "Optimized website performance and ensured cross-browser compatibility",
        "Assisted in debugging and troubleshooting code issues",
        "Learned modern web design techniques and best practices"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Git"],
      achievements: [
        "Enhanced skills in modern web development techniques",
        "Successfully completed assigned projects within deadlines",
        "Improved understanding of frontend development workflows"
      ]
    }
  ];

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Professional Experience</h2>
          <p>My journey in software development and internship experiences</p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="experience-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="experience-card">
                <div className="experience-header">
                  <div className="experience-icon">
                    <FiBriefcase />
                  </div>
                  <div className="experience-meta">
                    <h3>{exp.title}</h3>
                    <h4>{exp.company}</h4>
                    <div className="experience-details">
                      <span className="duration">
                        <FiCalendar />
                        {exp.duration}
                      </span>
                      <span className="location">
                        <FiMapPin />
                        {exp.location}
                      </span>
                      <span className={`type ${exp.type.toLowerCase()}`}>
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="experience-content">
                  <p className="experience-description">{exp.description}</p>

                  <div className="experience-section">
                    <h5>
                      <FiCode />
                      Key Responsibilities
                    </h5>
                    <ul className="responsibilities-list">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li key={idx}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="experience-section">
                    <h5>
                      <FiTrendingUp />
                      Technologies Used
                    </h5>
                    <div className="technologies-list">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="experience-section">
                    <h5>
                      <FiUsers />
                      Key Achievements
                    </h5>
                    <ul className="achievements-list">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;