import './index.css';
import React from "react";
import Aboutme from './component/Aboutme';
import Contact from './component/Contact';
import Main from './component/Main';
import Projects from './component/Projects';
import Resume from './component/Resume';
import Header from './component/header';
import { motion, useScroll, useSpring } from "framer-motion";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="App" style={{ background: 'var(--bg-deep)', color: '#fff' }}>
      <motion.div
        className="progress-bar-top"
        style={{
          scaleX,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'var(--primary)',
          transformOrigin: '0%',
          zIndex: 9999
        }}
      />
      
      <Header />
      <ToastContainer theme="dark" position="bottom-right" />
      <main>
        <Main />
        <Aboutme />
        <Resume />
        <Projects />
        <Contact />
      </main>
      
      <style>{`
        /* Global Styles Overrides */
        body {
          margin: 0;
          background-color: var(--bg-deep);
        }
        main {
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}

export default App;
