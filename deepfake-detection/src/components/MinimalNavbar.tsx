import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './MinimalNavbar.module.css';

interface MinimalNavbarProps {
  currentPage?: string;
  userRole?: 'user' | 'admin' | null;
  onLogout?: () => void;
}

const MinimalNavbar: React.FC<MinimalNavbarProps> = ({ 
  currentPage = 'scan', 
  userRole = null,
  onLogout 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'scan', label: 'Scan', href: '/scan' },
    { id: 'dashboard', label: 'Dashboard', href: '/dashboard', requiresAuth: true },
    { id: 'login', label: 'Login', href: '/login', requiresGuest: true },
    { id: 'admin', label: 'Admin', href: '/admin', requiresAdmin: true },
  ];

  const filteredMenuItems = menuItems.filter(item => {
    if (item.requiresGuest && userRole) return false;
    if (item.requiresAuth && !userRole) return false;
    if (item.requiresAdmin && userRole !== 'admin') return false;
    return true;
  });

  const handleNavClick = (href: string) => {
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
              <img src="/deepfake-logo.webp" alt="DEEPfakeAI" />
            </div>
            <h1 className={styles.navbarTitle}>DEEPfakeAI</h1>
          </div>

          {/* Desktop Menu */}
          <ul className={styles.navbarMenu}>
            {filteredMenuItems.map((item) => (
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

          {/* User Menu */}
          {userRole && (
            <div className={styles.userMenu}>
              <span className={styles.userRole}>{userRole}</span>
              {onLogout && (
                <button onClick={onLogout} className={styles.logoutButton}>
                  Logout
                </button>
              )}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className={styles.mobileMenuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={styles.mobileMenu}>
            <ul className={styles.mobileMenuList}>
              {filteredMenuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className={`${styles.mobileMenuItem} ${currentPage === item.id ? styles.active : ''}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              {userRole && onLogout && (
                <li>
                  <button onClick={onLogout} className={styles.mobileLogoutButton}>
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default MinimalNavbar;
