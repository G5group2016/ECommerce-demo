import bcrypt from 'bcryptjs';

// Pre-seeded Categories
const initialCategories = [
  {
    name: "Aura Tech",
    slug: "aura-tech",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    isFeatured: true,
    description: "Immersive audio and smart wearables designed for modern pioneers.",
    subcategories: ["Headphones", "Audio Hubs", "Wearables"]
  },
  {
    name: "Couture Atelier",
    slug: "couture-atelier",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
    isFeatured: true,
    description: "High-end design wear, bespoke bags, and premium accessories.",
    subcategories: ["Bags", "Outerwear", "Footwear"]
  },
  {
    name: "Living Spaces",
    slug: "living-spaces",
    image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800&auto=format&fit=crop&q=80",
    isFeatured: true,
    description: "High-end minimalist interior design, bespoke lighting, and chairs.",
    subcategories: ["Furniture", "Lighting", "Wellness"]
  }
];

// Pre-seeded Coupons
const initialCoupons = [
  {
    code: "LUXURY15",
    discountType: "percentage",
    discountAmount: 15,
    minPurchase: 100,
    expiryDate: new Date("2030-12-31"),
    isActive: true,
    usageLimit: 100,
    usageCount: 0
  },
  {
    code: "WELCOME50",
    discountType: "flat",
    discountAmount: 50,
    minPurchase: 300,
    expiryDate: new Date("2030-12-31"),
    isActive: true,
    usageLimit: 200,
    usageCount: 0
  }
];

