import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X } from 'lucide-react';

const navItems = [
  { id: 'about', label: '01', text: 'about' },
  { id: 'experience', label: '02', text: 'experience' },
  { id: 'projects', label: '03', text: 'projects' },
  { id: 'contact', label: '04', text: 'contact' }
];

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('about');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: theme === 'light' ? 'rgba(240, 243, 248, 0.88)' : 'rgba(11, 18, 32, 0.88)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)'
    }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
        <a href="#" className="logo" style={{
          fontFamily: 'var(--mono)',
          fontSize: '15px',
          fontWeight: 600,
          color: 'var(--text)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span className="dot" style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--teal)',
            boxShadow: '0 0 10px var(--teal)',
            animation: 'pulse 2.2s ease-in-out infinite'
          }}></span>
          maaz.dev
        </a>

        <div className="nav-right" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div className="navlinks" style={{ display: 'flex', gap: '28px', fontFamily: 'var(--mono)', fontSize: '13.5px' }}>
            {navItems.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{
                  color: activeSection === item.id ? 'var(--amber)' : 'var(--text-muted)',
                  fontWeight: activeSection === item.id ? 600 : 400,
                  transition: 'color 0.2s ease'
                }}
              >
                {item.label}<span style={{ color: activeSection === item.id ? 'var(--amber)' : 'var(--text-dim)' }}> {item.text}</span>
              </a>
            ))}
          </div>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            type="button"
            aria-label="Toggle theme"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--mono)',
              fontSize: '12px',
              color: 'var(--text-muted)',
              border: '1px solid var(--border)',
              borderRadius: '20px',
              padding: '6px 14px',
              background: 'var(--bg-panel)',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            {theme === 'light' ? (
              <>
                <Sun size={14} color="var(--amber)" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon size={14} color="var(--teal)" />
                <span>Dark</span>
              </>
            )}
          </button>

          {/* Mobile menu trigger */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'var(--text)',
              cursor: 'pointer'
            }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};
