import arrowWhite from '../assets/arrow-white.svg';
import iconPlus from '../assets/icon-plus.svg';
import { BEST_SELLERS, type Product } from '../data/catalog';

interface BestSellersProps {
  searchQuery: string;
  onAddToCart: (product: Product) => void;
  onResetSearch: () => void;
}

export function BestSellers({
  searchQuery,
  onAddToCart,
  onResetSearch,
}: BestSellersProps) {
  const normalized = searchQuery.trim().toLowerCase();
  const filtered = normalized
    ? BEST_SELLERS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.category.toLowerCase().includes(normalized) ||
          p.detail.toLowerCase().includes(normalized)
      )
    : BEST_SELLERS;

  const rows: Product[][] = [];
  for (let i = 0; i < filtered.length; i += 4) {
    rows.push(filtered.slice(i, i + 4));
  }

  return (
    <section className="editorial-section products-section" id="products">
      <div className="editorial-inner">
        <div className="section-header-row">
          <div>
            <h2 className="section-h1 archivo">Best sellers</h2>
          </div>
          <a
            className="btn btn-navy archivo"
            href="#products"
            onClick={(e) => {
              if (normalized) {
                e.preventDefault();
                onResetSearch();
              }
            }}
          >
            <span>All 52 products</span>
            <img alt="" className="btn-arrow" src={arrowWhite} />
          </a>
        </div>

        {rows.length === 0 ? (
          <div className="products-empty archivo">
            <span>No compounds matched &ldquo;{searchQuery}&rdquo;.</span>
            <button
              type="button"
              className="btn btn-outline-cyan archivo"
              onClick={onResetSearch}
            >
              Show all best sellers
            </button>
          </div>
        ) : (
          rows.map((row, rowIdx) => (
            <div key={rowIdx} className="products-grid-row">
              {row.map((product, cardIdx) => (
                <article key={product.id} className="product-card archivo">
                  <div className="product-card-meta">
                    <span className="product-card-num">{product.number}</span>
                    <span className="product-card-cat">{product.category}</span>
                  </div>

                  <div className="product-tile">
                    <div className="product-image-box">
                      <img
                        alt={product.name}
                        className="product-image"
                        src={product.image}
                      />
                    </div>
                  </div>

                  <h3 className="product-title">{product.name}</h3>
                  <p
                    className={`product-detail${
                      rowIdx === 1 || (rowIdx === 0 && cardIdx >= 4)
                        ? ' product-detail-muted'
                        : ''
                    }`}
                  >
                    {product.detail}
                  </p>

                  <div className="product-footer">
                    <span className="product-price">{product.priceLabel}</span>
                    <button
                      type="button"
                      className="product-add-btn"
                      onClick={() => onAddToCart(product)}
                    >
                      <span>Add</span>
                      <img alt="" className="product-add-icon" src={iconPlus} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
