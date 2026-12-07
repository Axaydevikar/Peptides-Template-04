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
  return (
    <header className="site-header" id="top">
      <div className="header-grid-bar">
        <a className="header-logo-cell" href="#top" aria-label="Home">
          <BrandLogo variant="header" />
        </a>

        {NAV_ITEMS.map((item) => (
          <a
            key={item.index}
            className="header-nav-cell archivo"
            href={item.href}
            style={{ width: `${item.width}px` }}
          >
            <span className="header-nav-index">{item.index}</span>
            <span className="header-nav-label">{item.label}</span>
          </a>
        ))}

        <button
          type="button"
          className={`header-search-cell${searchOpen ? ' is-open' : ''}`}
          aria-label="Search compounds"
          aria-expanded={searchOpen}
          onClick={onToggleSearch}
        >
          <img alt="" className="header-search-icon" src={iconSearch} />
        </button>

        <button
          type="button"
          className="header-cart-cell archivo"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
        >
          <span className="header-cart-label">Cart</span>
          <span className="header-cart-badge">{cartCount}</span>
        </button>
      </div>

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
