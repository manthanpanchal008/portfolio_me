import React from "react";
import DownloadCv from "./DownloadCv";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Code2 } from "lucide-react";

const Resume = () => {
  const progress = [
    { name: "HTML", per: "90%" },
    { name: "CSS", per: "75%" },
    { name: "Javascript", per: "80%" },
    { name: "Bootstrap", per: "90%" },
    { name: "React", per: "70%" },
    { name: "Typescript", per: "60%" },
    { name: "Node", per: "50%" }
  ];

  const education = [
    {
      year: "2022 - 2023",
      degree: "Master's",
      field: "Advance computer science",
      uni: "University of Essex",
      desc: "Developed deep understanding of advanced computing concepts, focusing on web architecture and React performance."
    },
    {
      year: "2019 - 2022",
      degree: "Bachelor's",
      field: "Information Technology",
      uni: "Silver Oak University",
      desc: "Gained core IT knowledge with a focus on web development technologies and software engineering principles."
    }
  ];

  const experience = [
    {
      year: "Jan 2024 - Present",
      role: "Full stack Developer",
      company: "Banana Apps Ltd",
      desc: "Designing and developing robust web applications using React. Implementing UI guidelines and integrating complex JS libraries."
    },
    {
      year: "Jan 2022 - June 2022",
      role: "Jr. Frontend Developer",
      company: "Inexture Solution Pvt. Ltd.",
      desc: "Built scalable web apps and collaborated with teams to ensure high-performance UI implementation."
    }
  ];

  return (
    <section className="resume" id="Resume" style={{ background: 'var(--bg-card)' }}>
      <div className="container">
        <div className="headline mb-5 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="name_color"
            style={{ fontSize: '3rem' }}
          >
            Resume
          </motion.h1>
          <div className="mx-auto" style={{ width: '60px', height: '4px', background: 'var(--primary)', borderRadius: '2px' }}></div>
        </div>

        <div className="row g-5">
          {/* Experience & Education */}
          <div className="col-lg-6">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div style={{ color: 'var(--primary)', background: 'rgba(255,153,45,0.1)', padding: '10px', borderRadius: '12px' }}>
                <Briefcase size={24} />
              </div>
              <h2 className="mb-0">Experience</h2>
            </div>
            {experience.map((exp, index) => (
              <motion.div 
                className="resume-item card-premium mb-4"
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: '600' }}>{exp.year}</span>
                <h4 className="mt-2">{exp.role}</h4>
                <p className="name_color mb-3" style={{ fontWeight: '500' }}>{exp.company}</p>
                <p className="mb-0" style={{ color: 'var(--text-muted)' }}>{exp.desc}</p>
              </motion.div>
            ))}

            <div className="d-flex align-items-center gap-3 mb-4 mt-5">
              <div style={{ color: 'var(--primary)', background: 'rgba(255,153,45,0.1)', padding: '10px', borderRadius: '12px' }}>
                <GraduationCap size={24} />
              </div>
              <h2 className="mb-0">Education</h2>
            </div>
            {education.map((edu, index) => (
              <motion.div 
                className="resume-item card-premium mb-4"
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: '600' }}>{edu.year}</span>
                <h4 className="mt-2">{edu.degree} in {edu.field}</h4>
                <p className="name_color mb-3" style={{ fontWeight: '500' }}>{edu.uni}</p>
                <p className="mb-0" style={{ color: 'var(--text-muted)' }}>{edu.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Skills */}
          <div className="col-lg-6">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div style={{ color: 'var(--primary)', background: 'rgba(255,153,45,0.1)', padding: '10px', borderRadius: '12px' }}>
                <Code2 size={24} />
              </div>
              <h2 className="mb-0">Technical Skills</h2>
            </div>
            <div className="card-premium">
              {progress.map((skill, index) => (
                <div className="skill-wrapper mb-4" key={index}>
                  <div className="d-flex justify-content-between mb-2">
                    <span style={{ fontWeight: '600' }}>{skill.name}</span>
                    <span style={{ color: 'var(--primary)' }}>{skill.per}</span>
                  </div>
                  <div style={{ background: '#222', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.per }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      style={{ background: 'var(--primary)', height: '100%', borderRadius: '4px' }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <motion.div 
              className="mt-5 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <DownloadCv />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
