// Central product catalogue for Bidhu Handicraft
// Each slug is unique -> used for SEO-friendly product URLs (/products/:slug)

export const categories = [
  "All",
  "Drinking Water Glass",
  "Glass Storage Jar",
  "Beverage Glass Bottle",
  "Glass Serving Bowl",
  "Glass Tealight Holder",
];

const make = (name, category, capacity) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return {
    slug,
    name,
    category,
    capacity,
    image: `/assets/products/${slug}.webp`,
  };
};

export const products = [
  make("150 ml Drinking Water Glass", "Drinking Water Glass", "150 ml"),
  make("200 ml Drinking Water Glass", "Drinking Water Glass", "200 ml"),
  make("250 ml Drinking Water Glass", "Drinking Water Glass", "250 ml"),
  make("300 ml Drinking Water Glass", "Drinking Water Glass", "300 ml"),
  make("350 ml Drinking Water Glass", "Drinking Water Glass", "350 ml"),
  make("400 ml Drinking Water Glass", "Drinking Water Glass", "400 ml"),
  make("450 ml Drinking Water Glass", "Drinking Water Glass", "450 ml"),
  make("500 ml Drinking Water Glass", "Drinking Water Glass", "500 ml"),

  make("250 ml Glass Storage Jar", "Glass Storage Jar", "250 ml"),
  make("300 ml Glass Storage Jar", "Glass Storage Jar", "300 ml"),
  make("350 ml Glass Storage Jar", "Glass Storage Jar", "350 ml"),
  make("450 ml Glass Storage Jar", "Glass Storage Jar", "450 ml"),
  make("500 ml Glass Storage Jar", "Glass Storage Jar", "500 ml"),
  make("550 ml Glass Storage Jar", "Glass Storage Jar", "550 ml"),
  make("600 ml Glass Storage Jar", "Glass Storage Jar", "600 ml"),

  make("250 ml Beverage Glass Bottle", "Beverage Glass Bottle", "250 ml"),
  make("300 ml Beverage Glass Bottle", "Beverage Glass Bottle", "300 ml"),

  make("250 ml Glass Serving Bowl", "Glass Serving Bowl", "250 ml"),
  make("600 ml Glass Serving Bowl", "Glass Serving Bowl", "600 ml"),

  make("3.5 Inch Glass Tealight Holder", "Glass Tealight Holder", "3.5 in"),
  make("4.5 Inch Glass Tealight Holder", "Glass Tealight Holder", "4.5 in"),
  make("5 Inch Glass Tealight Holder", "Glass Tealight Holder", "5 in"),
  make("5.5 Inch Glass Tealight Holder", "Glass Tealight Holder", "5.5 in"),
];

export const companyInfo = {
  name: "Bidhu Handicraft",
  owner: "Rahul Kumar",
  phone: "+91 7838113940",
  phoneRaw: "7838113940",
  email: "rahul508575@gmail.com",
  gst: "09DYNPD9643C1Z6",
  address:
    "0, New Abadi, Rehna, Adarsh School Se Pahle, Brahmpuri, Firozabad, Uttar Pradesh – 283203",
};
