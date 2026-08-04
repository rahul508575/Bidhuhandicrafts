import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import SEO from "../components/SEO";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initial = searchParams.get("category") || "All";
  const [active, setActive] = useState(
    categories.includes(initial) ? initial : "All"
  );

  useEffect(() => {
    const c = searchParams.get("category");
    if (c && categories.includes(c)) setActive(c);
  }, [searchParams]);

  const handleFilter = (cat) => {
    setActive(cat);
    if (cat === "All") setSearchParams({});
    else setSearchParams({ category: cat });
  };

  const list =
    active === "All" ? products : products.filter((p) => p.category === active);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "Product",
      position: i + 1,
      name: p.name,
      category: p.category,
    })),
  };

  return (
    <>
      <SEO
        title="Glassware Catalogue | Bidhu Handicraft, Firozabad"
        description="Browse our full range of glass storage jars, drinking glasses, beverage bottles, serving bowls and tealight holders — manufactured in Firozabad."
        path="/products"
        jsonLd={jsonLd}
      />

      <div className="page-header">
        <div className="container">
          <span className="eyebrow">Catalogue</span>
          <h1>Full Product Range</h1>
          <p className="lede">
            {products.length} glassware lines across five categories. All
            sizes are wholesale-ready; ask for MOQ and per-carton pricing on
            WhatsApp or by phone.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="filter-row" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                className={`filter-chip ${active === c ? "active" : ""}`}
                onClick={() => handleFilter(c)}
                aria-pressed={active === c}
              >
                {c} {c !== "All" && `(${products.filter((p) => p.category === c).length})`}
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <p>No products in this category yet.</p>
          ) : (
            <div className="product-grid">
              {list.map((p) => (
                <ProductCard product={p} key={p.slug} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
