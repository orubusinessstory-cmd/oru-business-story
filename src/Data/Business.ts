export interface Business {
  slug: string;
  title: string;
  category: string;
  heroImage?: string;
  overview: string;

  investment: string;
  profit: string;
  difficulty: string;
  space: string;
  employees: string;

  machinery: string[];
  rawMaterials: string[];
  manufacturingProcess?: string[];
  licenses: string[];
  packaging?: string[];
  sellingChannels?: string[];
  marketing: string[];

  investmentBreakdown: {
    name: string;
    cost: string;
  }[];

  monthlyExpenses: {
    name: string;
    cost: string;
  }[];

  profitEstimate: {
    revenue: string;
    expense: string;
    profit: string;
  };

  charts: {
    investment: {
      name: string;
      value: number;
    }[];

    finance: {
      name: string;
      Revenue: number;
      Expense: number;
      Profit: number;
    }[];
  };

  supplierContacts?: {
    name: string;
    location: string;
    phone: string;
    email: string;
    website: string;
  }[];

  gallery?: string[];

  faq: {
    question: string;
    answer: string;
  }[];

  relatedBusinesses: string[];

  youtube: string;

  seo: {
    title: string;
    description: string;
  };

  conclusion?: string;
}

export const businesses: Business[] = [

  {
    slug: "furniture-business",

    title: "Furniture Business",

    category: "Manufacturing",

    heroImage:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",

    overview:
      "Furniture manufacturing is one of the fastest-growing industries in India. This guide explains investment, machinery, raw materials, licenses, marketing strategies and profit analysis.",

    investment: "₹2L - ₹15L",

    profit: "25% - 40%",

    difficulty: "Medium",

    space: "1000 - 3000 Sq.ft",

    employees: "5 - 15",
        investmentBreakdown: [
      { name: "Machinery", cost: "₹5,00,000" },
      { name: "Workshop Setup", cost: "₹2,00,000" },
      { name: "Raw Materials", cost: "₹3,00,000" },
      { name: "Licenses", cost: "₹20,000" },
      { name: "Working Capital", cost: "₹2,80,000" },
    ],

    monthlyExpenses: [
      { name: "Wood & Materials", cost: "₹80,000" },
      { name: "Electricity", cost: "₹15,000" },
      { name: "Salaries", cost: "₹60,000" },
      { name: "Transport", cost: "₹20,000" },
      { name: "Miscellaneous", cost: "₹10,000" },
    ],

    profitEstimate: {
      revenue: "₹3,00,000",
      expense: "₹1,85,000",
      profit: "₹1,15,000",
      breakEven: "6 - 8 Months",
    },

    charts: {
      investment: [
        { name: "Machinery", value: 42 },
        { name: "Raw Materials", value: 25 },
        { name: "Workshop", value: 18 },
        { name: "Others", value: 15 },
      ],

      finance: [
        {
          name: "Monthly",
          Revenue: 300000,
          Expense: 185000,
          Profit: 115000,
        },
      ],
    },

    supplierContacts: [
      {
        name: "ABC Wood Machinery",
        location: "Coimbatore, Tamil Nadu",
        phone: "+91 9876543210",
        email: "sales@abcmachinery.com",
        website: "https://abcmachinery.com",
      },
      {
        name: "Premium Plywood Suppliers",
        location: "Ernakulam, Kerala",
        phone: "+91 9876543211",
        email: "info@premiumply.com",
        website: "https://premiumply.com",
      },
    ],

    gallery: [
      "/images/furniture/machine1.jpg",
      "/images/furniture/machine2.jpg",
      "/images/furniture/product1.jpg",
      "/images/furniture/product2.jpg",
    ],

    machinery: [
      "Wood Cutting Machine",
      "Edge Banding Machine",
      "Drilling Machine",
      "Sanding Machine",
      "Polishing Machine",
    ],

    rawMaterials: [
      "Wood",
      "Plywood",
      "Laminates",
      "Adhesives",
      "Furniture Hardware",
      "Paint",
      "Polish",
    ],

    licenses: [
      "GST Registration",
      "Trade License",
      "Business Registration",
      "MSME / Udyam Registration",
    ],

    marketing: [
      "Google Business Profile",
      "YouTube Marketing",
      "Instagram Reels",
      "Facebook Ads",
      "WhatsApp Marketing",
      "Own Website",
    ],
        faq: [
      {
        question: "How much investment is required?",
        answer:
          "A furniture manufacturing business can be started with an investment between ₹2 lakh and ₹15 lakh depending on the scale.",
      },
      {
        question: "Is furniture business profitable?",
        answer:
          "Yes. With good quality products and effective marketing, profit margins of 25%–40% are achievable.",
      },
      {
        question: "How much space is required?",
        answer:
          "Around 1000–3000 sq.ft. is recommended for a small to medium manufacturing unit.",
      },
    ],

    relatedBusinesses: [
      "Paper Cup Business",
      "Bakery Business",
      "PVC Pipe Manufacturing",
      "Banana Chips Business",
    ],

    youtube: "https://www.youtube.com/@OruBusinessStory",

    seo: {
      title: "Furniture Business Guide | ORU BUSINESS STORY",
      description:
        "Complete Furniture Business Guide including investment, machinery, raw materials, licenses, suppliers, profit analysis and marketing strategy.",
    },

    conclusion:
      "Furniture manufacturing is a scalable business with consistent demand. By focusing on quality, modern designs, branding and customer service, it can grow into a successful long-term business.",

  },

  {
    slug: "banana-chips-business",

    title: "Banana Chips Business",

    category: "Food Business",

    heroImage:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",

    overview:
      "Banana Chips Business is one of the most profitable small-scale food manufacturing businesses in Kerala. This guide covers investment, machinery, raw materials, manufacturing process, suppliers, marketing and profit analysis.",

    investment: "₹1.5L - ₹3L",

    profit: "25% - 45%",

    difficulty: "Easy",

    space: "300 - 800 Sq.ft",

    employees: "2 - 5",
        investmentBreakdown: [
      { name: "Machinery", cost: "₹80,000" },
      { name: "Raw Materials", cost: "₹50,000" },
      { name: "Packaging", cost: "₹20,000" },
      { name: "Licenses", cost: "₹10,000" },
      { name: "Working Capital", cost: "₹40,000" },
    ],

    monthlyExpenses: [
      { name: "Raw Materials", cost: "₹45,000" },
      { name: "Electricity", cost: "₹8,000" },
      { name: "Salary", cost: "₹25,000" },
      { name: "Transport", cost: "₹7,000" },
      { name: "Miscellaneous", cost: "₹5,000" },
    ],

    profitEstimate: {
      revenue: "₹1,50,000",
      expense: "₹90,000",
      profit: "₹60,000",
      breakEven: "2 - 3 Months",
    },

    charts: {
      investment: [
        { name: "Machinery", value: 45 },
        { name: "Raw Materials", value: 25 },
        { name: "Packaging", value: 15 },
        { name: "Others", value: 15 },
      ],

      finance: [
        {
          name: "Monthly",
          Revenue: 150000,
          Expense: 90000,
          Profit: 60000,
        },
      ],
    },

    supplierContacts: [
      {
        name: "ABC Machinery",
        location: "Coimbatore, Tamil Nadu",
        phone: "+91 9876543210",
        email: "sales@abcmachinery.com",
        website: "https://abcmachinery.com",
      },
      {
        name: "XYZ Packaging",
        location: "Ernakulam, Kerala",
        phone: "+91 9876543211",
        email: "info@xyzpackaging.com",
        website: "https://xyzpackaging.com",
      },
    ],

    gallery: [
      "/images/banana/machine1.jpg",
      "/images/banana/machine2.jpg",
      "/images/banana/product1.jpg",
      "/images/banana/product2.jpg",
    ],

    machinery: [
      "Banana Slicing Machine",
      "Chips Frying Machine",
      "Oil Draining Machine",
      "Weighing Machine",
      "Heat Sealing Machine",
    ],

    rawMaterials: [
      "Nendran Banana",
      "Edible Oil",
      "Salt",
      "Packaging Pouches",
      "Labels",
    ],

    manufacturingProcess: [
      "Peel the bananas",
      "Slice uniformly",
      "Fry in hot oil",
      "Drain excess oil",
      "Cool completely",
      "Pack and seal",
    ],

    licenses: [
      "FSSAI License",
      "GST Registration",
      "Trade License",
    ],

    packaging: [
      "50g",
      "100g",
      "200g",
      "500g",
      "1kg",
    ],

    sellingChannels: [
      "Supermarkets",
      "Retail Shops",
      "Wholesale",
      "Amazon",
      "Flipkart",
      "Own Website",
    ],

    marketing: [
      "Instagram",
      "Facebook",
      "WhatsApp Business",
      "Google Business Profile",
      "YouTube",
    ],

    faq: [
      {
        question: "How much investment is required?",
        answer:
          "Around ₹1.5 lakh to ₹3 lakh for a small-scale unit.",
      },
      {
        question: "Is FSSAI required?",
        answer:
          "Yes. FSSAI is mandatory for food manufacturing businesses.",
      },
      {
        question: "Can I start from home?",
        answer:
          "Yes, if you have enough space and the required licenses.",
      },
    ],

    relatedBusinesses: [
      "Bakery Business",
      "Pickle Business",
      "Spice Powder Business",
      "Furniture Business",
    ],

    youtube: "https://www.youtube.com/@OruBusinessStory",

    seo: {
      title: "Banana Chips Business Guide | ORU BUSINESS STORY",
      description:
        "Complete Banana Chips Business Guide with investment, machinery, profit, suppliers and marketing.",
    },

    conclusion:
      "Banana Chips Business is a profitable food manufacturing business with strong market demand and excellent branding opportunities.",
  },

];