import React from "react";
import profilePhoto from "../assests/images/user_profile.jpg";
import DownloadCv from "./DownloadCv";
import { Link } from "react-scroll";
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import Floating3D from './Floating3D';
import { ArrowRight } from 'lucide-react';

const Main = () => {
  return (
    <section className="hero-section" id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '140px', paddingBottom: '100px' }}>
      <div className="container">
        <div className="row align-items-center g-5">
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="hero-content">
              <motion.h4 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-4"
                style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '5px', fontWeight: '500', color: 'var(--primary)' }}
              >
                Welcome to my world<span className="text-white">!</span>
              </motion.h4>
              <h1 style={{ fontSize: 'calc(2.5rem + 2vw)', lineHeight: 1.1, marginBottom: '25px', fontWeight: '800' }}>
                HII, I am <span className="name_color">Manthan Panchal</span>
              </h1>
              <div style={{ minHeight: '100px' }}>
                <h2 style={{ fontSize: 'calc(1.5rem + 1vw)', fontWeight: '400', color: 'var(--text-muted)', marginBottom: '50px' }}>
                  <TypeAnimation
                    sequence={[
                      'Creative Web Developer',
                      1000, 
                      'Full stack Architect',
                      1000,
                      'Frontend Specialist',
                      1000,
                      'Backend Enthusiast',
                      1000
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                  />
                </h2>
              </div>
              
              <div className="hero-btns d-flex flex-wrap gap-4 align-items-center mt-4">
                <DownloadCv />

                <Link
                  className="btn-premium btn-secondary-outline"
                  activeClass="active"
                  to="Projects"
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={800}
                >
                  View My Work <ArrowRight size={22} />
                </Link>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="hero-visual" style={{ position: 'relative', width: '100%', height: '550px' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
                <Floating3D />
              </div>
              
              <div 
                className="profile-container" 
                style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: '50%', 
                  transform: 'translate(-50%, -50%)',
                  width: '420px',
                  height: '420px',
                  zIndex: 2,
                }}
              >
                {/* Decorative Rings */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: 'absolute',
                    top: '-20px', left: '-20px', right: '-20px', bottom: '-20px',
                    border: '1px dashed var(--primary-glow)',
                    borderRadius: '50%',
                    opacity: 0.3
                  }}
                />
                
                <div style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%', // Circular frame for a professional headshot look
                  overflow: 'hidden',
                  border: '4px solid var(--glass-border)',
                  boxShadow: '0 0 50px var(--primary-glow)',
                  background: 'var(--bg-card)',
                  position: 'relative'
                }}>
                  <img 
                    className="avatar-img" 
                    src={profilePhoto} 
                    alt="Manthan Panchal" 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      filter: 'contrast(1.05) brightness(1.02)', // Subtle enhancement
                    }} 
                  />
                  {/* Gradient Overlay to blend lower part */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '30%',
                    background: 'linear-gradient(to top, var(--bg-deep), transparent)',
                    opacity: 0.6
                  }} />
                </div>
                
                {/* Floating Glow Dots */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      y: [0, -20, 0],
                      x: [0, 10, 0],
                      opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{ 
                      duration: 3 + i, 
                      repeat: Infinity,
                      delay: i * 0.5
                    }}
                    style={{
                      position: 'absolute',
                      width: '12px', height: '12px',
                      background: 'var(--primary)',
                      borderRadius: '50%',
                      filter: 'blur(4px)',
                      top: `${20 + i * 30}%`,
                      left: i % 2 === 0 ? '-10%' : '105%'
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          style={{ 
            position: 'absolute', 
            bottom: '40px', 
            left: '50%', 
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            color: 'var(--text-muted)'
          }}
        >
          <span style={{ fontSize: '0.75rem', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: '600' }}>Explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowRight size={26} style={{ transform: 'rotate(90deg)', color: 'var(--primary)' }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Main;
