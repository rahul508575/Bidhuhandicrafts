import { useState } from "react";
import SEO from "../components/SEO";
import { companyInfo } from "../data/products";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", product: "", message: "" });

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.name || "Website"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nProduct interested in: ${form.product}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${companyInfo.email}?subject=${subject}&body=${body}`;
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Bidhu Handicraft",
  };

  return (
    <>
      <SEO
        title="Contact Bidhu Handicraft | Glass Manufacturer, Firozabad"
        description="Get in touch with Bidhu Handicraft for bulk glassware orders, quotes and enquiries. Firozabad, Uttar Pradesh. Call +91 7838113940."
        path="/contact"
        jsonLd={jsonLd}
      />

      <div className="page-header">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let's talk about your order.</h1>
          <p className="lede">
            Call, WhatsApp or send an enquiry below — we typically respond
            within a few hours on business days.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">Company Details</span>
            <div className="info-row">
              <span className="info-label">Company</span>
              <span className="info-value">{companyInfo.name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Owner</span>
              <span className="info-value">{companyInfo.owner}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Phone</span>
              <span className="info-value">
                <a href={`tel:${companyInfo.phoneRaw}`}>{companyInfo.phone}</a>
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Email</span>
              <span className="info-value">
                <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Address</span>
              <span className="info-value">{companyInfo.address}</span>
            </div>
            <div className="info-row">
              <span className="info-label">GSTIN</span>
              <span className="info-value" style={{ fontFamily: "var(--font-mono)" }}>
                {companyInfo.gst}
              </span>
            </div>

            <div style={{ marginTop: 30, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a
                className="btn btn-primary"
                href={`https://wa.me/91${companyInfo.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
              <a className="btn btn-outline" href={`tel:${companyInfo.phoneRaw}`}>
                Call Now
              </a>
            </div>
          </div>

          <div>
            <span className="eyebrow">Send an Enquiry</span>
            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">Your Name</label>
                <input id="name" required value={form.name} onChange={update("name")} />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" required value={form.phone} onChange={update("phone")} />
              </div>
              <div className="form-field">
                <label htmlFor="product">Product Interested In</label>
                <input
                  id="product"
                  placeholder="e.g. 600 ml Glass Storage Jar"
                  value={form.product}
                  onChange={update("product")}
                />
              </div>
              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Quantity required, delivery city, etc."
                  value={form.message}
                  onChange={update("message")}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
