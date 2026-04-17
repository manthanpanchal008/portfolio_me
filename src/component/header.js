import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerOptions = ["Aboutme", "Resume", "Projects", "Contact"];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed-top transition-all duration-300 ${isScrolled ? 'glass py-3' : 'py-5'}`}
      style={{ transition: 'all 0.4s ease', borderBottom: isScrolled ? '1px solid var(--glass-border)' : 'none' }}
    >
      <div className="container d-flex justify-content-between align-items-center">
        <Link
          to="home"
          spy={true}
          smooth={true}
          offset={-100}
          duration={800}
          style={{ cursor: 'pointer', textDecoration: 'none' }}
        >
          <motion.h1 
            className="name_color mb-0" 
            style={{ fontSize: '1.8rem', fontWeight: '800' }}
            whileHover={{ scale: 1.05 }}
          >
            MANTHAN.
          </motion.h1>
        </Link>

        {/* Desktop Nav */}
        <nav className="d-none d-lg-block">
          <ul className="d-flex gap-5 mb-0 list-unstyled">
            {headerOptions.map((option, index) => (
              <li key={index}>
                <Link
                  activeClass="active-nav"
                  to={option}
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={800}
                  className="nav-link-premium"
                  style={{ 
                    cursor: 'pointer', 
                    color: 'var(--text-main)', 
                    textDecoration: 'none',
                    fontWeight: '500',
                    fontSize: '0.95rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}
                >
                  {option}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="btn d-lg-none text-light"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu d-lg-none glass"
            style={{ overflow: 'hidden', borderBottom: '1px solid var(--glass-border)' }}
          >
            <ul className="list-unstyled p-4 mb-0 d-flex flex-column gap-3">
              {headerOptions.map((option, index) => (
                <li key={index}>
                  <Link
                    to={option}
                    spy={true}
                    smooth={true}
                    offset={-100}
                    duration={800}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ fontSize: '1.2rem', color: '#fff', display: 'block', padding: '10px 0' }}
                  >
                    {option}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link-premium {
          position: relative;
          opacity: 0.7;
          transition: 0.3s;
          margin: 0 10px;
        }
        .nav-link-premium:hover, .active-nav {
          opacity: 1;
          color: var(--primary) !important;
        }
        .nav-link-premium::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: 0.3s;
        }
        .nav-link-premium:hover::after, .active-nav::after {
          width: 100%;
        }
      `}</style>
    </header>
  );
};

export default Header;
