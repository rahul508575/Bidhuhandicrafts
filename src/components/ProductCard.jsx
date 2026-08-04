import { useState } from "react";
import GlassIcon from "./GlassIcon";
import { companyInfo } from "../data/products";

export default function ProductCard({ product }) {
  const [imgFailed, setImgFailed] = useState(false);
  const enquiry = `Hi, I'm interested in ${product.name} (${product.capacity}) from Bidhu Handicraft. Please share pricing and MOQ.`;
  const waLink = `https://wa.me/91${companyInfo.phoneRaw}?text=${encodeURIComponent(
    enquiry
  )}`;

  return (
    <article className="product-card">
      <div className="product-thumb">
        {imgFailed ? (
          <GlassIcon category={product.category} />
        ) : (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <span className="product-spec">{product.capacity} capacity</span>
        <div style={{ marginTop: 16 }}>
          <a className="btn btn-outline" href={waLink} style={{ width: "100%", justifyContent: "center" }}>
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
