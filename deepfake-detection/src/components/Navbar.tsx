import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

interface NavbarProps {
  currentPage?: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage = 'scan' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'scan', label: 'Scan', href: '/scan' },
    { id: 'pricing', label: 'Pricing', href: '/pricing' },
    { id: 'about', label: 'About', href: '/about' },
  ];

  const handleNavClick = (href: string) => {
    // Simple navigation - in production, this would use React Router
    console.log('Navigate to:', href);
    setIsMenuOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className="container">
        <div className={styles.navbarContent}>
          {/* Logo and Title */}
          <div className={styles.navbarBrand}>
            <div className={styles.navbarLogo}>
              <img src="/deepfake-logo.webp" alt="Deepfake Detection AI" />
            </div>
            <h1 className={styles.navbarTitle}>Deepfake Detection AI</h1>
          </div>

          {/* Desktop Menu */}
          <ul className={styles.navbarMenu}>
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.href)}
                  className={`${styles.navbarItem} ${currentPage === item.id ? styles.active : ''}`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            className={styles.mobileMenuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={styles.mobileMenu}>
            <ul className={styles.mobileMenuList}>
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className={`${styles.mobileMenuItem} ${currentPage === item.id ? styles.active : ''}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
