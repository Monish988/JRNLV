import React, { useEffect, useState } from 'react';
import { BookOpen, User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navBtnBase = {
  border: 'none',
  fontSize: '0.85rem',
  fontWeight: 500,
  cursor: 'pointer',
  padding: '8px 16px',
  borderRadius: '6px',
  transition: 'all 0.2s ease',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'inherit',
};

export default function TopNav({ currentView, setView }) {
  const { user, logout } = useAuth();
  const navItems = ['Home', 'Insights', 'Journal', 'History', 'Settings'];
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [menuOpen]);

  const go = (item) => {
    setView(item.toLowerCase());
    setMenuOpen(false);
  };

  const navButtonStyle = (item) => {
    const active = currentView === item.toLowerCase();
    return {
      ...navBtnBase,
      background: active ? 'var(--accent-light)' : 'transparent',
      color: active ? 'var(--accent)' : 'var(--text-muted)',
    };
  };

  return (
    <div className="top-nav-wrap">
      <nav className="top-nav" aria-label="Main">
        <div
          onClick={() => go('Home')}
          onKeyDown={(e) => e.key === 'Enter' && go('Home')}
          role="button"
          tabIndex={0}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flexShrink: 0 }}
        >
          <BookOpen size={20} color="var(--accent)" aria-hidden />
          <h1 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 700, letterSpacing: '-0.5px' }}>Aura</h1>
        </div>

        <div className="top-nav__links top-nav__links--desktop">
          {navItems.map((item) => (
            <button key={item} type="button" onClick={() => go(item)} style={navButtonStyle(item)}>
              {item}
            </button>
          ))}
        </div>

        <div className="top-nav__user">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div
              style={{
                background: 'var(--accent-light)',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <User size={16} color="var(--accent)" aria-hidden />
            </div>
            <span className="top-nav__user-label">{user?.name || 'User'}</span>
          </div>

          <button
            type="button"
            className="top-nav__menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            type="button"
            onClick={logout}
            style={{
              background: 'transparent',
              border: '1px solid var(--surface-border)',
              borderRadius: '6px',
              padding: '6px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              transition: 'border-color 0.2s',
            }}
            title="Sign out"
          >
            <LogOut size={14} aria-hidden />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="top-nav__sheet" id="mobile-nav-menu">
          {navItems.map((item) => (
            <button key={item} type="button" onClick={() => go(item)} style={navButtonStyle(item)}>
              {item}
            </button>
          ))}
          <div className="top-nav__sheet-user">
            <User size={16} color="var(--accent)" aria-hidden />
            <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{user?.name || 'User'}</span>
          </div>
        </div>
      )}
    </div>
  );
}
