import { useState, useEffect, type CSSProperties } from 'react';
import { BrandLogo } from './BrandLogo';
import iconSearch from '../assets/icon-search.svg';
import { NAV_ITEMS } from '../data/catalog';

interface HeaderProps {
  cartCount: number;
  searchOpen: boolean;
  searchQuery: string;
  onToggleSearch: () => void;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
}

export function Header({
  cartCount,
  searchOpen,
  searchQuery,
  onToggleSearch,
  onSearchChange,
  onOpenCart,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header" id="top">
      <div className="header-grid-bar">
        <a className="header-logo-cell" href="#top" aria-label="Home">
          <BrandLogo variant="header" />
        </a>

        <nav className="header-nav-group" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.index}
              className="header-nav-cell archivo"
              href={item.href}
              style={{ '--nav-width': `${item.width}px` } as CSSProperties}
            >
              <span className="header-nav-index">{item.index}</span>
              <span className="header-nav-label">{item.label}</span>
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`header-search-cell${searchOpen ? ' is-open' : ''}`}
          aria-label="Search compounds"
          aria-expanded={searchOpen}
          onClick={() => {
            setMenuOpen(false);
            onToggleSearch();
          }}
        >
          <img alt="" className="header-search-icon" src={iconSearch} />
        </button>

        <button
          type="button"
          className={`header-menu-cell archivo${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="header-menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="header-menu-text">{menuOpen ? 'Close' : 'Menu'}</span>
        </button>

        <button
          type="button"
          className="header-cart-cell archivo"
          onClick={() => {
            setMenuOpen(false);
            onOpenCart();
          }}
          aria-label={`Open cart with ${cartCount} items`}
        >
          <span className="header-cart-label">Cart</span>
          <span className="header-cart-badge">{cartCount}</span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          className="header-mobile-nav"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.index}
              className="header-mobile-nav-link archivo"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              <span className="header-nav-index">{item.index}</span>
              <span className="header-nav-label">{item.label}</span>
            </a>
          ))}
        </nav>
      )}

      {searchOpen && (
        <div className="header-search-bar">
          <input
            type="search"
            className="header-search-input archivo"
            placeholder="Filter best sellers by compound or category (e.g. Retatrutide, Metabolic, Neuro)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            autoFocus
          />
          {searchQuery && (
            <button
              type="button"
              className="header-search-clear archivo"
              onClick={() => onSearchChange('')}
            >
              Clear
            </button>
          )}
        </div>
      )}
    </header>
  );
}
