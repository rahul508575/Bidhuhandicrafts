import SEO from "../components/SEO";
import { companyInfo } from "../data/products";

const values = [
  {
    title: "Consistent Capacity",
    body: "Each mould is checked against its stated ml or inch size, so what you order is what fills the carton — every batch.",
  },
  {
    title: "Wholesale-First Pricing",
    body: "We price by the carton, not the piece. Bulk buyers, retailers and exporters get a straight quote, no back-and-forth.",
  },
  {
    title: "Direct From the Furnace",
    body: "No middlemen between the furnace floor and your order — that keeps lead times short and pricing honest.",
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Bidhu Handicraft | Glass Manufacturer, Firozabad"
        description="Bidhu Handicraft is a Firozabad-based glassware manufacturer run by Rahul Kumar, supplying drinking glasses, storage jars, bottles, bowls and tealight holders to wholesale buyers across India."
        path="/about"
      />

      <div className="page-header">
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1>Made in Firozabad — India's glass city.</h1>
          <p className="lede">
            Firozabad has shaped glass for generations. Bidhu Handicraft
            works out of that same tradition, turning it into a reliable
            wholesale supply line for today's buyers.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
          <div>
            <span className="eyebrow">Our Story</span>
            <h2>A family craft, run as a proper supply business.</h2>
            <p style={{ marginTop: 20 }}>
              Bidhu Handicraft is owned and run by {companyInfo.owner} out of
              Firozabad, Uttar Pradesh — a city where glass-making has been
              a household trade for over a century. What started as
              small-batch craftsmanship has grown into a GST-registered
              manufacturing unit ({companyInfo.gst}) supplying drinking
              glasses, storage jars, beverage bottles, serving bowls and
              tealight holders to buyers across India.
            </p>
            <p style={{ marginTop: 16 }}>
              We keep the catalogue focused — five categories, done well —
              rather than spreading thin across everything glass can be
              shaped into. That focus is what lets us hold consistent
              capacity and finish across every order, big or small.
            </p>
          </div>
          <div>
            <span className="eyebrow">What Guides Us</span>
            {values.map((v, i) => (
              <div className="value-row" key={v.title}>
                <div className="value-index">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3>{v.title}</h3>
                  <p style={{ marginTop: 8 }}>{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
