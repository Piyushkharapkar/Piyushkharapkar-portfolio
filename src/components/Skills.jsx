import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiGlobe, FiTool, FiZap, FiCpu } from 'react-icons/fi';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      icon: <FiCode />,
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 90 },
        { name: "Python", level: 80 },
        { name: "JavaScript", level: 85 },
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "SQL", level: 85 }
      ]
    },
    {
      icon: <FiGlobe />,
      title: "Frontend Technologies",
      skills: [
        { name: "React.js", level: 85 },
        { name: "Tailwind CSS", level: 80 },
        { name: "Responsive Design", level: 90 },
        { name: "REST API Integration", level: 75 }
      ]
    },
    {
      icon: <FiDatabase />,
      title: "Backend & Database",
      skills: [
        { name: "Spring Boot", level: 80 },
        { name: "MySQL", level: 85 },
        { name: "MongoDB", level: 75 },
        { name: "REST APIs", level: 80 },
        { name: "JWT Authentication", level: 80 }
      ]
    },
    {
      icon: <FiTool />,
      title: "Tools & Technologies",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "IntelliJ IDEA", level: 85 },
        { name: "Postman", level: 80 },
        { name: "Google Gemini AI", level: 70 }
      ]
    }
  ];

  const learningTech = [
    "Google Gemini AI",
    "AssemblyAI",
    "OAuth Integration",
    "Microservices",
    "Docker",
    "AWS Cloud",
    "Advanced AI/ML",
    "Next.js"
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Technical Arsenal</h2>
          <p>Technologies I use to bring ideas to life</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="skills-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: (categoryIndex * 0.1) + (skillIndex * 0.05) 
                    }}
                    viewport={{ once: true }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1.5, 
                          delay: (categoryIndex * 0.1) + (skillIndex * 0.1),
                          ease: "easeOut"
                        }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-summary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="summary-content">
            <h3>
              <FiZap />
              Continuous Learning Journey
            </h3>
            <p>
              Technology evolves rapidly, and so do I! As a passionate developer, I'm constantly 
              exploring new frameworks, tools, and methodologies. My learning mindset drives me 
              to stay ahead of industry trends and deliver cutting-edge solutions.
            </p>
            
            <div className="learning-focus">
              {learningTech.map((tech, index) => (
                <motion.span 
                  key={index}
                  className="focus-tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            <div className="tech-icons">
              <motion.div 
                className="tech-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <FiCode />
              </motion.div>
              <motion.div 
                className="tech-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <FiDatabase />
              </motion.div>
              <motion.div 
                className="tech-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <FiGlobe />
              </motion.div>
              <motion.div 
                className="tech-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <FiCpu />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;