// Seeded Products
const initialProducts = [
  {
    _id: "p1",
    name: "Aether Pro ANC Headphones",
    slug: "aether-pro-anc-headphones",
    description: "Experience acoustic transcendence. Featuring advanced hybrid active noise cancellation, custom-engineered 40mm dynamic drivers, and memory foam protein leather earcups. Crafted from aerospace-grade aluminum, the Aether Pro provides up to 45 hours of pristine high-resolution sound on a single charge.",
    price: 399.00,
    discountPrice: 349.00,
    category: "Aura Tech",
    brand: "Aether",
    stock: 24,
    sku: "AE-HP-PRO1",
    ratings: 4.8,
    numReviews: 4,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80"
    ],
    variants: {
      colors: ["#1e1e1e", "#e1e1e1", "#cfb997"],
      sizes: ["Standard"]
    },
    tags: ["premium", "audio", "noise-canceling", "new"],
    isFeatured: true,
    createdAt: new Date("2026-01-10")
  },
  {
    _id: "p2",
    name: "Quantum Chrono Obsidian",
    slug: "quantum-chrono-obsidian",
    description: "An masterclass in horology. The Quantum Chronograph features a Japanese quartz movement encased in brushed titanium. Fitted with a scratch-resistant sapphire crystal glass, luminous hands, and water resistance up to 100m. Finished with an elegant magnetic mesh metal band.",
    price: 599.00,
    discountPrice: 0,
    category: "Aura Tech",
    brand: "Quantum",
    stock: 12,
    sku: "QT-CH-OBSD",
    ratings: 4.9,
    numReviews: 2,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&auto=format&fit=crop&q=80"
    ],
    variants: {
      colors: ["#000000", "#c0c0c0"],
      sizes: ["40mm", "42mm"]
    },
    tags: ["luxury", "watch", "jewelry"],
    isFeatured: true,
    createdAt: new Date("2026-02-15")
  },
  {
    _id: "p3",
    name: "Vanguard Leather Duffel",
    slug: "vanguard-leather-duffel",
    description: "Designed for the executive traveler. The Vanguard is handmade using top-grain vegetable-tanned Italian leather. Featuring solid brass hardware, double-reinforced seams, and a padded laptop compartment. Fits perfectly in airline overhead bins.",
    price: 450.00,
    discountPrice: 380.00,
    category: "Couture Atelier",
    brand: "Atelier",
    stock: 8,
    sku: "AT-DF-VNGRD",
    ratings: 4.7,
    numReviews: 3,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&auto=format&fit=crop&q=80"
    ],
    variants: {
      colors: ["#4a2c11", "#1a1a1a"],
      sizes: ["45L"]
    },
    tags: ["travel", "leather", "bag"],
    isFeatured: true,
    createdAt: new Date("2026-03-01")
  },
  {
    _id: "p4",
    name: "Primeknit Elite Runner",
    slug: "primeknit-elite-runner",
    description: "Performance meets street fashion. Engineered with a zero-waste knit upper that wraps around your foot for adaptive support. Features our state-of-the-art responsive carbon-infused midsole for unparalleled energy return and a rugged continental grip outsole.",
    price: 220.00,
    discountPrice: 180.00,
    category: "Couture Atelier",
    brand: "Apex",
    stock: 45,
    sku: "AP-SH-PKELT",
    ratings: 4.5,
    numReviews: 5,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80"
    ],
    variants: {
      colors: ["#ff3333", "#ffffff", "#000000"],
      sizes: ["8", "9", "10", "11"]
    },
    tags: ["sneakers", "activewear", "best-seller"],
    isFeatured: false,
    createdAt: new Date("2026-04-12")
  },
  {
    _id: "p5",
    name: "Helix Minimalist Lounge Chair",
    slug: "helix-minimalist-lounge-chair",
    description: "An iconic silhouette for the modern residence. The Helix boasts a molded plywood frame upholstered in premium bouclé fabric, set upon black powder-coated steel legs. Ergonomically angled for ultimate comfort and aesthetic appeal.",
    price: 850.00,
    discountPrice: 0,
    category: "Living Spaces",
    brand: "Linea",
    stock: 6,
    sku: "LN-CH-HLX",
    ratings: 4.9,
    numReviews: 1,
    images: [
      "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&auto=format&fit=crop&q=80"
    ],
    variants: {
      colors: ["#f5f5dc", "#808080"],
      sizes: ["Standard"]
    },
    tags: ["furniture", "living-room", "minimalist"],
    isFeatured: true,
    createdAt: new Date("2026-05-20")
  },
  {
    _id: "p6",
    name: "Spectra LED Task Light",
    slug: "spectra-led-task-light",
    description: "Precision engineered lighting. The Spectra features touch-controlled brightness and customizable color temperature (2700K - 6500K) to perfectly match your natural circadian rhythms. Outfitted with an integrated wireless charger on its solid terrazzo base.",
    price: 180.00,
    discountPrice: 159.00,
    category: "Living Spaces",
    brand: "Spectra",
    stock: 30,
    sku: "SP-LT-T1",
    ratings: 4.6,
    numReviews: 2,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1534073828943-f801091bb28f?w=800&auto=format&fit=crop&q=80"
    ],
    variants: {
      colors: ["#ffffff", "#222222"],
      sizes: ["Standard"]
    },
    tags: ["desk", "lighting", "smarthome"],
    isFeatured: false,
    createdAt: new Date("2026-06-01")
  }
];

// Seeded Reviews
const initialReviews = [
  {
    _id: "r1",
    product: "p1",
    name: "Victoria Sterling",
    rating: 5,
    comment: "These headphones are absolutely magnificent! The soundstage is remarkably wide, and the glassmorphic aesthetics look spectacular on my workspace desk. The battery life holds up for weeks of casual listening.",
    helpfulVotes: 12,
    replies: [
      { name: "Aether Support", comment: "Thank you Victoria! We are delighted that you appreciate the high-resolution acoustic details and craftsmanship." }
    ],
    createdAt: new Date("2026-06-15")
  },
  {
    _id: "r2",
    product: "p1",
    name: "Marcus Vance",
    rating: 4,
    comment: "Excellent noise cancellation. Very comfortable for long flight hours. Audio is pristine, although the carrying case could be slightly smaller.",
    helpfulVotes: 4,
    replies: [],
    createdAt: new Date("2026-06-20")
  },
  {
    _id: "r3",
    product: "p2",
    name: "Elena Rostova",
    rating: 5,
    comment: "A true masterpiece of design. The obsidian bezel and titanium band match perfectly with formal attire. The weight is balanced, and it keeps time with absolute precision.",
    helpfulVotes: 18,
    replies: [],
    createdAt: new Date("2026-06-22")
  }
];

