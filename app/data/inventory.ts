export type InventoryItem = {
  id: string;
  name: string;
  category: string;
  retailPriceRWF: number;
  stockQuantity: number;
  description?: string;
  imagePaths: string[];
};

export const inventory: InventoryItem[] = [
  // ==========================================
  // POWER BANKS, BATTERIES & CHARGERS
  // ==========================================
  {
    id: "power-bank-40k-001",
    name: "40,000mAh Portable Power Bank",
    category: "Power",
    retailPriceRWF: 28000,
    stockQuantity: 5,
    imagePaths: [
      "/products/power-bank-40k-1.jpg",
      "/products/power-bank-40k-2.jpg",
      "/products/power-bank-40k-3.jpg",
      "/products/power-bank-40k-4.jpg",
      "/products/power-bank-40k-5.jpg"
    ]
  },
  {
    id: "power-bank-20k-001",
    name: "20,000mAh Portable Power Bank",
    category: "Power",
    retailPriceRWF: 15000,
    stockQuantity: 10,
    imagePaths: [
      "/products/power-bank-20k-1.jpg",
      "/products/power-bank-20k-2.jpg",
      "/products/power-bank-20k-3.jpg",
      "/products/power-bank-40k-4.jpg",
      "/products/power-bank-40k-5.jpg"
    ]
  },
  {
    id: "65w-pd-charger-001",
    name: "65W PD Fast Wall Charger",
    category: "Chargers",
    retailPriceRWF: 5500,
    stockQuantity: 8,
    imagePaths: [
      "/products/65w-pd-charger-1.jpg",
      "/products/65w-pd-charger-2.jpg",
      "/products/65w-pd-charger-3.jpg"
    ]
  },
  {
    id: "goullerda-go-g2-001",
    name: "Goullerda Charger (Go-g2)",
    category: "Chargers",
    retailPriceRWF: 3000,
    stockQuantity: 10,
    imagePaths: [
      "/products/goullerda-go-g2-1.jpg",
      "/products/goullerda-go-g2-2.jpg"
    ]
  },
  {
    id: "goullerda-go-p34-001",
    name: "Goullerda Charger (GO-P34)",
    category: "Chargers",
    retailPriceRWF: 3000,
    stockQuantity: 10,
    imagePaths: [
      "/products/goullerda-go-p34-1.jpg",
      "/products/goullerda-go-p34-2.jpg"
    ]
  },
  {
    id: "goullerda-go-p33ac-001",
    name: "Goullerda Charger (GO-P33AC)",
    category: "Chargers",
    retailPriceRWF: 3000,
    stockQuantity: 10,
    imagePaths: [
      "/products/goullerda-go-p33ac-1.jpg",
      "/products/goullerda-go-p33ac-2.jpg",
      "/products/goullerda-go-p33ac-3.jpg",
      "/products/goullerda-go-p33ac-4.jpg",
      "/products/goullerda-go-p33ac-5.jpg"
    ]
  },
  {
    id: "goullerda-go-104-001",
    name: "Goullerda Charger (Go-104)",
    category: "Chargers",
    retailPriceRWF: 3000,
    stockQuantity: 10,
    imagePaths: [
      "/products/goullerda-go-104-1.jpg",
      "/products/goullerda-go-104-2.jpg",
      "/products/goullerda-go-104-3.jpg",
      "/products/goullerda-go-104-4.jpg",
      "/products/goullerda-go-104-5.jpg"
    ]
  },
  {
    id: "goullerda-go-p28-001",
    name: "Goullerda Charger (GO-P28)",
    category: "Chargers",
    retailPriceRWF: 3000,
    stockQuantity: 10,
    imagePaths: [
      "/products/goullerda-go-p28-1.jpg",
      "/products/goullerda-go-p28-2.jpg",
      "/products/goullerda-go-p28-3.jpg",
      "/products/goullerda-go-p28-4.jpg"
    ]
  },
  {
    id: "goullerda-go-p08-001",
    name: "Goullerda GO-P08 Wall Charger",
    category: "Chargers",
    retailPriceRWF: 3000,
    stockQuantity: 10,
    imagePaths: [
      "/products/goullerda-go-p08-1.jpg",
      "/products/goullerda-go-p08-2.jpg"
    ]
  },
  {
    id: "fast-charger-bw-001",
    name: "Goullerda Fast Charger (Black & White)",
    category: "Chargers",
    retailPriceRWF: 3000,
    stockQuantity: 10,
    imagePaths: [
      "/products/fast-charger-bw-1.jpg",
      "/products/goullerda-fast-charger-1.jpg"
    ]
  },
  {
    id: "tecno-fast-charger-001",
    name: "Tecno Fast Charger",
    category: "Chargers",
    retailPriceRWF: 1500,
    stockQuantity: 15,
    imagePaths: [
      "/products/tecno-small-charger-1.jpg",
      "/products/fast-wall-charger-1.jpg"
    ]
  },
  {
    id: "iphone-power-adapter-001",
    name: "iPhone Power Adapter & Charger",
    category: "Chargers",
    retailPriceRWF: 4000,
    stockQuantity: 10,
    imagePaths: ["/products/iphone-charger-1.jpg"]
  },
  {
    id: "whale-bl-5c-001",
    name: "Whale BL-5C Battery",
    category: "Batteries",
    retailPriceRWF: 2500,
    stockQuantity: 10,
    imagePaths: [
      "/products/whale-5c-battery-1.jpg",
      "/products/whale-5c-battery-2.jpg"
    ]
  },
  {
    id: "itel-bl-5c-001",
    name: "itel BL-5C Battery",
    category: "Batteries",
    retailPriceRWF: 3000,
    stockQuantity: 10,
    imagePaths: ["/products/itel-5c-battery-1.jpg"]
  },
  {
    id: "tecno-bl-5c-001",
    name: "Tecno BL-5C Battery (Original)",
    category: "Batteries",
    retailPriceRWF: 3500,
    stockQuantity: 10,
    imagePaths: ["/products/tecno-5c-battery-1.jpg"]
  },
  {
    id: "tecno-bl-15ft-001",
    name: "Tecno BL-15FT Battery",
    category: "Batteries",
    retailPriceRWF: 4000,
    stockQuantity: 10,
    imagePaths: ["/products/tecno-bl-15ft-battery-1.jpg"]
  },
  {
    id: "tecno-25bt-001",
    name: "Tecno 25BT Battery",
    category: "Batteries",
    retailPriceRWF: 4000,
    stockQuantity: 10,
    imagePaths: ["/products/tecno-25bt-battery-1.jpg"]
  },
  {
    id: "imagine-20jt-001",
    name: "Imagine 20JT Battery",
    category: "Batteries",
    retailPriceRWF: 4000,
    stockQuantity: 10,
    imagePaths: ["/products/imagine-20jt-battery-1.jpg"]
  },

  // ==========================================
  // AUDIO (HEADPHONES & EARPHONES)
  // ==========================================
  {
    id: "pro5s-earbuds-001",
    name: "Pro5s True Wireless Earbuds",
    category: "Audio",
    retailPriceRWF: 8000,
    stockQuantity: 10,
    imagePaths: [
      "/products/pro5s-bluetooth-1.jpg",
      "/products/pro5s-bluetooth-2.jpg",
      "/products/pro5s-bluetooth-3.jpg",
      "/products/pro5s-bluetooth-4.jpg",
      "/products/pro5s-bluetooth-5.jpg"
    ]
  },
  {
    id: "p47-headphones-001",
    name: "P47 Wireless Headphones",
    category: "Audio",
    retailPriceRWF: 7000,
    stockQuantity: 10,
    imagePaths: [
      "/products/p47-headphones-1.jpg",
      "/products/p47-headphones-2.jpg",
      "/products/p47-headphones-3.jpg",
      "/products/p47-headphones-4.jpg"
    ]
  },
  {
    id: "gq-13-earbuds-001",
    name: "GQ-13 Wireless Earbuds",
    category: "Audio",
    retailPriceRWF: 15000,
    stockQuantity: 5,
    imagePaths: [
      "/products/gq-13-bluetooth-1.jpg",
      "/products/gq-13-bluetooth-2.jpg",
      "/products/gq-13-bluetooth-3.jpg",
      "/products/gq-13-bluetooth-4.jpg"
    ]
  },
  {
    id: "bonio-b22-001",
    name: "Bonio B22 Wireless Earbuds",
    category: "Audio",
    retailPriceRWF: 8000,
    stockQuantity: 8,
    imagePaths: [
      "/products/bonio-b22-bluetooth-1.jpg",
      "/products/bonio-b22-bluetooth-2.jpg"
    ]
  },
  {
    id: "jbl-wireless-headphones-001",
    name: "JBL Wireless Bluetooth Headphones",
    category: "Audio",
    retailPriceRWF: 10500,
    stockQuantity: 8,
    imagePaths: [
      "/products/jbl-headphones-1.jpg",
      "/products/jbl-headphones-2.jpg",
      "/products/jbl-headphones-3.jpg",
      "/products/jbl-headphones-4.jpg",
      "/products/jbl-wireless-headphones-1.jpg",
      "/products/jbl-wireless-headphones-2.jpg"
    ]
  },
  {
    id: "jbl-tune-900bt-001",
    name: "JBL Tune 900BT Wireless Headphones",
    category: "Audio",
    retailPriceRWF: 15000,
    stockQuantity: 5,
    imagePaths: ["/products/jbl-tune-900bt-1.jpg"]
  },
  {
    id: "generic-wireless-headphones-001",
    name: "Generic Wireless Bluetooth Headphones",
    category: "Audio",
    retailPriceRWF: 8000,
    stockQuantity: 10,
    imagePaths: [
      "/products/wireless-headphones-1.jpg",
      "/products/wireless-headphones-2.jpg"
    ]
  },
  {
    id: "vivo-earphones-001",
    name: "Vivo In-Ear Earphones",
    category: "Audio",
    retailPriceRWF: 2000,
    stockQuantity: 15,
    imagePaths: [
      "/products/vivo-earphones-1.jpg",
      "/products/vivo-headphones-1.jpg",
      "/products/vivo-headphones-2.jpg"
    ]
  },
  {
    id: "samsung-type-c-earphones-001",
    name: "Samsung Type-C Stereo Earphones",
    category: "Audio",
    retailPriceRWF: 3500,
    stockQuantity: 15,
    imagePaths: [
      "/products/samsung-type-c-earphone-1.jpg",
      "/products/samsung-type-c-earphone-2.jpg"
    ]
  },
  {
    id: "generic-type-c-earphones-001",
    name: "Generic Type-C Stereo Earphones",
    category: "Audio",
    retailPriceRWF: 3500,
    stockQuantity: 15,
    imagePaths: [
      "/products/type-c-earphone-1.jpg",
      "/products/type-c-earphone-2.jpg"
    ]
  },
  {
    id: "samsung-in-ear-001",
    name: "Samsung In-Ear Earphones",
    category: "Audio",
    retailPriceRWF: 2000,
    stockQuantity: 15,
    imagePaths: ["/products/samsung-earphones-1.jpg"]
  },
  {
    id: "nst-s2-earphones-001",
    name: "NST S2 Stereo Earphones",
    category: "Audio",
    retailPriceRWF: 2000,
    stockQuantity: 15,
    imagePaths: [
      "/products/s2-earphones-1.jpg",
      "/products/s2-earphones-2.jpg"
    ]
  },
  {
    id: "apple-airpods-001",
    name: "Apple Airpods (Original)",
    category: "Audio",
    retailPriceRWF: 17000,
    stockQuantity: 5,
    imagePaths: ["/products/apple-airpods-1.jpg"]
  },

  // ==========================================
  // CABLES, ADAPTERS & PERIPHERALS
  // ==========================================
  {
    id: "lg-usb-cable-box-001",
    name: "LG USB Charging Cable (Boxed)",
    category: "Cables & Accessories",
    retailPriceRWF: 2000,
    stockQuantity: 20,
    imagePaths: [
      "/products/lg-usb-cable-box-1.jpg",
      "/products/lg-usb-cable-box-2.jpg",
      "/products/lg-usb-cable-box-3.jpg",
      "/products/lg-usb-cable-box-4.jpg"
    ]
  },
  {
    id: "phantom-usb-cable-box-001",
    name: "Phantom USB Charging Cable (Boxed)",
    category: "Cables & Accessories",
    retailPriceRWF: 2000,
    stockQuantity: 20,
    imagePaths: [
      "/products/phantom-usb-cable-box-1.jpg",
      "/products/phantom-usb-cable-box-2.jpg",
      "/products/phantom-usb-cable-box-3.jpg",
      "/products/phantom-usb-cable-box-4.jpg",
      "/products/phantom-usb-cable-box-5.jpg",
      "/products/phantom-usb-cable-box-6.jpg"
    ]
  },
  {
    id: "phantom-usb-to-type-c-001",
    name: "Phantom USB to Type-C Cable",
    category: "Cables & Accessories",
    retailPriceRWF: 2000,
    stockQuantity: 20,
    imagePaths: ["/products/phantom-usb-to-type-c-1.jpg"]
  },
  {
    id: "phantom-type-c-to-type-c-001",
    name: "Phantom Type-C to Type-C Cable",
    category: "Cables & Accessories",
    retailPriceRWF: 2000,
    stockQuantity: 20,
    imagePaths: [
      "/products/phantom-type-c-to-type-c-1.jpg",
      "/products/phantom-type-c-to-type-c-2.jpg",
      "/products/phantom-type-c-to-type-c-3.jpg",
      "/products/type-c-to-type-c-1.jpg",
      "/products/type-c-to-type-c-2.jpg"
    ]
  },
  {
    id: "45w-type-c-lightning-001",
    name: "45W Type-C to Lightning Data Cable",
    category: "Cables & Accessories",
    retailPriceRWF: 2000,
    stockQuantity: 20,
    imagePaths: ["/products/type-c-to-lightning-1.jpg"]
  },
  {
    id: "iphone-usb-cable-001",
    name: "iPhone USB Charging Cable",
    category: "Cables & Accessories",
    retailPriceRWF: 2000,
    stockQuantity: 20,
    imagePaths: [
      "/products/usb-iphone-cable-1.jpg",
      "/products/usb-iphone-cable-2.jpg",
      "/products/usb-iphone-cable-3.jpg"
    ]
  },
  {
    id: "wall-socket-adapter-001",
    name: "Wall Socket Adapter",
    category: "Cables & Accessories",
    retailPriceRWF: 1500,
    stockQuantity: 15,
    imagePaths: [
      "/products/socket-adapter-1.jpg",
      "/products/socket-adapter-2.jpg"
    ]
  },
  {
    id: "wifi-mouse-battery-001",
    name: "Battery Powered WiFi Wireless Mouse",
    category: "Peripherals",
    retailPriceRWF: 7000,
    stockQuantity: 8,
    imagePaths: [
      "/products/wifi-mouse-battery-1.jpg",
      "/products/wifi-mouse-battery-2.jpg"
    ]
  },
  {
    id: "hp-bluetooth-mouse-001",
    name: "HP Wireless Bluetooth Mouse",
    category: "Peripherals",
    retailPriceRWF: 8000,
    stockQuantity: 8,
    imagePaths: ["/products/hp-bluetooth-mouse-1.jpg"]
  },

  // ==========================================
  // MOBILE PHONES & SOLAR LIGHTING
  // ==========================================
  {
    id: "sunclan-mobile-phone-001",
    name: "Sunclan Mobile Phone",
    category: "Phones",
    retailPriceRWF: 14000,
    stockQuantity: 5,
    imagePaths: [
      "/products/sunclan-phone-1.jpg",
      "/products/sunclan-phone-2.jpg",
      "/products/sunclan-phone-3.jpg",
      "/products/sunclan-phone-4.jpg",
      "/products/sunclan-phone-5.jpg"
    ]
  },
  {
    id: "sunclan-phone-blister-001",
    name: "Sunclan Mobile Phone (Blister Pack)",
    category: "Phones",
    retailPriceRWF: 14000,
    stockQuantity: 5,
    imagePaths: ["/products/sunclan-phone-blister-1.jpg"]
  },
  {
    id: "dp-902-solar-lamp-001",
    name: "DP-902 Emergency Solar Lamp",
    category: "Lighting",
    retailPriceRWF: 9000,
    stockQuantity: 10,
    imagePaths: [
      "/products/dp-902-lamp-1.jpg",
      "/products/dp-902-lamp-2.jpg",
      "/products/dp-902-lamp-3.jpg",
      "/products/dp-902-lamp-4.jpg",
      "/products/dp-902-lamp-5.jpg"
    ]
  },
  {
    id: "fa-7001-emergency-lamp-001",
    name: "FA-7001 Multifunctional Emergency Lamp",
    category: "Lighting",
    retailPriceRWF: 10000,
    stockQuantity: 10,
    imagePaths: [
      "/products/fa-7001-lamp-1.jpg",
      "/products/fa-7001-lamp-2.jpg"
    ]
  },

  // ==========================================
  // PHONE CASES & COVERS
  // ==========================================
  {
    id: "pixel-3a-case-001",
    name: "Google Pixel 3A Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: [
      "/products/pixel-3a-cover-1.jpg",
      "/products/pixel-3a-cover-2.jpg",
      "/products/pixel-3a-cover-3.jpg",
      "/products/pixel-3a-cover-4.jpg",
      "/products/pixel-3a-cover-5.jpg"
    ]
  },
  {
    id: "pixel-4a-case-001",
    name: "Google Pixel 4A Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: [
      "/products/pixel-4a-cover-1.jpg",
      "/products/pixel-4a-cover-2.jpg",
      "/products/pixel-4a-cover-3.jpg",
      "/products/pixel-4a-cover-4.jpg",
      "/products/pixel-4a-cover-5.jpg",
      "/products/google-pixel-4a-cover-1.jpg"
    ]
  },
  {
    id: "pixel-5a-case-001",
    name: "Google Pixel 5A Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: [
      "/products/pixel-5a-cover-1.jpg",
      "/products/google-pixel-5a-cover-1.jpg"
    ]
  },
  {
    id: "xperia-m2-case-001",
    name: "Sony Xperia 1 II Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: [
      "/products/xperia-m2-cover-1.jpg",
      "/products/xperia-m2-cover-2.jpg",
      "/products/xperia-m2-cover-3.jpg",
      "/products/xperia-m2-cover-4.jpg",
      "/products/xperia-m2-cover-5.jpg"
    ]
  },
  {
    id: "xperia-m3-case-001",
    name: "Sony Xperia 1 III Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: [
      "/products/xperia-m3-cover-1.jpg",
      "/products/xperia-m3-cover-2.jpg",
      "/products/xperia-m3-cover-3.jpg",
      "/products/xperia-m3-cover-4.jpg",
      "/products/xperia-m3-cover-5.jpg"
    ]
  },
  {
    id: "pop-9-case-001",
    name: "Tecno Pop 9 Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: [
      "/products/pop-9-cover-1.jpg",
      "/products/pop-9-cover-2.jpg"
    ]
  },
  {
    id: "pop-10-case-001",
    name: "Tecno Pop 10 Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: [
      "/products/pop-10-cover-1.jpg",
      "/products/pop-10-cover-2.jpg",
      "/products/pop-10-cover-3.jpg",
      "/products/pop-10-cover-4.jpg",
      "/products/pop-10-cover-5.jpg",
      "/products/pop-10-cover-6.jpg"
    ]
  },
  {
    id: "spark-8c-case-001",
    name: "Tecno Spark 8C Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: [
      "/products/spark-8c-cover-1.jpg",
      "/products/spark-8c-cover-2.jpg",
      "/products/spark-8c-cover-3.jpg"
    ]
  },
  {
    id: "smart-8-case-001",
    name: "Infinix Smart 8 Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: ["/products/smart-8-cover-1.jpg"]
  },
  {
    id: "smart-9-case-001",
    name: "Infinix Smart 9 Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: ["/products/smart-9-cover-4.jpg"]
  },
  {
    id: "samsung-a05-case-001",
    name: "Samsung Galaxy A05 Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: ["/products/a05-cover-1.jpg"]
  },
  {
    id: "samsung-a16-case-001",
    name: "Samsung Galaxy A16 Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: ["/products/a16-cover-1.jpg"]
  },
  {
    id: "imagine-case-001",
    name: "Imagine Phone Case",
    category: "Cases",
    retailPriceRWF: 2500,
    stockQuantity: 15,
    imagePaths: ["/products/imagine-phone-cover-1.jpg"]
  },

  // ==========================================
  // SCREEN PROTECTORS & PRIVACY ANTIBLOCKS
  // ==========================================
  {
    id: "iphone-6-protector-001",
    name: "iPhone 6 Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 2000,
    stockQuantity: 20,
    imagePaths: ["/products/iphone-6-antiblock-1.jpg"]
  },
  {
    id: "iphone-xr-protector-001",
    name: "iPhone XR Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/iphone-xr-antiblock-1.jpg"]
  },
  {
    id: "iphone-11-privacy-001",
    name: "iPhone 11 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/iphone-11-privacy-1.jpg"]
  },
  {
    id: "iphone-12-protector-001",
    name: "iPhone 12 Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/iphone-12-antiblock-1.jpg"]
  },
  {
    id: "pixel-3a-protector-001",
    name: "Google Pixel 3A Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pixel-3a-antiblock-1.jpg"]
  },
  {
    id: "pixel-3a-privacy-001",
    name: "Google Pixel 3A Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pixel-3a-privacy-1.jpg"]
  },
  {
    id: "pixel-3axl-privacy-001",
    name: "Google Pixel 3A XL Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pixel-3axl-privacy-1.jpg"]
  },
  {
    id: "pixel-4a-protector-001",
    name: "Google Pixel 4A Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pixel-4a-antiblock-1.jpg"]
  },
  {
    id: "pixel-5-protector-001",
    name: "Google Pixel 5 Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pixel-5-antiblock-1.jpg"]
  },
  {
    id: "pixel-5-privacy-001",
    name: "Google Pixel 5 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pixel-5-privacy-1.jpg"]
  },
  {
    id: "pixel-6a-privacy-001",
    name: "Google Pixel 6A Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pixel-6a-privacy-1.jpg"]
  },
  {
    id: "pixel-7a-privacy-001",
    name: "Google Pixel 7A Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: [
      "/products/pixel-7a-privacy-1.jpg",
      "/products/pixel-7a-privacy-2.jpg"
    ]
  },
  {
    id: "samsung-a06-privacy-001",
    name: "Samsung Galaxy A06 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/samsung-a06-privacy-1.jpg"]
  },
  {
    id: "samsung-a15-privacy-001",
    name: "Samsung Galaxy A15 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/samsung-a15-privacy-1.jpg"]
  },
  {
    id: "samsung-a16-privacy-001",
    name: "Samsung Galaxy A16 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: [
      "/products/samsung-a16-privacy-1.jpg",
      "/products/samsung-a16-privacy-2.jpg"
    ]
  },
  {
    id: "samsung-a50-privacy-001",
    name: "Samsung Galaxy A50 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: [
      "/products/samsung-a50-privacy-1.jpg",
      "/products/samsung-a50-privacy-2.jpg"
    ]
  },
  {
    id: "pop-2-privacy-001",
    name: "Tecno Pop 2 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pop-2-privacy-1.jpg"]
  },
  {
    id: "pop-4-protector-001",
    name: "Tecno Pop 4 Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/pop-4-antiblock-1.jpg"]
  },
  {
    id: "kc8-privacy-001",
    name: "Tecno KC8 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: [
      "/products/kc8-privacy-1.jpg",
      "/products/kc8-privacy-2.jpg",
      "/products/kc8-antiblock-1.jpg"
    ]
  },
  {
    id: "kd7-protector-001",
    name: "Tecno KD7 Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/kd7-antiblock-1.jpg"]
  },
  {
    id: "camon-19-privacy-001",
    name: "Tecno Camon 19 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/camon-19-privacy-1.jpg"]
  },
  {
    id: "hot-11-play-protector-001",
    name: "Infinix Hot 11 Play Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: [
      "/products/hot-11-play-antiblock-1.jpg",
      "/products/hot-11-play-antiblock-2.jpg"
    ]
  },
  {
    id: "smart-8-privacy-001",
    name: "Infinix Smart 8 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/smart-8-privacy-1.jpg"]
  },
  {
    id: "f1-imagine-protector-001",
    name: "Imagine F1 Screen Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/f1-imagine-antiblock-1.jpg"]
  },
  {
    id: "f1-imagine-privacy-001",
    name: "Imagine F1 Privacy Protector",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 20,
    imagePaths: ["/products/f1-imagine-privacy-1.jpg"]
  },
  {
    id: "premium-glass-protector-001",
    name: "Premium Glass Screen Protector (General)",
    category: "Screen Protectors",
    retailPriceRWF: 3000,
    stockQuantity: 25,
    imagePaths: ["/products/screen-protector-general-1.jpg"]
  }
];