// Seeds and keeps state on localstorage for a bulletproof frontend-only demo option
const defaultProducts = [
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
    createdAt: "2026-06-01T12:00:00.000Z"
  },
  {
    _id: "p2",
    name: "Quantum Chrono Obsidian",
    slug: "quantum-chrono-obsidian",
    description: "A masterclass in horology. The Quantum Chronograph features a Japanese quartz movement encased in brushed titanium. Fitted with a scratch-resistant sapphire crystal glass, luminous hands, and water resistance up to 100m. Finished with an elegant magnetic mesh metal band.",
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
    createdAt: "2026-06-05T12:00:00.000Z"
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
    createdAt: "2026-06-10T12:00:00.000Z"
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
    createdAt: "2026-06-12T12:00:00.000Z"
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
    createdAt: "2026-06-15T12:00:00.000Z"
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
    createdAt: "2026-06-18T12:00:00.000Z"
  }
];

const defaultReviews = [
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
    createdAt: "2026-06-20T12:00:00.000Z"
  },
  {
    _id: "r2",
    product: "p1",
    name: "Marcus Vance",
    rating: 4,
    comment: "Excellent noise cancellation. Very comfortable for long flight hours. Audio is pristine, although the carrying case could be slightly smaller.",
    helpfulVotes: 4,
    replies: [],
    createdAt: "2026-06-22T12:00:00.000Z"
  }
];

const defaultUser = {
  _id: "u_customer",
  name: "Juliana Thorne",
  email: "user@luxury.com",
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
};

const defaultAdmin = {
  _id: "u_admin",
  name: "Alexander Mercer",
  email: "admin@luxury.com",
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
};

const defaultOrders = [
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
    paidAt: "2026-06-25T14:32:00.000Z",
    status: "Delivered",
    trackingCode: "TRK-98342792",
    isDelivered: true,
    deliveredAt: "2026-06-28T10:00:00.000Z",
    createdAt: "2026-06-25T14:32:00.000Z"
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
    paidAt: "2026-06-30T10:00:00.000Z",
    status: "Shipped",
    trackingCode: "TRK-88349200",
    isDelivered: false,
    createdAt: "2026-06-30T10:00:00.000Z"
  }
];

