
const cars = [
  {
    id: 1,
    name: "MG HS Plug-in Hybrid",
    brand: "MG",
    category: "SUV",
    country: "United Kingdom",
    fuel: "Plug-in Hybrid",
    transmission: "Automatic",
    description:
      "A modern SUV combining petrol power with electric driving.",
    highlights: [
      "Plug-in hybrid technology",
      "Modern interior",
      "Advanced driver assistance"
    ],
    officialWebsite: "https://www.mgmotor.com/"
  },
  {
    id: 2,
    name: "Toyota Fortuner",
    brand: "Toyota",
    category: "SUV",
    country: "Japan",
    fuel: "Petrol / Diesel",
    transmission: "Automatic",
    description:
      "A powerful SUV designed for family journeys and challenging roads.",
    highlights: [
      "Strong SUV design",
      "Spacious cabin",
      "Four-wheel-drive options"
    ],
    officialWebsite: "https://www.toyota.com/"
  },
  {
    id: 3,
    name: "Porsche 911",
    brand: "Porsche",
    category: "Sports Car",
    country: "Germany",
    fuel: "Petrol",
    transmission: "Automatic / Manual",
    description:
      "An iconic sports car known for performance and distinctive styling.",
    highlights: [
      "Sports-car performance",
      "Iconic design",
      "Driver-focused interior"
    ],
    officialWebsite: "https://www.porsche.com/"
  },
  {
    id: 4,
    name: "BMW 5 Series",
    brand: "BMW",
    category: "Sedan",
    country: "Germany",
    fuel: "Petrol / Diesel / Hybrid",
    transmission: "Automatic",
    description:
      "A premium executive sedan with modern technology and comfort.",
    highlights: [
      "Premium interior",
      "Modern infotainment",
      "Comfortable driving"
    ],
    officialWebsite: "https://www.bmw.com/"
  },
  {
    id: 5,
    name: "Mercedes-Benz E-Class",
    brand: "Mercedes-Benz",
    category: "Sedan",
    country: "Germany",
    fuel: "Petrol / Diesel / Hybrid",
    transmission: "Automatic",
    description:
      "A luxury sedan combining comfort, technology and elegant design.",
    highlights: [
      "Luxury cabin",
      "Advanced technology",
      "Elegant exterior"
    ],
    officialWebsite: "https://www.mercedes-benz.com/"
  },
  {
    id: 6,
    name: "Tesla Model Y",
    brand: "Tesla",
    category: "Electric SUV",
    country: "United States",
    fuel: "Electric",
    transmission: "Automatic",
    description:
      "An all-electric SUV with modern technology and practical space.",
    highlights: [
      "Fully electric",
      "Minimalist interior",
      "Over-the-air software updates"
    ],
    officialWebsite: "https://www.tesla.com/"
  },
  {
    id: 7,
    name: "Toyota Land Cruiser",
    brand: "Toyota",
    category: "SUV",
    country: "Japan",
    fuel: "Petrol / Diesel / Hybrid",
    transmission: "Automatic",
    description:
      "A well-known SUV built for comfort and off-road capability.",
    highlights: [
      "Off-road capability",
      "Spacious interior",
      "Strong SUV heritage"
    ],
    officialWebsite: "https://www.toyota.com/"
  },
  {
    id: 8,
    name: "Audi RS7",
    brand: "Audi",
    category: "Sports Sedan",
    country: "Germany",
    fuel: "Petrol",
    transmission: "Automatic",
    description:
      "A high-performance luxury car with sporty styling.",
    highlights: [
      "Sporty design",
      "Premium interior",
      "Performance-focused engineering"
    ],
    officialWebsite: "https://www.audi.com/"
  }
];

// Make the database available to the website.
if (typeof window !== "undefined") {
  window.WHEELZEN_CARS = cars;
}

// Also support JavaScript modules.
if (typeof module !== "undefined" && module.exports) {
  module.exports = cars;
}
