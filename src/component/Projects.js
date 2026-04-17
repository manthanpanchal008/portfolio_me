import React, { useState, useEffect, useMemo } from "react";
import porfolioImg from "../assests/images/portfolio-3.png";
import axios from "axios";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const [projectImages, setProjectImages] = useState([]);
  const projects = useMemo(() => [
    {
      title: "Dura diamond Healthcare",
      tags: ["React", "Redux", "Node"],
      link: "https://www.healthpartnersgroup.com/",
    },
    {
      title: "London GP",
      tags: ["React", "Bootstrap", "Node"],
      link: "https://www.thelondongeneralpractice.com/",
    },
    {
      title: "Molla",
      tags: ["React", "Vercel", "JSON Server"],
      link: "https://molla-nu.vercel.app/",
    },
    {
      title: "Responsive UI",
      tags: ["HTML", "CSS", "JS"],
      link: "https://ui-responisive.vercel.app/",
    },
    {
      title: "Weather Application",
      tags: ["React", "API"],
      link: "https://wether-app-six-xi.vercel.app/",
    },
    {
      title: "Image Application",
      tags: ["React", "Axios"],
      link: "https://photo-app-ochre.vercel.app/",
    },
  ], []);

  useEffect(() => {
    const fetchProjectImages = async () => {
      const images = await Promise.all(
        projects.map(async (project) => {
          try {
            const response = await axios.get(
              `https://api.microlink.io?url=${encodeURIComponent(project.link)}&screenshot=true`
            );
            return response.data.data.screenshot.url;
          } catch (error) {
            return porfolioImg;
          }
        })
      );
      setProjectImages(images);
    };
    fetchProjectImages();
  }, [projects]);

  return (
    <section className="projects" id="Projects">
      <div className="container">
        <div className="headline mb-5 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="name_color"
            style={{ fontSize: '3rem' }}
          >
            Featured Projects
          </motion.h1>
          <p style={{ color: 'var(--text-muted)' }}>A collection of my recent work and experiments</p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <motion.div 
              className="col-lg-4 col-md-6" 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="card-premium h-100 p-0 overflow-hidden">
                <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                  <img 
                    src={projectImages[index] || porfolioImg} 
                    alt={project.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    className="project-image"
                  />
                  <div className="project-overlay glass d-flex align-items-center justify-content-center" style={{ 
                    position: 'absolute', 
                    top: 0, left: 0, right: 0, bottom: 0,
                    opacity: 0, transition: '0.3s'
                  }}>
                    <a href={project.link} target="_blank" rel="noreferrer" className="btn-premium btn-primary-filled">
                      View Live <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="mb-2">{project.title}</h3>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag, i) => (
                      <span key={i} style={{ 
                        fontSize: '0.7rem', 
                        padding: '4px 10px', 
                        background: 'rgba(255,153,45,0.1)', 
                        color: 'var(--primary)',
                        borderRadius: '20px',
                        fontWeight: '600'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} target="_blank" rel="noreferrer" className="text-light text-decoration-none d-flex align-items-center gap-2" style={{ fontWeight: '500' }}>
                    View Project <ExternalLink size={16} className="name_color" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-5 text-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-premium btn-secondary-outline"
          >
            View More on GitHub
          </motion.button>
        </div>
      </div>
      <style>{`
        .card-premium:hover .project-overlay {
          opacity: 1 !important;
        }
        .card-premium:hover .project-image {
          transform: scale(1.1);
          transition: 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </section>
  );
};

export default Projects;
