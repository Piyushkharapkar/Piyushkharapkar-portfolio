import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiDatabase, FiGlobe } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "InterviewAce",
      description: "A full-stack mock interview platform to help job seekers practice and prepare for technical interviews. Features Google Gemini AI integration for tailored questions and intelligent feedback.",
      image: "https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Java", "Spring Boot", "React", "Google Gemini AI", "AssemblyAI", "JWT", "MySQL"],
      category: "Full Stack",
      githubLink: "https://github.com/piyushkharapkar/interviewace",
      liveLink: "https://interviewace-demo.netlify.app",
      features: [
        "AI-powered question generation",
        "Real-time speech-to-text transcription",
        "Secure JWT authentication",
        "Intelligent feedback system",
        "Mock interview simulation"
      ]
    },
    {
      id: 2,
      title: "AI-Powered Unit Test Case Generator",
      description: "A full-stack application that automatically generates test cases by connecting Google Gemini API with GitHub. Features OAuth authentication and responsive React frontend.",
      image: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Java", "Spring Boot", "React", "Google Gemini API", "GitHub API", "OAuth"],
      category: "Full Stack",
      githubLink: "https://github.com/piyushkharapkar/ai-test-generator",
      liveLink: "https://ai-test-generator-demo.netlify.app",
      features: [
        "Automatic test case generation",
        "GitHub integration",
        "OAuth authentication",
        "User-friendly interface",
        "Code processing and analysis"
      ]
    },
    {
      id: 3,
      title: "HealthFlow - Hospital Management System",
      description: "A comprehensive hospital management system built with Java Spring Boot using layered monolithic architecture. Features dedicated portals for patients, doctors, and administrators.",
      image: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Java", "Spring Boot", "MySQL", "HTML", "CSS", "JavaScript"],
      category: "Full Stack",
      githubLink: "https://github.com/piyushkharapkar/healthflow",
      liveLink: "https://healthflow-demo.netlify.app",
      features: [
        "Patient registration system",
        "Appointment booking",
        "Doctor and admin portals",
        "Insurance data management",
        "RESTful API design"
      ]
    },
  ];

  const categories = ["All", "Full Stack", "Frontend", "Backend"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Featured Projects</h2>
          <p>Showcase of my development work and technical capabilities</p>
        </motion.div>

        <motion.div
          className="project-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-actions">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn"
                    >
                      <FiGithub />
                    </a>
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn"
                    >
                      <FiExternalLink />
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <span className="project-category">{project.category}</span>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <li key={featureIndex}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-links">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FiGithub />
                    View Code
                  </a>
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link primary"
                  >
                    <FiExternalLink />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;