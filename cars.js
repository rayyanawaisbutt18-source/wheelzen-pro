
const cars = [
  {
    id: 1,
    name: "MG HS Super Hybrid",
    brand: "MG",
    category: "SUV",
    country: "China",
    market: "Pakistan",
    modelYear: "Current Pakistan model",
    fuel: "Plug-in Hybrid",
    transmission: "Hybrid transmission",
    description: "A plug-in hybrid SUV with electric driving capability.",
    specs: {
      engine: "1.5L petrol",
      battery: "24.7 kWh",
      combinedPower: "154 kW",
      electricRange: "Up to 135 km (NEDC)",
      seats: "5"
    },
    pricePKR: null,
    priceNote: "Confirm current price with MG Pakistan.",
    officialWebsite: "https://mgmotors.com.pk/model/mg-hs-super-hybrid",
    source: "https://mgmotors.com.pk/model/mg-hs-super-hybrid",
    sourceName: "MG Motors Pakistan",
    sourceType: "Official manufacturer",
    highlights: [
      "24.7 kWh battery",
      "135 km NEDC electric range",
      "MG Pilot driver assistance"
    ]
  },

  {
    id: 2,
    name: "Toyota Fortuner",
    brand: "Toyota",
    category: "SUV",
    country: "Japan",
    market: "Pakistan",
    modelYear: "2026",
    fuel: "Petrol / Diesel",
    transmission: "Automatic (variant dependent)",
    description: "A popular SUV available in several Pakistan-market variants.",
    specs: {
      engine: "2.7L petrol on the listed 2.7L variant",
      displacement: "2694 cc",
      power: "122 hp at 5200 rpm",
      torque: "245 Nm at 4000 rpm",
      transmission: "6-speed sequential automatic on listed 2.7L variant",
      wheelbase: "2745 mm"
    },
    pricePKR: null,
    priceNote: "Prices vary by variant. Confirm with Toyota Pakistan.",
    officialWebsite: "https://www.toyota-central.com/Vehicle/Fortuner",
    source: "https://www.toyota-central.com/Vehicle/Fortuner",
    sourceName: "Toyota Central Motors",
    sourceType: "Official Pakistan distributor",
    highlights: [
      "Multiple petrol and diesel variants",
      "SUV body style",
      "Variant-specific equipment"
    ]
  },

  {
    id: 3,
    name: "Porsche 911 Carrera",
    brand: "Porsche",
    category: "Sports Car",
    country: "Germany",
    market: "International",
    modelYear: "2027",
    fuel: "Petrol",
    transmission: "8-speed PDK automatic",
    description: "A rear-engine sports car with a 3.0-litre flat-six engine.",
    specs: {
      engine: "3.0L six-cylinder boxer twin-turbo",
      displacement: "2981 cc",
      power: "290 kW / 394 PS",
      torque: "450 Nm",
      topSpeed: "294 km/h",
      drivetrain: "Rear-wheel drive"
    },
    pricePKR: null,
    priceNote: "No Pakistan price verified.",
    officialWebsite: "https://www.porsche.com/international/models/911/carrera-models/911-carrera/",
    source: "https://www.porsche.com/international/models/911/carrera-models/911-carrera/",
    sourceName: "Porsche International",
    sourceType: "Official manufacturer",
    highlights: [
      "3.0L flat-six engine",
      "394 PS",
      "8-speed PDK"
    ]
  },

  {
    id: 4,
    name: "BMW 5 Series Sedan",
    brand: "BMW",
    category: "Sedan",
    country: "Germany",
    market: "Singapore specification",
    modelYear: "Current listed specification",
    fuel: "Petrol mild hybrid",
    transmission: "8-speed automatic",
    description: "A premium executive sedan with mild-hybrid technology.",
    specs: {
      engine: "2.0L four-cylinder",
      displacement: "1998 cc",
      power: "190 kW / 258 hp",
      torque: "400 Nm",
      acceleration: "0-100 km/h in 6.2 seconds",
      drivetrain: "Rear-wheel drive"
    },
    pricePKR: null,
    priceNote: "Singapore specification; not a Pakistan price.",
    officialWebsite: "https://www.bmw.com.sg/content/bmw/marketASIA/bmw_com_sg/en/all-models/5-series/sedan/bmw-5-series-sedan-technical-data.html",
    source: "https://www.bmw.com.sg/content/bmw/marketASIA/bmw_com_sg/en/all-models/5-series/sedan/bmw-5-series-sedan-technical-data.html",
    sourceName: "BMW Singapore",
    sourceType: "Official manufacturer",
    highlights: [
      "48V mild-hybrid system",
      "258 hp",
      "8-speed automatic"
    ]
  },

  {
    id: 5,
    name: "Mercedes-Benz E-Class E 200",
    brand: "Mercedes-Benz",
    category: "Sedan",
    country: "Germany",
    market: "Malaysia specification",
    modelYear: "Current listed specification",
    fuel: "Petrol mild hybrid",
    transmission: "9G-TRONIC automatic",
    description: "A luxury executive sedan with mild-hybrid technology.",
    specs: {
      engine: "2.0L four-cylinder",
      displacement: "1999 cc",
      power: "150 kW / 204 hp",
      topSpeed: "240 km/h",
      acceleration: "0-100 km/h in 7.5 seconds",
      drivetrain: "Market and variant dependent"
    },
    pricePKR: null,
    priceNote: "Malaysia specification; not a Pakistan price.",
    officialWebsite: "https://www.mercedes-benz.com.my/passengercars/models/saloon/e-class/overview.html",
    source: "https://www.mercedes-benz.com.my/passengercars/models/saloon/e-class/overview.html",
    sourceName: "Mercedes-Benz Malaysia",
    sourceType: "Official manufacturer",
    highlights: [
      "Mild-hybrid technology",
      "9G-TRONIC transmission",
      "Luxury interior"
    ]
  },

  {
    id: 6,
    name: "Tesla Model Y Premium",
    brand: "Tesla",
    category: "Electric SUV",
    country: "United States",
    market: "India specification",
    modelYear: "Current listed specification",
    fuel: "Electric",
    transmission: "Single-speed automatic",
    description: "An all-electric SUV with a spacious cabin and modern technology.",
    specs: {
      powertrain: "Rear-wheel drive",
      range: "500 km WLTP",
      acceleration: "0-100 km/h in 5.9 seconds",
      length: "4790 mm",
      seats: "5",
      charging: "Supercharging support"
    },
    pricePKR: null,
    priceNote: "India specification; not a Pakistan price.",
    officialWebsite: "https://www.tesla.com/en_in/modely",
    source: "https://www.tesla.com/en_in/modely",
    sourceName: "Tesla India",
    sourceType: "Official manufacturer",
    highlights: [
      "Fully electric",
      "500 km WLTP listed range",
      "Five-seat configuration"
    ]
  },

  {
    id: 7,
    name: "Toyota Land Cruiser",
    brand: "Toyota",
    category: "SUV",
    country: "Japan",
    market: "Pakistan",
    modelYear: "2026",
    fuel: "Petrol",
    transmission: "Confirm exact variant",
    description: "Toyota's flagship off-road SUV in the Pakistan distributor catalogue.",
    specs: {
      engine: "See current distributor specification",
      drivetrain: "Confirm exact variant",
      seats: "Confirm exact variant"
    },
    pricePKR: null,
    priceNote: "Confirm current variant and price with Toyota Pakistan.",
    officialWebsite: "https://www.toyota-central.com/Vehicle/LandCruiser",
    source: "https://www.toyota-central.com/Vehicle/LandCruiser",
    sourceName: "Toyota Central Motors",
    sourceType: "Official Pakistan distributor",
    highlights: [
      "Large luxury SUV",
      "Off-road heritage",
      "Pakistan distributor listing"
    ]
  },

  {
    id: 8,
    name: "Audi RS 7 Sportback",
    brand: "Audi",
    category: "Sports Car",
    country: "Germany",
    market: "Official technical sheet",
    modelYear: "2023 technical document",
    fuel: "Petrol",
    transmission: "Automatic",
    description: "A high-performance luxury Sportback with a twin-turbo V8.",
    specs: {
      engine: "4.0L V8",
      displacement: "3996 cc",
      power: "441 kW / 600 PS",
      torque: "800 Nm",
      drivetrain: "Variant dependent"
    },
    pricePKR: null,
    priceNote: "No current Pakistan price verified. Technical sheet is dated 2023.",
    officialWebsite: "https://www.audi.com/",
    source: "https://www.audi.com/system/production/car_motorizations/1185/file_en/8e06a44da501d26d1aa26806c124c1e4b90d507f/eTD-Audi-RS7-Sportback-TFSI_231027.pdf?1698933937=&disposition=attachment",
    sourceName: "Audi official technical data sheet",
    sourceType: "Official manufacturer document",
    highlights: [
      "4.0L V8",
      "600 PS",
      "800 Nm"
    ]
  }
];

// Make the database available to the Wheelzen Pro website.
if (typeof window !== "undefined") {
  window.WHEELZEN_CARS = cars;
}

// Support JavaScript module environments too.
if (typeof module !== "undefined" && module.exports) {
  module.exports = cars;
}