class MockDatabase {
  constructor() {
    this.categories = [...initialCategories];
    this.products = [...initialProducts];
    this.coupons = [...initialCoupons];
    this.reviews = [...initialReviews];
    
    // Seed default users (passwords are 'admin123' and 'user123' hashed)
    const salt = bcrypt.genSaltSync(10);
    this.users = [
      {
        _id: "u_admin",
        name: "Alexander Mercer",
        email: "admin@luxury.com",
        password: bcrypt.hashSync("admin123", salt),
        role: "admin",
        isVerified: true,
        addresses: [
          {
            _id: "addr1",
            street: "742 Fifth Avenue",
            city: "New York",
            state: "NY",
            postalCode: "10019",
            country: "United States",
            isDefault: true
          }
        ]
      },
      {
        _id: "u_customer",
        name: "Juliana Thorne",
        email: "user@luxury.com",
        password: bcrypt.hashSync("user123", salt),
        role: "user",
        isVerified: true,
        addresses: [
          {
            _id: "addr2",
            street: "88 Rue de l'Université",
            city: "Paris",
            state: "Île-de-France",
            postalCode: "75007",
            country: "France",
            isDefault: true
          }
        ]
      }
    ];

    this.orders = [
      {
        _id: "ord_1",
        user: "u_customer",
        orderItems: [
          {
            product: "p1",
            name: "Aether Pro ANC Headphones",
            quantity: 1,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
            price: 349.00,
            color: "#1e1e1e",
            size: "Standard"
          }
        ],
        shippingAddress: {
          street: "88 Rue de l'Université",
          city: "Paris",
          state: "Île-de-France",
          postalCode: "75007",
          country: "France"
        },
        paymentMethod: "Stripe",
        itemsPrice: 349.00,
        taxPrice: 27.92,
        shippingPrice: 15.00,
        totalPrice: 391.92,
        isPaid: true,
        paidAt: new Date("2026-06-25"),
        status: "Delivered",
        trackingCode: "TRK-98342792",
        isDelivered: true,
        deliveredAt: new Date("2026-06-28"),
        createdAt: new Date("2026-06-25")
      },
      {
        _id: "ord_2",
        user: "u_customer",
        orderItems: [
          {
            product: "p2",
            name: "Quantum Chrono Obsidian",
            quantity: 1,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
            price: 599.00,
            color: "#000000",
            size: "42mm"
          }
        ],
        shippingAddress: {
          street: "88 Rue de l'Université",
          city: "Paris",
          state: "Île-de-France",
          postalCode: "75007",
          country: "France"
        },
        paymentMethod: "Razorpay",
        itemsPrice: 599.00,
        taxPrice: 47.92,
        shippingPrice: 0.00,
        totalPrice: 646.92,
        isPaid: true,
        paidAt: new Date("2026-06-30"),
        status: "Shipped",
        trackingCode: "TRK-88349200",
        isDelivered: false,
        createdAt: new Date("2026-06-30")
      }
    ];

    this.carts = {}; // userId -> array of cartItems
    this.wishlists = {}; // userId -> array of products
  }

  // --- Users Operations ---
  registerUser(name, email, password) {
    const exists = this.users.find(u => u.email === email.toLowerCase());
    if (exists) throw new Error("User already exists");
    const salt = bcrypt.genSaltSync(10);
    const newUser = {
      _id: "u_" + Math.random().toString(36).substr(2, 9),
      name,
      email: email.toLowerCase(),
      password: bcrypt.hashSync(password, salt),
      role: "user",
      isVerified: false,
      addresses: []
    };
    this.users.push(newUser);
    return newUser;
  }

  findUserById(id) {
    return this.users.find(u => u._id === id);
  }

  findUserByEmail(email) {
    return this.users.find(u => u.email === email.toLowerCase());
  }

