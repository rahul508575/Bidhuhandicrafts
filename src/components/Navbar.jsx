import { NavLink } from "react-router-dom";
import { companyInfo } from "../data/products";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <NavLink to="/" className="brand" aria-label="Bidhu Handicraft home">
          <img src="/assets/logo.png" alt="Bidhu Handicraft logo" className="brand-mark" />
          Bidhu Handicraft
        </NavLink>
        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <a className="nav-cta" href={`tel:${companyInfo.phoneRaw}`}>
          Call Now
        </a>
      </div>
    </header>
  );
}
