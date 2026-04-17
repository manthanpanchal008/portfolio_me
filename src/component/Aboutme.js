import React from "react";
import DownloadCv from "./DownloadCv";
import { motion } from "framer-motion";
import { User, Mail } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const Aboutme = () => {
  return (
    <section className="aboutme" id="Aboutme">
      <div className="container">
        <div className="headline mb-5">
           <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="name_color text-center"
            style={{ fontSize: '3rem', marginBottom: '1rem' }}
          >
            About Me
          </motion.h1>
          <div className="mx-auto" style={{ width: '60px', height: '4px', background: 'var(--primary)', borderRadius: '2px' }}></div>
        </div>
        
        <div className="row aboutme_main align-items-center">
          <motion.div 
            className="col-md-7"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="pe-lg-5">
              <h2 className="mb-4" style={{ fontSize: '2rem' }}>
                I'm <span className="name_color">Manthan Panchal</span>, a
                <span style={{ color: 'var(--text-main)' }}> Frontend Developer</span>
              </h2>
              <p className="mb-4" style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                I am a proactive Junior Developer with expertise in building and
                optimizing web applications using React. Graduating with a
                Master's in Computer Science with Merit from the University of
                Essex, I previously earned a Bachelor's in Information Technology
                with a notable CGPA of 8.62.
              </p>
              <p className="mb-5" style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                During my internship at Inexture Solution Pvt Ltd, I showcased my ability to collaborate with
                development teams, comprehend project requirements, and implement
                new features. My project involvement spans a diverse range, from MERN
                stack applications to React Redux-based e-commerce platforms.
              </p>
              
              <div className="d-flex gap-4">
                <DownloadCv />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="col-md-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
          
            <div className="card-premium">
              <ul className="list-unstyled mb-0">
                <li className="d-flex align-items-center gap-3 mb-4">
                  <div style={{ color: 'var(--primary)', padding: '10px', background: 'rgba(255,153,45,0.1)', borderRadius: '12px' }}>
                    <User size={20}  />
                  </div>
                  <div className="pl-3">
                    <div  style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Name</div>
                    <div style={{ fontWeight: '600' }}>Manthan Panchal</div>
                  </div>
                </li>
                <li className="d-flex align-items-center gap-3 mb-4">
                  <div style={{ color: 'var(--primary)', padding: '10px', background: 'rgba(255,153,45,0.1)', borderRadius: '12px' }}>
                    <Mail size={20} />
                  </div>
                  <div className="pl-3">
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Email</div>
                    <a className="text-light text-decoration-none" href="mailto:manthanpanchal008@gmail.com" style={{ fontWeight: '600' }}>
                      manthanpanchal008@gmail.com
                    </a>
                  </div>
                </li>
                <li className="d-flex align-items-center gap-3 mb-4">
                  <div style={{ color: 'var(--primary)', padding: '10px', background: 'rgba(255,153,45,0.1)', borderRadius: '12px' }}>
                    <FaLinkedin size={20} />
                  </div>
                  <div className="pl-3">
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>LinkedIn</div>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      className="text-light text-decoration-none"
                      href="https://www.linkedin.com/in/manthanpanchal008/"
                      style={{ fontWeight: '600' }}
                    >
                      linkedin.com/in/manthanpanchal
                    </a>
                  </div>
                </li>
                <li className="d-flex align-items-center gap-3">
                  <div style={{ color: 'var(--primary)', padding: '10px', background: 'rgba(255,153,45,0.1)', borderRadius: '12px' }}>
                    <FaGithub size={20} />
                  </div>
                  <div className="pl-3">
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Git</div>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      className="text-light text-decoration-none"
                      href="https://gitlab.com/manthanpanchal007"
                      style={{ fontWeight: '600' }}
                    >
                      gitlab.com/manthanpanchal
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Aboutme;
