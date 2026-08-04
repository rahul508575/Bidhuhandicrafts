import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import GlassIcon from "../components/GlassIcon";
import ProductCard from "../components/ProductCard";
import { products, companyInfo } from "../data/products";

const featureCards = [
  {
    title: "Furnace to Finish",
    body: "Every piece is shaped in Firozabad's furnaces and hand-finished for a clean, bubble-free pour.",
  },
  {
    title: "Bulk & Export Ready",
    body: "GST-registered manufacturer set up for wholesale orders, private labelling and export shipments.",
  },
  {
    title: "Consistent Capacity",
    body: "Every jar, bottle and glass is calibrated to its stated capacity — no guesswork for your packaging line.",
  },
];

export default function Home() {
  const highlight = products.slice(0, 6);
  console.log("highlight", highlight);

  return (
    <>
      <SEO
        title="Bidhu Handicraft | Glassware Manufacturer & Exporter, Firozabad"
        description="Manufacturer & wholesale supplier of handcrafted glass storage jars, drinking glasses, beverage bottles, serving bowls and tealight holders from Firozabad, India."
        path="/"
      />

      <section className="hero">
        <div className="container hero-copy" style={{ display: "flex", flexDirection: "column" }}>
          <span className="eyebrow">Firozabad, India's Glass City</span>
          <h1>Glassware shaped by furnace, finished by hand.</h1>
          <p className="lede">
            Bidhu Handicraft manufactures and supplies drinking glasses,
            storage jars, beverage bottles, serving bowls and tealight
            holders — built for wholesale buyers, retailers and exporters
            who need consistent quality at scale.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">
              View Full Catalogue
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Request a Quote
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="num">{products.length}+</div>
              <div className="label">Product Lines</div>
            </div>
            <div className="hero-stat">
              <div className="num">05</div>
              <div className="label">Categories</div>
            </div>
            <div className="hero-stat">
              <div className="num">GST</div>
              <div className="label">Registered Firm</div>
            </div>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div style={{ display: "flex", gap: 22 }}>
            {/* <GlassIcon category="Drinking Water Glass" size={80} />
            <GlassIcon category="Glass Storage Jar" size={100} />
            <GlassIcon category="Beverage Glass Bottle" size={80} /> */}
            <img src="/assets/products.png" alt="Bidhu Handicraft glassware" style={{ width: 700 , height: "800", objectFit: "contain" }} />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Why Bidhu Handicraft</span>
              <h2>Built for buyers who order by the crate, not the piece.</h2>
            </div>
          </div>
          <div className="grid-3">
            {featureCards.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="pour-bar" aria-hidden="true" />
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper-raised)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Catalogue Preview</span>
              <h2>A few of our regularly ordered lines.</h2>
              <p>
                From 150 ml everyday glasses to 600 ml storage jars — every
                size is made to the same finish standard.
              </p>
            </div>
            <Link to="/products" className="btn btn-outline">
              See All {products.length} Products
            </Link>
          </div>
          <div className="product-grid">
            {highlight.map((p) => (
              <ProductCard product={p} key={p.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          <div>
            <span className="eyebrow">Get in Touch</span>
            <h2>Ready to place a bulk order?</h2>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a className="btn btn-primary" href={`tel:${companyInfo.phoneRaw}`}>
              Call {companyInfo.phone}
            </a>
            <Link to="/contact" className="btn btn-outline">
              Send an Enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
