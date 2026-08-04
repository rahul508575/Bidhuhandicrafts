import { Link } from "react-router-dom";
import { companyInfo, categories } from "../data/products";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>Bidhu Handicraft</h4>
            <p style={{ maxWidth: "36ch", marginBottom: 16 }}>
              Handcrafted glassware manufactured in Firozabad — India's glass
              city — supplying storage jars, drinking glasses, bottles, bowls
              and tealight holders across India.
            </p>
            <p>GSTIN: {companyInfo.gst}</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Categories</h4>
            <ul>
              {categories.slice(1).map((c) => (
                <li key={c}>
                  <Link to={`/products?category=${encodeURIComponent(c)}`}>
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Bidhu Handicraft. All rights reserved.</span>
          <span>{companyInfo.address}</span>
        </div>
      </div>
    </footer>
  );
}
