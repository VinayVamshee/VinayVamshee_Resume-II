import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSun, FaMoon, FaHome, FaUser, FaLayerGroup } from 'react-icons/fa';

export default function Menu() {
  const [theme, setTheme] = useState(localStorage.getItem('portfolio-theme') || 'dark');

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <motion.div
      className="nav-container"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="nav-bar" aria-label="Primary Navigation">
        <NavLink to="/" className="nav-brand">
          Vinay Vamshee
        </NavLink>

        <div className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            <span className="nav-link-icon" aria-hidden="true"><FaHome /></span>
            <span>Home</span>
          </NavLink>
          <NavLink
            to="/About"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            <span className="nav-link-icon" aria-hidden="true"><FaUser /></span>
            <span>About</span>
          </NavLink>
          <NavLink
            to="/Projects"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            <span className="nav-link-icon" aria-hidden="true"><FaLayerGroup /></span>
            <span>Projects</span>
          </NavLink>

          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <FaSun size={15} /> : <FaMoon size={15} />}
          </button>
        </div>
      </nav>
    </motion.div>
  );
}