  // --- Products Operations ---
  getProducts(filters = {}) {
    let items = [...this.products];
    if (filters.category && filters.category !== 'All') {
      items = items.filter(p => p.category.toLowerCase() === filters.category.toLowerCase());
    }
    if (filters.brand) {
      items = items.filter(p => p.brand.toLowerCase() === filters.brand.toLowerCase());
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      items = items.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }
    if (filters.minPrice) {
      items = items.filter(p => p.price >= parseFloat(filters.minPrice));
    }
    if (filters.maxPrice) {
      items = items.filter(p => p.price <= parseFloat(filters.maxPrice));
    }
    if (filters.rating) {
      items = items.filter(p => p.ratings >= parseFloat(filters.rating));
    }
    if (filters.color) {
      items = items.filter(p => p.variants && p.variants.colors && p.variants.colors.includes(filters.color));
    }
    if (filters.size) {
      items = items.filter(p => p.variants && p.variants.sizes && p.variants.sizes.includes(filters.size));
    }
    // Sorting
    if (filters.sort) {
      if (filters.sort === 'price-low') items.sort((a, b) => a.price - b.price);
      else if (filters.sort === 'price-high') items.sort((a, b) => b.price - a.price);
      else if (filters.sort === 'rating') items.sort((a, b) => b.ratings - a.ratings);
      else if (filters.sort === 'newest') items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return items;
  }

  getProductById(id) {
    return this.products.find(p => p._id === id);
  }

  createProduct(data) {
    const newProduct = {
      _id: "p_" + Math.random().toString(36).substr(2, 9),
      slug: data.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
      ratings: 0,
      numReviews: 0,
      images: data.images || ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"],
      variants: data.variants || { colors: [], sizes: [] },
      tags: data.tags || [],
      isFeatured: data.isFeatured || false,
      createdAt: new Date(),
      ...data
    };
    this.products.push(newProduct);
    return newProduct;
  }

  updateProduct(id, data) {
    const index = this.products.findIndex(p => p._id === id);
    if (index === -1) return null;
    this.products[index] = { ...this.products[index], ...data };
    return this.products[index];
  }

  deleteProduct(id) {
    const index = this.products.findIndex(p => p._id === id);
    if (index === -1) return false;
    this.products.splice(index, 1);
    return true;
  }

  // --- Order Operations ---
  createOrder(userId, data) {
    const newOrder = {
      _id: "ord_" + Math.random().toString(36).substr(2, 9),
      user: userId,
      status: "Pending",
      isPaid: data.paymentMethod !== 'COD',
      paidAt: data.paymentMethod !== 'COD' ? new Date() : null,
      isDelivered: false,
      trackingCode: "TRK-" + Math.floor(10000000 + Math.random() * 90000000),
      createdAt: new Date(),
      ...data
    };
    
    // Decrement stock levels
    newOrder.orderItems.forEach(item => {
      const prod = this.getProductById(item.product);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });

    this.orders.push(newOrder);
    return newOrder;
  }

  // --- Cart Operations ---
  getCart(userId) {
    return this.carts[userId] || [];
  }

  saveCart(userId, items) {
    this.carts[userId] = items;
    return items;
  }

  // --- Wishlist Operations ---
  getWishlist(userId) {
    return this.wishlists[userId] || [];
  }

  saveWishlist(userId, items) {
    this.wishlists[userId] = items;
    return items;
  }

  // --- Review Operations ---
  getProductReviews(productId) {
    return this.reviews.filter(r => r.product === productId);
  }

  addReview(userId, name, productId, data) {
    const newReview = {
      _id: "rev_" + Math.random().toString(36).substr(2, 9),
      user: userId,
      name,
      product: productId,
      rating: data.rating,
      comment: data.comment,
      helpfulVotes: 0,
      replies: [],
      createdAt: new Date()
    };
    this.reviews.push(newReview);

    // Recompute product ratings
    const prodReviews = this.getProductReviews(productId);
    const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
    const prod = this.getProductById(productId);
    if (prod) {
      prod.ratings = parseFloat(avg.toFixed(1));
      prod.numReviews = prodReviews.length;
    }
    return newReview;
  }
}

export const mockDb = new MockDatabase();
export default mockDb;