class LocalDb {
  constructor() {
    if (!localStorage.getItem('aura_products')) {
      localStorage.setItem('aura_products', JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem('aura_reviews')) {
      localStorage.setItem('aura_reviews', JSON.stringify(defaultReviews));
    }
    if (!localStorage.getItem('aura_users')) {
      localStorage.setItem('aura_users', JSON.stringify([defaultUser, defaultAdmin]));
    }
    if (!localStorage.getItem('aura_orders')) {
      localStorage.setItem('aura_orders', JSON.stringify(defaultOrders));
    }
  }

  // Auth Operations
  login(email, password) {
    const users = JSON.parse(localStorage.getItem('aura_users'));
    const user = users.find(u => u.email === email.toLowerCase());
    if (!user) throw new Error("Invalid email or password");
    // Mock passwords: 'user123' or 'admin123' or any if password checks matches
    if (password !== 'user123' && password !== 'admin123' && password.length < 4) {
      throw new Error("Password must be at least 4 characters for demo");
    }
    return { token: "mock_jwt_token_" + user._id, user };
  }

  register(name, email, password) {
    const users = JSON.parse(localStorage.getItem('aura_users'));
    const exists = users.find(u => u.email === email.toLowerCase());
    if (exists) throw new Error("Email already registered");
    
    const newUser = {
      _id: "u_" + Math.random().toString(36).substr(2, 9),
      name,
      email: email.toLowerCase(),
      role: "user",
      isVerified: true,
      addresses: []
    };
    
    users.push(newUser);
    localStorage.setItem('aura_users', JSON.stringify(users));
    return { token: "mock_jwt_token_" + newUser._id, user: newUser };
  }

  updateProfile(userId, data) {
    const users = JSON.parse(localStorage.getItem('aura_users'));
    const index = users.findIndex(u => u._id === userId);
    if (index === -1) throw new Error("User not found");

    if (data.name) users[index].name = data.name;
    if (data.email) users[index].email = data.email;

    localStorage.setItem('aura_users', JSON.stringify(users));
    return users[index];
  }

  addAddress(userId, address) {
    const users = JSON.parse(localStorage.getItem('aura_users'));
    const index = users.findIndex(u => u._id === userId);
    if (index === -1) throw new Error("User not found");

    if (address.isDefault) {
      users[index].addresses.forEach(a => a.isDefault = false);
    }
    const newAddr = {
      _id: "addr_" + Math.random().toString(36).substr(2, 9),
      ...address
    };
    users[index].addresses.push(newAddr);
    localStorage.setItem('aura_users', JSON.stringify(users));
    return users[index];
  }

  deleteAddress(userId, addressId) {
    const users = JSON.parse(localStorage.getItem('aura_users'));
    const index = users.findIndex(u => u._id === userId);
    if (index === -1) throw new Error("User not found");

    users[index].addresses = users[index].addresses.filter(a => a._id !== addressId);
    localStorage.setItem('aura_users', JSON.stringify(users));
    return users[index];
  }

  // Product Operations
  getProducts(filters = {}) {
    let list = JSON.parse(localStorage.getItem('aura_products'));
    
    if (filters.category && filters.category !== 'All') {
      list = list.filter(p => p.category.toLowerCase() === filters.category.toLowerCase());
    }
    if (filters.brand) {
      list = list.filter(p => p.brand.toLowerCase() === filters.brand.toLowerCase());
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }
    if (filters.minPrice) {
      list = list.filter(p => p.price >= parseFloat(filters.minPrice));
    }
    if (filters.maxPrice) {
      list = list.filter(p => p.price <= parseFloat(filters.maxPrice));
    }
    if (filters.rating) {
      list = list.filter(p => p.ratings >= parseFloat(filters.rating));
    }
    if (filters.color) {
      list = list.filter(p => p.variants && p.variants.colors && p.variants.colors.includes(filters.color));
    }
    if (filters.size) {
      list = list.filter(p => p.variants && p.variants.sizes && p.variants.sizes.includes(filters.size));
    }
    // Sorting
    if (filters.sort) {
      if (filters.sort === 'price-low') list.sort((a, b) => a.price - b.price);
      else if (filters.sort === 'price-high') list.sort((a, b) => b.price - a.price);
      else if (filters.sort === 'rating') list.sort((a, b) => b.ratings - a.ratings);
      else if (filters.sort === 'newest') list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return list;
  }

  getProduct(id) {
    const list = JSON.parse(localStorage.getItem('aura_products'));
    const prod = list.find(p => p._id === id || p.slug === id);
    if (!prod) return null;
    const reviews = JSON.parse(localStorage.getItem('aura_reviews')).filter(r => r.product === prod._id);
    return { product: prod, reviews };
  }

  createProduct(data) {
    const list = JSON.parse(localStorage.getItem('aura_products'));
    const newProduct = {
      _id: "p_" + Math.random().toString(36).substr(2, 9),
      slug: data.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
      ratings: 0,
      numReviews: 0,
      images: data.images || ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"],
      variants: data.variants || { colors: [], sizes: [] },
      tags: data.tags || [],
      isFeatured: data.isFeatured || false,
      createdAt: new Date().toISOString(),
      ...data
    };
    list.push(newProduct);
    localStorage.setItem('aura_products', JSON.stringify(list));
    return newProduct;
  }

  updateProduct(id, data) {
    const list = JSON.parse(localStorage.getItem('aura_products'));
    const index = list.findIndex(p => p._id === id);
    if (index === -1) return null;
    list[index] = { ...list[index], ...data };
    localStorage.setItem('aura_products', JSON.stringify(list));
    return list[index];
  }

  deleteProduct(id) {
    let list = JSON.parse(localStorage.getItem('aura_products'));
    const lengthBefore = list.length;
    list = list.filter(p => p._id !== id);
    localStorage.setItem('aura_products', JSON.stringify(list));
    return list.length < lengthBefore;
  }

  addProductReview(userId, name, productId, data) {
    const reviews = JSON.parse(localStorage.getItem('aura_reviews'));
    const newReview = {
      _id: "rev_" + Math.random().toString(36).substr(2, 9),
      user: userId,
      name,
      product: productId,
      rating: Number(data.rating),
      comment: data.comment,
      helpfulVotes: 0,
      replies: [],
      createdAt: new Date().toISOString()
    };
    reviews.push(newReview);
    localStorage.setItem('aura_reviews', JSON.stringify(reviews));

    // Recompute product rating
    const list = JSON.parse(localStorage.getItem('aura_products'));
    const index = list.findIndex(p => p._id === productId);
    if (index !== -1) {
      const prodReviews = reviews.filter(r => r.product === productId);
      const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
      list[index].ratings = parseFloat(avg.toFixed(1));
      list[index].numReviews = prodReviews.length;
      localStorage.setItem('aura_products', JSON.stringify(list));
    }
    return newReview;
  }

  // Order Operations
  createOrder(userId, data) {
    const orders = JSON.parse(localStorage.getItem('aura_orders'));
    const newOrder = {
      _id: "ord_" + Math.random().toString(36).substr(2, 9),
      user: userId,
      status: "Pending",
      isPaid: data.paymentMethod !== 'COD',
      paidAt: data.paymentMethod !== 'COD' ? new Date().toISOString() : null,
      isDelivered: false,
      trackingCode: "TRK-" + Math.floor(10000000 + Math.random() * 90000000),
      createdAt: new Date().toISOString(),
      ...data
    };
    
    // Decrement stock
    const products = JSON.parse(localStorage.getItem('aura_products'));
    newOrder.orderItems.forEach(item => {
      const pIndex = products.findIndex(p => p._id === item.product);
      if (pIndex !== -1) {
        products[pIndex].stock = Math.max(0, products[pIndex].stock - item.quantity);
      }
    });

    localStorage.setItem('aura_products', JSON.stringify(products));
    orders.push(newOrder);
    localStorage.setItem('aura_orders', JSON.stringify(orders));
    return newOrder;
  }

  getMyOrders(userId) {
    const orders = JSON.parse(localStorage.getItem('aura_orders'));
    return orders.filter(o => o.user === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  getAllOrders() {
    const orders = JSON.parse(localStorage.getItem('aura_orders'));
    const users = JSON.parse(localStorage.getItem('aura_users'));
    return orders.map(o => {
      const u = users.find(usr => usr._id === o.user);
      return { ...o, user: { _id: o.user, name: u?.name || 'Customer', email: u?.email || '' } };
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  updateOrderStatus(orderId, status) {
    const orders = JSON.parse(localStorage.getItem('aura_orders'));
    const index = orders.findIndex(o => o._id === orderId);
    if (index === -1) throw new Error("Order not found");
    orders[index].status = status;
    if (status === 'Delivered') {
      orders[index].isDelivered = true;
      orders[index].deliveredAt = new Date().toISOString();
    }
    localStorage.setItem('aura_orders', JSON.stringify(orders));
    return orders[index];
  }

  // Coupon Operations
  validateCoupon(code, amount) {
    const coupons = [
      { code: "LUXURY15", discountType: "percentage", discountAmount: 15, minPurchase: 100 },
      { code: "WELCOME50", discountType: "flat", discountAmount: 50, minPurchase: 300 }
    ];
    const cp = coupons.find(c => c.code === code.toUpperCase());
    if (!cp) throw new Error("Invalid promo code");
    if (amount < cp.minPurchase) throw new Error(`Minimum purchase of $${cp.minPurchase} is required`);
    return cp;
  }

  // Dashboard Stats
  getDashboardStats() {
    const orders = JSON.parse(localStorage.getItem('aura_orders'));
    const products = JSON.parse(localStorage.getItem('aura_products'));
    const users = JSON.parse(localStorage.getItem('aura_users'));

    const paidOrders = orders.filter(o => o.isPaid || o.status === 'Delivered');
    const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0);

    const recentOrders = orders.map(o => {
      const u = users.find(usr => usr._id === o.user);
      return { ...o, user: { name: u?.name || 'Customer', email: u?.email || '' } };
    }).slice(0, 5);

    const stockWarnings = products.filter(p => p.stock < 10);

    // Month trend setup
    const salesMap = { Jan: 15000, Feb: 18500, Mar: 16000, Apr: 21000, May: 24900, Jun: 29000 };
    paidOrders.forEach(o => {
      const m = new Date(o.createdAt).toLocaleString('default', { month: 'short' });
      if (salesMap[m] !== undefined) salesMap[m] += o.totalPrice;
    });

    const salesTrend = Object.keys(salesMap).map(k => ({
      name: k,
      sales: parseFloat(salesMap[k].toFixed(2))
    }));

    // Category breakdown
    const catMap = {};
    products.forEach(p => {
      catMap[p.category] = (catMap[p.category] || 0) + 1;
    });
    const categorySales = Object.keys(catMap).map(c => ({
      name: c,
      value: catMap[c]
    }));

    return {
      stats: {
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        totalOrders: orders.length,
        totalProducts: products.length,
        totalUsers: users.filter(u => u.role === 'user').length
      },
      recentOrders,
      stockWarnings,
      salesTrend,
      categorySales
    };
  }
}

export const mockLocalDb = new LocalDb();
export default mockLocalDb;
