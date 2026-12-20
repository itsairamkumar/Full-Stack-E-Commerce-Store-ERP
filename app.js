/**
 * Umakant Bangle Store — app.js
 * Modular Vanilla JavaScript Frontend (Storefront + Customer Account + Admin/Staff ERP)
 * Supports live Google Apps Script REST API (CORS text/plain JSON) AND automatic local Demo Mode.
 */

(() => {
  'use strict';

  /* ==========================================================================
     1. STORAGE KEYS, DEFAULT CONFIG & SEEDED BENGAL DEMO DATA
     ========================================================================== */

  const STORAGE = {
    API_URL: 'bb_api_url',
    TOKEN: 'bb_auth_token',
    ROLE: 'bb_auth_role',
    USER: 'bb_auth_user',
    CART: 'bb_cart_v2',
    WISHLIST: 'bb_guest_wishlist',
    VARIANTS: 'bb_selected_variants',
    COUPON: 'bb_applied_coupon',
    DEMO_DB: 'bb_demo_db_v2',
    STORE_CACHE: 'bb_storefront_cache_v1'
  };

  function getDefaultSeedDB() {
    return {
      settings: {
        store_name: 'Umakant Bangle Store',
        tagline: 'Authentic Bengal Crafts, Handloom & Flavours',
        currency: 'INR',
        tax_rate: '5',
        free_shipping_threshold: '999',
        flat_shipping_fee: '79',
        whatsapp_number: '919876543210',
        upi_id: 'UMAKANT@upi',
        support_email: 'support@UMAKANT.in',
        address: 'Park Street, Kolkata, West Bengal 700016',
        announcement_bar: 'Free shipping across India on orders above ₹999 • Use code BENGAL10 for 10% OFF'
      },
      banners: [
        {
          bannerId: 'BNR-01', title: 'Pujo Handloom Collection',
          subtitle: 'Tant, Jamdani & Muslin sarees woven in Shantipur & Phulia',
          badgeText: 'Heritage Weaves • GI Tagged', ctaText: 'Shop Handloom',
          targetCategory: 'Handloom',
          imageURL: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',
          accentColor: '#B4232C', sortOrder: 1, status: 'ACTIVE'
        },
        {
          bannerId: 'BNR-02', title: 'First Flush Darjeeling Tea',
          subtitle: 'Single-estate loose leaf teas plucked fresh from misty Himalayan slopes',
          badgeText: 'Harvest 2026 • Estate Direct', ctaText: 'Explore Teas',
          targetCategory: 'Tea',
          imageURL: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80',
          accentColor: '#2E5A44', sortOrder: 2, status: 'ACTIVE'
        },
        {
          bannerId: 'BNR-03', title: 'Authentic Mishti & Pantry',
          subtitle: 'Nolen Gur, Gobindobhog rice & cold-pressed Kachi Ghani mustard oil',
          badgeText: 'Seasonal Delicacies', ctaText: 'Shop Pantry',
          targetCategory: 'Pantry & Sweets',
          imageURL: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
          accentColor: '#D4A017', sortOrder: 3, status: 'ACTIVE'
        },
        {
          bannerId: 'BNR-04', title: 'Bankura Terracotta & Dokra',
          subtitle: 'Lost-wax brass art & clay horses sculpted by village artisans',
          badgeText: 'Artisan Direct • Limited', ctaText: 'Discover Crafts',
          targetCategory: 'Handicrafts',
          imageURL: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80',
          accentColor: '#B84A39', sortOrder: 4, status: 'ACTIVE'
        }
      ],
      products: [
        {
          productId: 'PRD-101', sku: 'BB-HND-101', name: 'Shantipur Tant Saree',
          category: 'Handloom', shortDesc: 'Pure cotton saree with classic woven temple border.',
          description: 'Woven on traditional pit looms in Shantipur, Nadia district, this breathable pure cotton Tant saree features delicate buti motifs and a crisp zari-kissed pallu.',
          unit: 'Saree (5.5m)', price: 1450, comparePrice: 1999, stock: 19,
          imageURL: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'GI Tagged', featured: true, status: 'ACTIVE',
          variants: [
            { colorName: 'Alta Red', hex: '#B4232C', imageURL: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80', stock: 8, price: 1450 },
            { colorName: 'Kora Ivory', hex: '#F5F1E6', imageURL: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80', stock: 6, price: 1450 },
            { colorName: 'Baluchari Indigo', hex: '#1E3A5F', imageURL: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80', stock: 2, price: 1520 },
            { colorName: 'Haldi Mustard', hex: '#D4A017', imageURL: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80', stock: 3, price: 1450 }
          ]
        },
        {
          productId: 'PRD-102', sku: 'BB-HND-102', name: 'Dhakai Jamdani Saree',
          category: 'Handloom', shortDesc: 'Heirloom muslin-cotton Jamdani with inlaid floral motifs.',
          description: 'Crafted over three weeks by master Jamdani artisans, each motif is painstakingly inlaid directly on the loom for a feather-light festive drape.',
          unit: 'Saree (5.5m)', price: 3890, comparePrice: 4990, stock: 9,
          imageURL: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'Bestseller', featured: true, status: 'ACTIVE',
          variants: [
            { colorName: 'Pearl White', hex: '#FAF7F2', imageURL: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80', stock: 5, price: 3890 },
            { colorName: 'Kumkum Red', hex: '#A61C28', imageURL: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80', stock: 4, price: 3990 },
            { colorName: 'Peacock Teal', hex: '#0F6B6E', imageURL: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80', stock: 0, price: 3890 }
          ]
        },
        {
          productId: 'PRD-103', sku: 'BB-HND-103', name: 'Kantha Stitch Dupatta',
          category: 'Handloom', shortDesc: 'Hand-embroidered cotton dupatta by Bolpur collectives.',
          description: 'Each dupatta carries hundreds of tiny hand-sewn Kantha stitches forming traditional alpana and lotus stories on soft pure handloom cotton.',
          unit: 'Dupatta (2.4m)', price: 1190, comparePrice: 1590, stock: 14,
          imageURL: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'Artisan Made', featured: true, status: 'ACTIVE',
          variants: [
            { colorName: 'Terracotta', hex: '#B84A39', imageURL: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80', stock: 6, price: 1190 },
            { colorName: 'Midnight Indigo', hex: '#22305A', imageURL: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80', stock: 5, price: 1190 },
            { colorName: 'Forest Green', hex: '#2E5A44', imageURL: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80', stock: 3, price: 1240 }
          ]
        },
        {
          productId: 'PRD-104', sku: 'BB-HND-104', name: 'Handloom Cotton Kurta',
          category: 'Handloom', shortDesc: 'Breathable khadi-cotton panjabi with minimal embroidery.',
          description: 'Classic Kolkata panjabi silhouette woven in medium-weight handloom cotton with wooden buttons and mandarin collar.',
          unit: 'Piece (M–XXL)', price: 1290, comparePrice: 1750, stock: 17,
          imageURL: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'New', featured: false, status: 'ACTIVE',
          variants: [
            { colorName: 'Sandalwood Cream', hex: '#EFE5D1', imageURL: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=800&q=80', stock: 9, price: 1290 },
            { colorName: 'Brick Red', hex: '#9E3A2F', imageURL: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80', stock: 5, price: 1290 },
            { colorName: 'Charcoal Black', hex: '#232629', imageURL: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80', stock: 3, price: 1350 }
          ]
        },
        {
          productId: 'PRD-105', sku: 'BB-HCR-105', name: 'Bankura Terracotta Horse',
          category: 'Handicrafts', shortDesc: 'Iconic Panchmura twin horses hand-shaped & kiln-fired.',
          description: 'A timeless emblem of Bengali folk artistry from Panchmura village, Bankura. Wheel-turned hollow clay sculpted and wood-fired by generational potters.',
          unit: 'Set of 2 (10 in)', price: 1250, comparePrice: 1650, stock: 11,
          imageURL: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'GI Tagged', featured: true, status: 'ACTIVE',
          variants: [
            { colorName: 'Burnt Clay', hex: '#B84A39', imageURL: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80', stock: 6, price: 1250 },
            { colorName: 'Smoked Black', hex: '#2E2D2B', imageURL: 'https://images.unsplash.com/photo-1610701596007-115028610fa1?auto=format&fit=crop&w=800&q=80', stock: 2, price: 1320 },
            { colorName: 'Antique Ochre', hex: '#C48A3A', imageURL: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80', stock: 3, price: 1250 }
          ]
        },
        {
          productId: 'PRD-106', sku: 'BB-HCR-106', name: 'Dokra Brass Tribal Lamp',
          category: 'Handicrafts', shortDesc: 'Lost-wax cast brass diya lamp from Bikna metalworkers.',
          description: 'Using the 4,000-year-old cire perdue lost-wax casting technique, artisans coil fine wax threads to create this heirloom brass lamp.',
          unit: 'Piece (8 in)', price: 1650, comparePrice: 2200, stock: 7,
          imageURL: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'Limited', featured: true, status: 'ACTIVE',
          variants: [
            { colorName: 'Antique Brass', hex: '#B08D57', imageURL: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80', stock: 5, price: 1650 },
            { colorName: 'Oxidized Bronze', hex: '#6E4F2F', imageURL: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80', stock: 2, price: 1750 }
          ]
        },
        {
          productId: 'PRD-107', sku: 'BB-TEA-107', name: 'Darjeeling First Flush Tea',
          category: 'Tea', shortDesc: 'Whole-leaf spring harvest with floral muscatel aroma.',
          description: 'Picked in early March from high-elevation gardens above 5,000 feet, delivering a bright golden cup with notes of wild honey and apricot.',
          unit: '250g Tin / Caddy', price: 680, comparePrice: 850, stock: 26,
          imageURL: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'Estate Direct', featured: true, status: 'ACTIVE',
          variants: [
            { colorName: 'Estate Tin', hex: '#2E5A44', imageURL: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', stock: 18, price: 680 },
            { colorName: 'Gift Caddy', hex: '#D4A017', imageURL: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80', stock: 8, price: 790 }
          ]
        },
        {
          productId: 'PRD-108', sku: 'BB-PNT-108', name: 'Nolen Gur Date Jaggery',
          category: 'Pantry & Sweets', shortDesc: 'Winter-harvest liquid Khejur Gur in 500g glass jar.',
          description: 'Slow-reduced over wood fires right after dawn palm tapping in Nadia for unmistakable caramel-floral richness in payesh and pithe.',
          unit: '500g Glass Jar', price: 340, comparePrice: 420, stock: 22,
          imageURL: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'Seasonal', featured: true, status: 'ACTIVE',
          variants: [
            { colorName: 'Glass Jar', hex: '#7A421D', imageURL: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80', stock: 22, price: 340 }
          ]
        },
        {
          productId: 'PRD-109', sku: 'BB-PNT-109', name: 'Gobindobhog Rice 2kg',
          category: 'Pantry & Sweets', shortDesc: 'GI-tagged short-grain Bengali rice with buttery aroma.',
          description: 'Aged Burdwan Gobindobhog rice cooks fluffy and pearly white—essential for bhoger khichuri, pulao, and creamy payesh.',
          unit: '2kg Cloth Bag', price: 420, comparePrice: 499, stock: 30,
          imageURL: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'GI Tagged', featured: false, status: 'ACTIVE',
          variants: [
            { colorName: 'Cloth Bag', hex: '#E7DEC8', imageURL: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', stock: 30, price: 420 }
          ]
        },
        {
          productId: 'PRD-110', sku: 'BB-PNT-110', name: 'Kachi Ghani Mustard Oil',
          category: 'Pantry & Sweets', shortDesc: 'Wood-pressed bold jhaanjh mustard oil in 1L tin.',
          description: 'Cold-pressed slowly in traditional wooden ghani mills without heat or refining to preserve authentic Bengali kitchen sharpness.',
          unit: '1L Tin Pack', price: 285, comparePrice: 340, stock: 34,
          imageURL: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'Cold Pressed', featured: false, status: 'ACTIVE',
          variants: [
            { colorName: 'Tin Pack', hex: '#D4A017', imageURL: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', stock: 34, price: 285 }
          ]
        },
        {
          productId: 'PRD-111', sku: 'BB-SPC-111', name: 'Panch Phoron Blend 200g',
          category: 'Spices', shortDesc: 'Whole five-spice tempering blend for dal & shukto.',
          description: 'Balanced Bengali whole spice mix of fenugreek, nigella, cumin, mustard, and fennel packed in an aroma-locked pouch.',
          unit: '200g Pouch', price: 160, comparePrice: 210, stock: 45,
          imageURL: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'Essential', featured: false, status: 'ACTIVE',
          variants: [
            { colorName: 'Aroma Pouch', hex: '#8F5A2A', imageURL: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80', stock: 45, price: 160 }
          ]
        },
        {
          productId: 'PRD-112', sku: 'BB-SWT-112', name: 'Tin-Packed Rosogolla 1kg',
          category: 'Pantry & Sweets', shortDesc: 'Spongy chhena dumplings sealed fresh in light syrup.',
          description: 'Choose between Classic White sugar syrup or rich winter-special Nolen Gur syrup, vacuum-sealed for nationwide delivery.',
          unit: '1kg Sealed Tin', price: 320, comparePrice: 380, stock: 20,
          imageURL: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
          gallery: [], badge: 'Bestseller', featured: true, status: 'ACTIVE',
          variants: [
            { colorName: 'Classic White', hex: '#FAF7F2', imageURL: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80', stock: 12, price: 320 },
            { colorName: 'Nolen Gur', hex: '#9B5A2E', imageURL: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80', stock: 8, price: 360 }
          ]
        }
      ],
      coupons: [
        { couponId: 'CPN-01', code: 'BENGAL10', discountType: 'PERCENT', discountValue: 10, minOrderAmount: 500, maxDiscount: 300, expiryDate: '2027-12-31', usageLimit: 500, usedCount: 14, status: 'ACTIVE' },
        { couponId: 'CPN-02', code: 'WELCOME150', discountType: 'FLAT', discountValue: 150, minOrderAmount: 1000, maxDiscount: 150, expiryDate: '2027-12-31', usageLimit: 300, usedCount: 8, status: 'ACTIVE' }
      ],
      customers: [
        {
          customerId: 'CUS-1001', fullName: 'Ananya Roy', email: 'ananya@demo.com', phone: '9830011223',
          passwordPlain: 'demo1234',
          addresses: [{ id: 'ADDR-1', label: 'Home', name: 'Ananya Roy', phone: '9830011223', line1: '14B Hindustan Park, Gariahat', line2: 'Near South City Lane', city: 'Kolkata', state: 'West Bengal', pincode: '700029', isDefault: true }],
          wishlist: ['PRD-101', 'PRD-105'], status: 'ACTIVE', createdAt: '2026-11-10T10:00:00.000Z', lastLogin: '2026-12-18T14:20:00.000Z'
        }
      ],
      orders: [
        {
          orderId: 'OID-1001', orderNo: 'ORD-2026-0001', date: '2026-12-05', timestamp: '2026-12-05T09:15:00.000Z',
          customerId: 'CUS-1001', customerName: 'Ananya Roy', phone: '9830011223', email: 'ananya@demo.com',
          address: { label: 'Home', name: 'Ananya Roy', phone: '9830011223', line1: '14B Hindustan Park, Gariahat', line2: 'Near South City Lane', city: 'Kolkata', state: 'West Bengal', pincode: '700029' },
          items: [
            { productId: 'PRD-101', name: 'Shantipur Tant Saree', colorName: 'Alta Red', colorHex: '#B4232C', imageURL: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80', unitPrice: 1450, qty: 1, lineTotal: 1450 },
            { productId: 'PRD-107', name: 'Darjeeling First Flush Tea', colorName: 'Estate Tin', colorHex: '#2E5A44', imageURL: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', unitPrice: 680, qty: 1, lineTotal: 680 }
          ],
          subtotal: 2130, couponCode: 'BENGAL10', discountAmount: 213, shippingFee: 0, taxAmount: 96, grandTotal: 2013,
          paymentMode: 'UPI / QR', paymentStatus: 'PAID', orderStatus: 'DELIVERED', notes: 'Gift wrap please', updatedBy: 'admin'
        },
        {
          orderId: 'OID-1002', orderNo: 'ORD-2026-0002', date: '2026-12-14', timestamp: '2026-12-14T15:30:00.000Z',
          customerId: 'CUS-1001', customerName: 'Ananya Roy', phone: '9830011223', email: 'ananya@demo.com',
          address: { label: 'Home', name: 'Ananya Roy', phone: '9830011223', line1: '14B Hindustan Park, Gariahat', line2: 'Near South City Lane', city: 'Kolkata', state: 'West Bengal', pincode: '700029' },
          items: [
            { productId: 'PRD-105', name: 'Bankura Terracotta Horse', colorName: 'Burnt Clay', colorHex: '#B84A39', imageURL: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80', unitPrice: 1250, qty: 1, lineTotal: 1250 }
          ],
          subtotal: 1250, couponCode: '', discountAmount: 0, shippingFee: 0, taxAmount: 63, grandTotal: 1313,
          paymentMode: 'Card', paymentStatus: 'PAID', orderStatus: 'SHIPPED', notes: 'Fragile terracotta packing', updatedBy: 'staff'
        },
        {
          orderId: 'OID-1003', orderNo: 'ORD-2026-0003', date: '2026-12-19', timestamp: '2026-12-19T11:40:00.000Z',
          customerId: 'CUS-1001', customerName: 'Ananya Roy', phone: '9830011223', email: 'ananya@demo.com',
          address: { label: 'Home', name: 'Ananya Roy', phone: '9830011223', line1: '14B Hindustan Park, Gariahat', line2: 'Near South City Lane', city: 'Kolkata', state: 'West Bengal', pincode: '700029' },
          items: [
            { productId: 'PRD-112', name: 'Tin-Packed Rosogolla 1kg', colorName: 'Nolen Gur', colorHex: '#9B5A2E', imageURL: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80', unitPrice: 360, qty: 2, lineTotal: 720 },
            { productId: 'PRD-111', name: 'Panch Phoron Blend 200g', colorName: 'Aroma Pouch', colorHex: '#8F5A2A', imageURL: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80', unitPrice: 160, qty: 1, lineTotal: 160 }
          ],
          subtotal: 880, couponCode: '', discountAmount: 0, shippingFee: 79, taxAmount: 44, grandTotal: 1003,
          paymentMode: 'Cash on Delivery', paymentStatus: 'PENDING', orderStatus: 'PLACED', notes: 'Call before delivery', updatedBy: 'customer'
        }
      ],
      users: [
        { userId: 'USR-01', username: 'admin', fullName: 'Saurabh Chatterjee (Owner)', pin: '1234', role: 'ADMIN', status: 'ACTIVE', lastLogin: '' },
        { userId: 'USR-02', username: 'manager', fullName: 'Rituparna Sen (Store Manager)', pin: '2222', role: 'MANAGER', status: 'ACTIVE', lastLogin: '' },
        { userId: 'USR-03', username: 'staff', fullName: 'Subhojit Pal (Dispatch Desk)', pin: '3333', role: 'STAFF', status: 'ACTIVE', lastLogin: '' }
      ],
      auditLogs: [
        { Timestamp: new Date().toISOString(), Username: 'system', Role: 'SYSTEM', Action: 'DEMO_SEED', Details: 'Initialized Umakant Bangle Store demo dataset' }
      ],
      inventoryLogs: []
    };
  }

  const state = {
    apiUrl: localStorage.getItem(STORAGE.API_URL) || 'https://script.google.com/macros/s/AKfycby8teYgGFeVC33r3RfC7-SuZbzGl-sCuI8WKmIuYnrIsKwgnLAa0_5XGqg39ne8y50/exec',
    token: localStorage.getItem(STORAGE.TOKEN) || '',
    role: localStorage.getItem(STORAGE.ROLE) || 'GUEST',
    user: safeParse(localStorage.getItem(STORAGE.USER), null),
    settings: {},
    banners: [],
    products: [],
    selectedVariantByProduct: safeParse(localStorage.getItem(STORAGE.VARIANTS), {}),
    cart: safeParse(localStorage.getItem(STORAGE.CART), []),
    guestWishlist: safeParse(localStorage.getItem(STORAGE.WISHLIST), []),
    appliedCoupon: safeParse(localStorage.getItem(STORAGE.COUPON), null),
    filters: { search: '', category: 'All', color: 'All', sort: 'featured' },
    visibleLimit: 6,
    showAllProducts: false,
    heroIndex: 0,
    heroTimer: null,
    heroPaused: false,
    quickView: { productId: null, colorName: null, size: '2-6', qty: 1 },
    setBuilder: [null, null, null],
    customerAccount: { customer: null, orders: [], activeTab: 'orders' },
    erp: { activeView: 'dashboard', data: null, profitMode: 'monthly' },
    lastOrder: null,
    pendingCheckoutAfterLogin: false
  };

  /* ==========================================================================
     2. UTILITIES & RESILIENT BENGAL SVG ARTWORK GENERATOR
     ========================================================================== */

  function safeParse(raw, fallback) {
    try {
      const v = JSON.parse(raw);
      return v !== null && v !== undefined ? v : fallback;
    } catch { return fallback; }
  }

  function safeUrl(raw, fallback = '') {
    const s = String(raw || '').trim();
    if (!s) return fallback;
    if (/^(https?:\/\/|\.\/|data:image\/)/i.test(s)) return s;
    return fallback;
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function formatINR(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function getBengalFallbackSVG(productName, category, colorHex, colorName) {
    const hex = colorHex || '#B4232C';
    const cat = String(category || '').toLowerCase();
    const nm = String(productName || '').toLowerCase();
    const isLight = ['#FAF7F2', '#F5F1E6', '#EFE5D1', '#E7DEC8', '#FFFFFF', '#CBD5E1'].includes(hex.toUpperCase());
    const ringStroke = isLight ? '#C9B9A6' : hex;

    let artwork = '';
    if (cat.includes('bangle') || cat.includes('kangan') || cat.includes('shakha') || cat.includes('bridal') || nm.includes('chuda') || nm.includes('kada') || nm.includes('pola') || nm.includes('kangan')) {
      artwork = `
        <ellipse cx="200" cy="242" rx="108" ry="18" fill="rgba(30,24,20,0.11)"/>
        <g transform="translate(200,152)">
          <ellipse cx="-24" cy="4" rx="74" ry="70" fill="none" stroke="${ringStroke}" stroke-width="18" opacity="0.72"/>
          <ellipse cx="-24" cy="4" rx="82" ry="78" fill="none" stroke="#D4A017" stroke-width="2.5" opacity="0.8"/>
          <ellipse cx="24" cy="8" rx="72" ry="68" fill="none" stroke="#D4A017" stroke-width="15"/>
          <ellipse cx="24" cy="8" rx="64" ry="60" fill="none" stroke="#FDE68A" stroke-width="2.5" stroke-dasharray="6 9"/>
          <ellipse cx="0" cy="-2" rx="76" ry="72" fill="none" stroke="${ringStroke}" stroke-width="22"/>
          <ellipse cx="0" cy="-2" rx="86" ry="82" fill="none" stroke="#D4A017" stroke-width="3"/>
          <ellipse cx="0" cy="-2" rx="66" ry="62" fill="none" stroke="#EAB308" stroke-width="2"/>
          <path d="M -54 -44 A 72 68 0 0 1 32 -66" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="5" stroke-linecap="round"/>
          <circle cx="-62" cy="18" r="3.5" fill="#FFFDF5"/>
          <circle cx="62" cy="-14" r="3.5" fill="#FFFDF5"/>
          <circle cx="48" cy="44" r="3.5" fill="#FFFDF5"/>
          <circle cx="-46" cy="-46" r="3" fill="#FFFDF5"/>
        </g>`;
    } else if (cat.includes('lip') || nm.includes('lip')) {
      artwork = `
        <ellipse cx="200" cy="248" rx="68" ry="12" fill="rgba(30,24,20,0.12)"/>
        <g transform="translate(200,155) rotate(-10)">
          <rect x="-28" y="6" width="56" height="82" rx="8" fill="#1F242D"/>
          <rect x="-28" y="-4" width="56" height="16" rx="4" fill="#D4A017"/>
          <path d="M -20 -4 L -20 -64 Q 0 -86 20 -48 L 20 -4 Z" fill="${hex}"/>
          <path d="M -12 -14 L -12 -52" stroke="rgba(255,255,255,0.5)" stroke-width="4" stroke-linecap="round"/>
        </g>`;
    } else if (cat.includes('nail') || cat.includes('bindi')) {
      artwork = `
        <ellipse cx="200" cy="248" rx="62" ry="12" fill="rgba(30,24,20,0.12)"/>
        <g transform="translate(200,150)">
          <rect x="-18" y="-76" width="36" height="58" rx="7" fill="#1F242D"/>
          <rect x="-42" y="-18" width="84" height="96" rx="18" fill="rgba(255,255,255,0.9)" stroke="#E5E7EB" stroke-width="3"/>
          <rect x="-34" y="6" width="68" height="64" rx="12" fill="${hex}"/>
          <path d="M -24 14 L -24 58" stroke="rgba(255,255,255,0.55)" stroke-width="5" stroke-linecap="round"/>
        </g>`;
    } else if (cat.includes('eye') || nm.includes('kajal') || nm.includes('liner') || nm.includes('mascara')) {
      artwork = `
        <ellipse cx="200" cy="245" rx="76" ry="12" fill="rgba(30,24,20,0.1)"/>
        <g transform="translate(200,148)">
          <path d="M -88 0 Q 0 -64 88 0 Q 0 64 -88 0 Z" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="5"/>
          <circle cx="0" cy="0" r="28" fill="${hex}"/>
          <circle cx="-8" cy="-8" r="8" fill="rgba(255,255,255,0.85)"/>
          <path d="M -52 -24 L -64 -44 M -20 -36 L -24 -58 M 20 -36 L 24 -58 M 52 -24 L 64 -44" stroke="#1E3A5F" stroke-width="4" stroke-linecap="round"/>
        </g>`;
    } else if (cat.includes('skin') || nm.includes('serum') || nm.includes('mist') || nm.includes('gel')) {
      artwork = `
        <ellipse cx="200" cy="248" rx="64" ry="12" fill="rgba(30,24,20,0.1)"/>
        <g transform="translate(200,152)">
          <path d="M 0 -76 C 0 -76 -50 -10 -50 32 A 50 50 0 0 0 50 32 C 50 -10 0 -76 0 -76 Z" fill="${hex}" opacity="0.88"/>
          <path d="M -22 24 A 24 24 0 0 0 0 56" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="5" stroke-linecap="round"/>
          <circle cx="0" cy="-76" r="10" fill="#D4A017"/>
        </g>`;
    } else {
      artwork = `
        <ellipse cx="200" cy="246" rx="76" ry="13" fill="rgba(30,24,20,0.11)"/>
        <g transform="translate(200,150)">
          <circle cx="0" cy="0" r="74" fill="#FFFFFF" stroke="#D4A017" stroke-width="8"/>
          <circle cx="0" cy="0" r="54" fill="${hex}" opacity="0.92"/>
          <path d="M -32 -28 A 46 46 0 0 1 28 -32" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="5" stroke-linecap="round"/>
        </g>`;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
      <defs>
        <radialGradient id="spot" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="${hex}" stop-opacity="0.16"/>
          <stop offset="68%" stop-color="#FAF6EF" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#F2EAE0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#spot)"/>
      <circle cx="200" cy="150" r="118" fill="none" stroke="rgba(212,160,23,0.18)" stroke-width="1.5"/>
      ${artwork}
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function jsAttr(str) {
    return escapeHtml(JSON.stringify(String(str || '')));
  }

  function resolveImgError(imgEl, productName, category, colorHex, colorName) {
    imgEl.onerror = null;
    imgEl.src = getBengalFallbackSVG(productName, category, colorHex, colorName);
  }

  window.__bbFallback = resolveImgError;

  function showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '!' : '•'}</span><span>${escapeHtml(msg)}</span>`;
    container.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(20px)'; setTimeout(() => el.remove(), 220); }, 3400);
  }

  /* ==========================================================================
     3. DEMO LOCAL DATABASE ENGINE (Used seamlessly when API URL is blank)
     ========================================================================== */

  function getDemoDB() {
    let db = safeParse(localStorage.getItem(STORAGE.DEMO_DB), null);
    if (!db || !Array.isArray(db.products)) {
      db = getDefaultSeedDB();
      localStorage.setItem(STORAGE.DEMO_DB, JSON.stringify(db));
    }
    return db;
  }

  function saveDemoDB(db) {
    localStorage.setItem(STORAGE.DEMO_DB, JSON.stringify(db));
  }

  function computeCouponLocal(db, code, subtotal, itemCount = 0) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) return { valid: true, discount: 0, coupon: null };
    if (clean === 'COMBO10' || clean === 'COMBO15') {
      const req = clean === 'COMBO15' ? 3 : 2;
      const pct = clean === 'COMBO15' ? 15 : 10;
      if (itemCount > 0 && itemCount < req) return { valid: false, discount: 0, message: `${clean} requires at least ${req} items in cart.` };
      const discount = Math.min(Math.round((subtotal * pct) / 100), subtotal);
      return { valid: true, discount, coupon: null, message: `Combo ${clean} applied! You save ₹${discount} (${pct}% OFF).` };
    }
    const c = db.coupons.find(x => x.code.toUpperCase() === clean);
    if (!c || c.status !== 'ACTIVE') return { valid: false, discount: 0, message: 'Invalid or inactive coupon code.' };
    if (subtotal < Number(c.minOrderAmount || 0)) return { valid: false, discount: 0, message: `Minimum order ₹${c.minOrderAmount} required for ${clean}.` };
    let discount = c.discountType === 'FLAT' ? Number(c.discountValue) : Math.round((subtotal * Number(c.discountValue)) / 100);
    if (c.maxDiscount > 0 && discount > Number(c.maxDiscount)) discount = Number(c.maxDiscount);
    discount = Math.min(discount, subtotal);
    return { valid: true, discount, coupon: c, message: `Coupon ${clean} applied! You save ₹${discount}.` };
  }

  function demoApiCall(action, payload) {
    const db = getDemoDB();
    switch (action) {
      case 'get_storefront':
        return {
          success: true,
          settings: db.settings,
          announcement: db.settings.announcement_bar,
          banners: db.banners.filter(b => b.status === 'ACTIVE').sort((a, b) => a.sortOrder - b.sortOrder),
          products: db.products.filter(p => p.status === 'ACTIVE'),
          latencyMs: 12
        };

      case 'setup':
        saveDemoDB(getDefaultSeedDB());
        return { success: true, message: 'Demo database reset & seeded successfully.', latencyMs: 18 };

      case 'customer_register': {
        const email = String(payload.email || '').trim().toLowerCase();
        if (db.customers.some(c => c.email.toLowerCase() === email)) return { success: false, error: 'Email already registered.' };
        const customer = {
          customerId: 'CUS-' + (1001 + db.customers.length),
          fullName: payload.fullName, email, phone: payload.phone, passwordPlain: payload.password,
          addresses: [], wishlist: [...state.guestWishlist], status: 'ACTIVE', createdAt: new Date().toISOString()
        };
        db.customers.push(customer); saveDemoDB(db);
        const safe = { ...customer }; delete safe.passwordPlain;
        return { success: true, token: 'DEMO_CUST_' + customer.customerId, role: 'CUSTOMER', customer: safe, latencyMs: 15 };
      }

      case 'customer_login': {
        const email = String(payload.email || '').trim().toLowerCase();
        const c = db.customers.find(x => x.email.toLowerCase() === email && x.passwordPlain === payload.password);
        if (!c) return { success: false, error: 'Invalid email or password.' };
        const safe = { ...c }; delete safe.passwordPlain;
        return { success: true, token: 'DEMO_CUST_' + c.customerId, role: 'CUSTOMER', customer: safe, latencyMs: 14 };
      }

      case 'get_customer_account': {
        const cid = state.user?.customerId;
        const c = db.customers.find(x => x.customerId === cid);
        if (!c) return { success: false, error: 'Session expired.', code: 'SESSION_EXPIRED' };
        const safe = { ...c }; delete safe.passwordPlain;
        const orders = db.orders.filter(o => o.customerId === cid).sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)));
        return { success: true, customer: safe, orders, latencyMs: 11 };
      }

      case 'update_customer_profile': {
        const c = db.customers.find(x => x.customerId === state.user?.customerId);
        if (!c || state.role !== 'CUSTOMER') return { success: false, error: 'Unauthorized' };
        if (payload.fullName) c.fullName = payload.fullName;
        if (payload.phone !== undefined) c.phone = payload.phone;
        if (payload.newPassword) {
          if (!payload.currentPassword || payload.currentPassword !== c.passwordPlain) {
            return { success: false, error: 'Current password is required and must match.' };
          }
          if (String(payload.newPassword).length < 6) {
            return { success: false, error: 'New password must be at least 6 characters.' };
          }
          c.passwordPlain = payload.newPassword;
        }
        saveDemoDB(db);
        const safe = { ...c }; delete safe.passwordPlain;
        return { success: true, message: 'Profile updated.', customer: safe };
      }

      case 'save_customer_addresses': {
        const c = db.customers.find(x => x.customerId === state.user?.customerId);
        if (!c) return { success: false, error: 'Unauthorized' };
        c.addresses = payload.addresses || []; saveDemoDB(db);
        return { success: true, message: 'Addresses saved.', addresses: c.addresses };
      }

      case 'toggle_wishlist': {
        const c = db.customers.find(x => x.customerId === state.user?.customerId);
        if (!c) return { success: false, error: 'Unauthorized' };
        c.wishlist = Array.isArray(c.wishlist) ? c.wishlist : [];
        const i = c.wishlist.indexOf(payload.productId);
        let added = false;
        if (i >= 0) c.wishlist.splice(i, 1); else { c.wishlist.push(payload.productId); added = true; }
        saveDemoDB(db);
        return { success: true, added, wishlist: c.wishlist };
      }

      case 'validate_coupon': {
        const res = computeCouponLocal(db, payload.code, Number(payload.subtotal || 0), Number(payload.itemCount || 0));
        return res.valid ? { success: true, code: String(payload.code).toUpperCase(), discount: res.discount, message: res.message } : { success: false, error: res.message };
      }

      case 'place_order': {
        const cid = state.user?.customerId;
        const c = db.customers.find(x => x.customerId === cid);
        if (!c) return { success: false, error: 'Please sign in as a customer to place an order.' };
        let subtotal = 0;
        const items = [];
        for (const req of payload.items || []) {
          const p = db.products.find(x => x.productId === req.productId);
          if (!p) return { success: false, error: 'Product not found: ' + req.productId };
          const v = (p.variants || []).find(x => x.colorName.toLowerCase() === String(req.colorName).toLowerCase());
          if (v) {
            if (v.stock < req.qty) return { success: false, error: `Insufficient stock for ${p.name} (${v.colorName}). Only ${v.stock} left.` };
            v.stock -= req.qty;
            p.stock = p.variants.reduce((s, x) => s + Number(x.stock || 0), 0);
          }
          const unitPrice = v?.price || p.price;
          const lineTotal = unitPrice * req.qty;
          subtotal += lineTotal;
          items.push({ productId: p.productId, name: p.name, colorName: v?.colorName || req.colorName, colorHex: v?.hex || '#B84A39', imageURL: v?.imageURL || p.imageURL, unitPrice, qty: req.qty, lineTotal });
        }
        const totalQty = items.reduce((s, it) => s + Number(it.qty || 0), 0);
        const cRes = computeCouponLocal(db, payload.couponCode, subtotal, totalQty);
        if (!cRes.valid) return { success: false, error: cRes.message };
        const disc = cRes.discount;
        if (cRes.coupon) cRes.coupon.usedCount += 1;
        const afterDisc = Math.max(0, subtotal - disc);
        const ship = afterDisc >= Number(db.settings.free_shipping_threshold) ? 0 : Number(db.settings.flat_shipping_fee);
        const tax = Math.round((afterDisc * Number(db.settings.tax_rate)) / 100);
        const seq = db.orders.length + 1;
        const paymentMode = payload.paymentMode || 'UPI / QR';
        const upiRef = String(payload.upiRef || '').trim();
        const combinedNotes = (paymentMode === 'UPI / QR' && upiRef)
          ? (payload.notes ? payload.notes + ' | ' : '') + '[UPI UTR: ' + upiRef + ']'
          : (payload.notes || '');
        const order = {
          orderId: 'OID-' + (1000 + seq), orderNo: 'ORD-2026-' + String(seq).padStart(4, '0'),
          date: new Date().toISOString().slice(0, 10), timestamp: new Date().toISOString(),
          customerId: c.customerId, customerName: c.fullName, phone: payload.address.phone, email: c.email,
          address: payload.address, items, subtotal, couponCode: String(payload.couponCode || '').toUpperCase(),
          discountAmount: disc, shippingFee: ship, taxAmount: tax, grandTotal: afterDisc + ship + tax,
          paymentMode, paymentStatus: paymentMode === 'Cash on Delivery' ? 'PENDING' : (paymentMode === 'UPI / QR' && upiRef ? 'VERIFYING' : 'PENDING'),
          orderStatus: 'PLACED', notes: combinedNotes, updatedBy: 'customer'
        };
        db.orders.unshift(order);
        db.auditLogs.unshift({ Timestamp: new Date().toISOString(), Username: c.email, Role: 'CUSTOMER', Action: 'PLACE_ORDER', Details: `${order.orderNo} ₹${order.grandTotal}` });
        saveDemoDB(db);
        return { success: true, order, latencyMs: 22 };
      }

      case 'cancel_order': {
        const o = db.orders.find(x => x.orderId === payload.orderId || x.orderNo === payload.orderNo);
        if (!o) return { success: false, error: 'Order not found.' };
        if (state.role === 'CUSTOMER' && (o.customerId !== state.user?.customerId || o.orderStatus !== 'PLACED')) return { success: false, error: 'Only your PLACED orders can be cancelled.' };
        o.items.forEach(item => {
          const p = db.products.find(x => x.productId === item.productId);
          const v = p?.variants?.find(x => x.colorName.toLowerCase() === item.colorName.toLowerCase());
          if (v) { v.stock += item.qty; p.stock = p.variants.reduce((s, x) => s + Number(x.stock || 0), 0); }
        });
        o.orderStatus = 'CANCELLED'; o.updatedBy = state.user?.username || state.user?.email || state.role;
        saveDemoDB(db);
        return { success: true, message: `Order ${o.orderNo} cancelled & variant stock restored.`, order: o };
      }

      case 'staff_login': {
        const u = db.users.find(x => x.username.toLowerCase() === String(payload.username).toLowerCase() && x.pin === String(payload.pin) && x.status === 'ACTIVE');
        if (!u) return { success: false, error: 'Invalid username or PIN.' };
        return { success: true, token: 'DEMO_STAFF_' + u.username, role: u.role, user: { userId: u.userId, username: u.username, fullName: u.fullName, role: u.role } };
      }

      case 'logout':
        return { success: true };

      case 'get_admin_bootstrap': {
        const role = state.role;
        if (!['ADMIN', 'MANAGER', 'STAFF'].includes(role)) return { success: false, error: 'Unauthorized' };
        const isStaffOnly = role === 'STAFF';
        const productsOut = db.products.map(p => {
          if (role === 'ADMIN') return { ...p, costPrice: p.costPrice ?? Math.round(p.price * 0.62) };
          if (isStaffOnly) {
            return {
              productId: p.productId, sku: p.sku, name: p.name, category: p.category,
              stock: p.stock, imageURL: p.imageURL, status: p.status,
              variants: (p.variants || []).map(v => ({ colorName: v.colorName, hex: v.hex, imageURL: v.imageURL, stock: v.stock }))
            };
          }
          return { ...p, costPrice: undefined };
        });
        const ordersOut = isStaffOnly
          ? db.orders.map(o => ({
              orderId: o.orderId, orderNo: o.orderNo, date: o.date, timestamp: o.timestamp,
              customerName: o.customerName, phone: o.phone, address: o.address,
              items: (o.items || []).map(it => ({ productId: it.productId, name: it.name, colorName: it.colorName, colorHex: it.colorHex, imageURL: it.imageURL, qty: it.qty })),
              paymentMode: o.paymentMode, paymentStatus: o.paymentStatus, orderStatus: o.orderStatus, notes: o.notes, updatedBy: o.updatedBy
            }))
          : db.orders;
        const resp = { success: true, role, user: state.user, products: productsOut, orders: ordersOut, latencyMs: 14 };
        if (role === 'ADMIN' || role === 'MANAGER') {
          resp.banners = db.banners;
          resp.coupons = db.coupons;
          resp.customers = db.customers.map(c => {
            const cOrders = db.orders.filter(o => o.customerId === c.customerId);
            return { ...c, passwordPlain: undefined, orderCount: cOrders.length, totalSpent: cOrders.filter(o => o.orderStatus !== 'CANCELLED').reduce((s, o) => s + o.grandTotal, 0) };
          });
        }
        if (role === 'ADMIN') {
          resp.settings = db.settings;
          resp.users = db.users.map(u => ({ ...u, pin: '****' }));
          resp.auditLogs = db.auditLogs;
        }
        return resp;
      }

      case 'update_order_status': {
        if (!['ADMIN', 'MANAGER', 'STAFF'].includes(state.role)) return { success: false, error: 'Unauthorized' };
        if (payload.orderStatus === 'CANCELLED') {
          if (state.role === 'STAFF') return { success: false, error: 'STAFF cannot cancel orders.' };
          return demoApiCall('cancel_order', payload);
        }
        const o = db.orders.find(x => x.orderId === payload.orderId);
        if (!o) return { success: false, error: 'Order not found.' };
        if (state.role === 'STAFF') {
          const allowed = ['CONFIRMED', 'PACKED', 'SHIPPED'];
          const rank = { PLACED: 0, CONFIRMED: 1, PACKED: 2, SHIPPED: 3 };
          if (!allowed.includes(payload.orderStatus) || o.orderStatus === 'DELIVERED' || o.orderStatus === 'CANCELLED' || (rank[payload.orderStatus] || 0) <= (rank[o.orderStatus] || 0)) {
            return { success: false, error: 'STAFF can only progress status forward (CONFIRMED → PACKED → SHIPPED).' };
          }
        }
        o.orderStatus = payload.orderStatus; o.updatedBy = state.user?.username || state.role;
        db.auditLogs.unshift({ Timestamp: new Date().toISOString(), Username: o.updatedBy, Role: state.role, Action: 'UPDATE_ORDER_STATUS', Details: `${o.orderNo} → ${o.orderStatus}` });
        saveDemoDB(db);
        return { success: true, order: o };
      }

      case 'save_product': {
        if (!['ADMIN', 'MANAGER'].includes(state.role)) return { success: false, error: 'Unauthorized' };
        const p = payload.product;
        p.variants = (p.variants || []).filter(v => v.colorName).map(v => ({ ...v, stock: Number(v.stock || 0), price: Number(v.price || p.price) }));
        p.stock = p.variants.length ? p.variants.reduce((s, v) => s + v.stock, 0) : Number(p.stock || 0);
        if (!p.imageURL && p.variants[0]) p.imageURL = p.variants[0].imageURL;
        if (state.role !== 'ADMIN') delete p.costPrice;
        const idx = db.products.findIndex(x => x.productId === p.productId);
        if (idx >= 0) db.products[idx] = { ...db.products[idx], ...p };
        else { p.productId = 'PRD-' + (101 + db.products.length + Math.floor(Math.random() * 10)); db.products.push(p); }
        saveDemoDB(db);
        return { success: true, message: 'Product saved.', product: p };
      }

      case 'bulk_import_products': {
        if (!['ADMIN', 'MANAGER'].includes(state.role)) return { success: false, error: 'Unauthorized' };
        let added = 0, updated = 0;
        (payload.products || []).forEach(p => {
          const idx = db.products.findIndex(x => (p.sku && x.sku && x.sku.toLowerCase() === p.sku.toLowerCase()) || x.name.toLowerCase() === String(p.name).toLowerCase());
          const vars = (p.variants || []).map(v => ({ ...v, stock: Number(v.stock || 0), price: Number(v.price || p.price) }));
          const stock = vars.length ? vars.reduce((s, v) => s + v.stock, 0) : Number(p.stock || 0);
          const rec = { ...p, variants: vars, stock, imageURL: p.imageURL || vars[0]?.imageURL || '', status: 'ACTIVE' };
          if (state.role !== 'ADMIN') delete rec.costPrice;
          if (idx >= 0) { db.products[idx] = { ...db.products[idx], ...rec }; updated++; }
          else { rec.productId = 'PRD-' + (101 + db.products.length + added + 1); db.products.push(rec); added++; }
        });
        saveDemoDB(db);
        return { success: true, message: `Imported ${added + updated} product(s) (${added} new, ${updated} updated).` };
      }

      case 'bulk_update_stock': {
        if (!['ADMIN', 'MANAGER'].includes(state.role)) return { success: false, error: 'Unauthorized' };
        let changed = 0;
        (payload.updates || []).forEach(u => {
          const p = db.products.find(x => x.productId === u.productId);
          if (!p) return;
          const v = (p.variants || []).find(x => x.colorName.toLowerCase() === String(u.colorName || '').toLowerCase());
          const newStock = Math.max(0, Math.floor(Number(u.stock) || 0));
          if (v) {
            if (v.stock !== newStock) changed++;
            v.stock = newStock;
            if (u.price && Number(u.price) > 0) v.price = Number(u.price);
            p.stock = p.variants.reduce((s, x) => s + Number(x.stock || 0), 0);
          } else {
            if (p.stock !== newStock) changed++;
            p.stock = newStock;
          }
          if (state.role === 'ADMIN' && u.costPrice !== undefined && u.costPrice !== '') {
            p.costPrice = Math.max(0, Number(u.costPrice) || 0);
          }
        });
        db.auditLogs.unshift({ Timestamp: new Date().toISOString(), Username: state.user?.username || state.role, Role: state.role, Action: 'BULK_UPDATE_STOCK', Details: `Updated ${changed} variant stock rows` });
        saveDemoDB(db);
        return { success: true, message: `Saved ${(payload.updates || []).length} row(s) (${changed} stock changed).`, updatedCount: changed };
      }

      case 'delete_product':
        if (state.role !== 'ADMIN') return { success: false, error: 'Only ADMIN can delete products.' };
        db.products = db.products.filter(x => x.productId !== payload.productId);
        saveDemoDB(db);
        return { success: true, message: 'Product deleted.' };

      case 'save_banner': {
        if (!['ADMIN', 'MANAGER'].includes(state.role)) return { success: false, error: 'Unauthorized' };
        const b = payload.banner;
        const idx = db.banners.findIndex(x => x.bannerId === b.bannerId);
        if (idx >= 0) db.banners[idx] = b;
        else { b.bannerId = 'BNR-' + String(db.banners.length + 1).padStart(2, '0'); db.banners.push(b); }
        saveDemoDB(db);
        return { success: true, message: 'Banner saved.', banner: b };
      }

      case 'delete_banner':
        if (!['ADMIN', 'MANAGER'].includes(state.role)) return { success: false, error: 'Unauthorized' };
        db.banners = db.banners.filter(x => x.bannerId !== payload.bannerId);
        saveDemoDB(db);
        return { success: true, message: 'Banner deleted.' };

      case 'save_coupon': {
        if (state.role !== 'ADMIN') return { success: false, error: 'Only ADMIN can modify coupons.' };
        const c = payload.coupon;
        c.code = String(c.code).toUpperCase();
        const idx = db.coupons.findIndex(x => x.couponId === c.couponId);
        if (idx >= 0) db.coupons[idx] = { ...db.coupons[idx], ...c };
        else { c.couponId = 'CPN-' + String(db.coupons.length + 1).padStart(2, '0'); c.usedCount = 0; db.coupons.push(c); }
        saveDemoDB(db);
        return { success: true, message: 'Coupon saved.', coupon: c };
      }

      case 'save_user': {
        if (state.role !== 'ADMIN') return { success: false, error: 'Only ADMIN can manage users.' };
        const u = payload.user;
        const idx = db.users.findIndex(x => x.userId === u.userId);
        if (idx >= 0) {
          const keepPin = (!u.pin || u.pin === '****') ? db.users[idx].pin : u.pin;
          db.users[idx] = { ...db.users[idx], ...u, pin: keepPin };
        } else {
          u.userId = 'USR-' + String(db.users.length + 1).padStart(2, '0');
          db.users.push(u);
        }
        saveDemoDB(db);
        return { success: true, message: 'User saved.' };
      }

      case 'update_settings':
        if (state.role !== 'ADMIN') return { success: false, error: 'Only ADMIN can update store settings.' };
        db.settings = { ...db.settings, ...payload.settings };
        saveDemoDB(db);
        return { success: true, message: 'Settings saved.', settings: db.settings };

      default:
        return { success: false, error: 'Unsupported action: ' + action };
    }
  }

  /* ==========================================================================
     4. UNIFIED API CLIENT (Strict CORS: Content-Type: text/plain;charset=utf-8)
     ========================================================================== */

  async function apiCall(action, payload = {}) {
    const start = performance.now();
    if (!state.apiUrl) {
      const res = demoApiCall(action, payload);
      const ms = Math.round(performance.now() - start);
      updateLatencyBadge(ms, true);
      return res;
    }

    try {
      const body = JSON.stringify({ action, token: state.token, ...payload });
      const response = await fetch(state.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body
      });
      const data = await response.json();
      const ms = data.latencyMs || Math.round(performance.now() - start);
      updateLatencyBadge(ms, false);

      if (data.code === 'SESSION_EXPIRED') {
        handleSessionExpiry();
      }
      return data;
    } catch (err) {
      showToast('Network error reaching Google Apps Script API. Check URL.', 'error');
      return { success: false, error: err.message };
    }
  }

  function updateLatencyBadge(ms, isDemo) {
    const pill = document.getElementById('api-status-pill');
    const erpBadge = document.getElementById('erp-latency-badge');
    if (pill) {
      pill.innerHTML = `<span class="w-1.5 h-1.5 rounded-full ${isDemo ? 'bg-haldi' : 'bg-darjeeling'}"></span> ${isDemo ? 'Demo Mode' : 'Live • ' + ms + 'ms'}`;
      pill.classList.remove('hidden');
    }
    if (erpBadge) erpBadge.textContent = isDemo ? 'Demo • ' + ms + 'ms' : ms + ' ms';
  }

  function persistAuth(token, role, user) {
    state.token = token; state.role = role; state.user = user;
    localStorage.setItem(STORAGE.TOKEN, token);
    localStorage.setItem(STORAGE.ROLE, role);
    localStorage.setItem(STORAGE.USER, JSON.stringify(user));
    syncAuthUI();
  }

  function clearAuth() {
    state.token = ''; state.role = 'GUEST'; state.user = null;
    localStorage.removeItem(STORAGE.TOKEN);
    localStorage.removeItem(STORAGE.ROLE);
    localStorage.removeItem(STORAGE.USER);
    syncAuthUI();
  }

  function handleSessionExpiry() {
    clearAuth();
    showToast('Your session expired. Please sign in again.', 'error');
    switchTopView('storefront');
  }

  function syncAuthUI() {
    const label = document.getElementById('customer-auth-label');
    const sub = document.getElementById('customer-role-sub');
    const initials = document.getElementById('user-avatar-initials');
    const walletHolder = document.getElementById('wallet-holder-name');

    if (state.role === 'CUSTOMER' && state.user) {
      if (label) label.textContent = state.user.fullName?.split(' ')[0] || 'Account';
      if (sub) sub.textContent = 'Member';
      if (initials) initials.textContent = (state.user.fullName || 'C').slice(0, 2).toUpperCase();
      if (walletHolder) walletHolder.textContent = state.user.fullName;
    } else if (['ADMIN', 'MANAGER', 'STAFF'].includes(state.role) && state.user) {
      if (label) label.textContent = state.user.username;
      if (sub) sub.textContent = state.role + ' ERP';
      if (initials) initials.textContent = state.role.slice(0, 2);
      if (walletHolder) walletHolder.textContent = `${state.user.fullName} (${state.role})`;
    } else {
      if (label) label.textContent = 'Sign In';
      if (sub) sub.textContent = 'Guest Shopper';
      if (initials) initials.textContent = 'UB';
      if (walletHolder) walletHolder.textContent = 'Umakant Member';
    }
    updateWishlistBadge();
  }

  /* ==========================================================================
     5. STOREFRONT LOADING & HERO SLIDER ENGINE
     ========================================================================== */

  function applyDynamicLogo(logoUrl, storeName) {
    const cleanUrl = safeUrl(logoUrl, '');
    const initial = (storeName || 'U').trim().slice(0, 1).toUpperCase();

    // 1. Browser tab favicon & iOS apple-touch-icon
    const fav = document.querySelector('link[rel="icon"]');
    const apple = document.querySelector('link[rel="apple-touch-icon"]');
    if (cleanUrl) {
      if (fav) fav.href = cleanUrl;
      if (apple) apple.href = cleanUrl;
    }

    // 2. PWA install prompt card icon
    const installImg = document.querySelector('#pwa-install-banner img');
    if (installImg) {
      installImg.src = cleanUrl || './icon-192.png';
      installImg.onerror = () => { installImg.onerror = null; installImg.src = './icon-192.png'; };
    }

    // 3. Splash screen icon
    const splashIcon = document.querySelector('.pwa-splash-icon');
    if (splashIcon) {
      if (cleanUrl) {
        splashIcon.innerHTML = `<img src="${escapeHtml(cleanUrl)}" alt="${escapeHtml(storeName)}" style="width:100%;height:100%;object-fit:cover;border-radius:22px" onerror="this.parentElement.textContent='${escapeHtml(initial)}'" />`;
      } else {
        splashIcon.textContent = initial;
      }
    }

    // 4. Mobile header logo badge
    const mobileBrandBadge = document.querySelector('#mobile-store-name')?.previousElementSibling;
    if (mobileBrandBadge) {
      if (cleanUrl) {
        mobileBrandBadge.innerHTML = `<img src="${escapeHtml(cleanUrl)}" alt="${escapeHtml(storeName)}" class="w-full h-full object-cover rounded-full" onerror="this.parentElement.textContent='${escapeHtml(initial)}'" />`;
      } else {
        mobileBrandBadge.textContent = initial;
      }
    }
  }

  function applyStorefrontData(res) {
    state.settings = res.settings || {};
    state.banners = Array.isArray(res.banners) ? res.banners : [];
    state.products = Array.isArray(res.products) ? res.products : [];

    const storeFull = state.settings.store_name || 'Umakant Bangle Store';
    const storeShort = storeFull.split(' ')[0];
    if (document.getElementById('header-store-name')) document.getElementById('header-store-name').innerHTML = `${escapeHtml(storeShort)} <span class="text-[22px] align-middle">🪔</span>`;
    if (document.getElementById('mobile-store-name')) document.getElementById('mobile-store-name').textContent = storeShort;
    if (document.getElementById('footer-store-name')) document.getElementById('footer-store-name').textContent = storeFull;
    if (document.getElementById('footer-address')) document.getElementById('footer-address').textContent = state.settings.address || 'Park Street, Kolkata';
    const wa = document.getElementById('footer-whatsapp');
    if (wa) wa.href = `https://wa.me/${state.settings.whatsapp_number || '919876543210'}`;

    applyDynamicLogo(state.settings.logo_url, storeFull);

    renderHeroSlider();
    renderCategoryTiles();
    renderColorFilterChips();
    renderProductsGrid();
    renderAllCarts();
  }

  async function loadStorefront(options = {}) {
    // 1. INSTANT LOAD (<5ms): Render cached storefront immediately (Stale-While-Revalidate)
    if (!options.skipCache) {
      const cached = safeParse(localStorage.getItem(STORAGE.STORE_CACHE), null);
      if (cached && Array.isArray(cached.products) && cached.products.length) {
        applyStorefrontData(cached);
        updateLatencyBadge(2, !state.apiUrl);
      } else {
        renderProductsSkeleton();
      }
    } else {
      renderProductsSkeleton();
    }

    // 2. Background refresh from Google Apps Script (fast cached endpoint)
    let res;
    if (state.apiUrl) {
      const t0 = performance.now();
      try {
        const r = await fetch(`${state.apiUrl}?action=get_storefront`);
        res = await r.json();
        updateLatencyBadge(res.latencyMs || Math.round(performance.now() - t0), false);
      } catch (err) {
        return; // Keep cached UI alive smoothly if offline/slow
      }
    } else {
      res = await apiCall('get_storefront');
    }

    if (!res || !res.success) return;

    const freshSnapshot = { settings: res.settings, banners: res.banners, products: res.products };
    const prevRaw = localStorage.getItem(STORAGE.STORE_CACHE);
    const nextRaw = JSON.stringify(freshSnapshot);
    if (prevRaw !== nextRaw || options.skipCache) {
      localStorage.setItem(STORAGE.STORE_CACHE, nextRaw);
      applyStorefrontData(freshSnapshot);
    }
  }

  function renderHeroSlider() {
    const track = document.getElementById('hero-slides-track');
    const dots = document.getElementById('hero-dots');
    if (!track || !dots || !state.banners.length) return;

    track.innerHTML = state.banners.map((b, i) => {
      const fallback = getBengalFallbackSVG(b.title, b.targetCategory, b.accentColor || '#B4232C', b.badgeText);
      const slideNum = `${String(i + 1).padStart(2, '0')} / ${String(state.banners.length).padStart(2, '0')}`;
      return `
        <div class="hero-slide" style="--slide-accent:${escapeHtml(b.accentColor || '#B4232C')}">
          <div class="hero-slide-content">
            <div class="flex items-center gap-2.5 flex-wrap">
              ${b.badgeText ? `<span class="hero-slide-badge"><span class="w-1.5 h-1.5 rounded-full" style="background:${escapeHtml(b.accentColor || '#B4232C')}"></span>${escapeHtml(b.badgeText)}</span>` : ''}
              <span class="text-[10px] font-bold tracking-widest text-[#9CA3AF]">${slideNum}</span>
            </div>
            <h2 class="text-xl sm:text-[26px] font-extrabold text-[#1F242D] tracking-tight leading-tight">${escapeHtml(b.title)}</h2>
            <p class="text-xs sm:text-[13px] text-[#5B6472] max-w-md leading-relaxed">${escapeHtml(b.subtitle)}</p>
            <div class="pt-1.5">
              <button type="button" data-hero-cat="${escapeHtml(b.targetCategory || 'All')}" class="hero-cta-luxury">
                <span>${escapeHtml(b.ctaText || 'Shop Collection')}</span>
                <span>→</span>
              </button>
            </div>
          </div>

          <div class="hero-slide-media">
            <img src="${escapeHtml(b.imageURL || fallback)}" alt="${escapeHtml(b.title)}"
              loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async"
              onerror="window.__bbFallback(this, '${escapeHtml(b.title)}', '${escapeHtml(b.targetCategory)}', '${escapeHtml(b.accentColor || '#B4232C')}', '${escapeHtml(b.badgeText)}')" />
          </div>
        </div>`;
    }).join('');

    dots.innerHTML = state.banners.map((_, i) => `<button type="button" class="hero-dot ${i === state.heroIndex ? 'active' : ''}" data-hero-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('');

    track.querySelectorAll('[data-hero-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        setCategoryFilter(btn.dataset.heroCat);
        document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
    dots.querySelectorAll('[data-hero-dot]').forEach(dot => {
      dot.addEventListener('click', () => goToHeroSlide(Number(dot.dataset.heroDot)));
    });

    goToHeroSlide(state.heroIndex % state.banners.length);
    startHeroAutoplay();
  }

  function goToHeroSlide(idx) {
    if (!state.banners.length) return;
    state.heroIndex = (idx + state.banners.length) % state.banners.length;
    const track = document.getElementById('hero-slides-track');
    if (track) track.style.transform = `translateX(-${state.heroIndex * 100}%)`;
    document.querySelectorAll('.hero-dot').forEach((d, i) => d.classList.toggle('active', i === state.heroIndex));
    const bar = document.getElementById('hero-progress-bar');
    if (bar) { bar.style.width = '0%'; }
  }

  function startHeroAutoplay() {
    clearInterval(state.heroTimer);
    let elapsed = 0;
    const interval = 100;
    const duration = 5000;
    state.heroTimer = setInterval(() => {
      if (state.heroPaused || state.banners.length <= 1) return;
      elapsed += interval;
      const bar = document.getElementById('hero-progress-bar');
      if (bar) bar.style.width = `${Math.min(100, (elapsed / duration) * 100)}%`;
      if (elapsed >= duration) {
        elapsed = 0;
        goToHeroSlide(state.heroIndex + 1);
      }
    }, interval);
  }

  /* ==========================================================================
     6. COLOR VARIANT HELPERS, FILTERS & PRODUCT GRID
     ========================================================================== */

  function getActiveVariant(product) {
    const variants = Array.isArray(product.variants) ? product.variants : [];
    if (!variants.length) {
      return { colorName: 'Standard', hex: '#B84A39', imageURL: product.imageURL, stock: product.stock, price: product.price };
    }
    const savedColor = state.selectedVariantByProduct[product.productId];
    return variants.find(v => v.colorName === savedColor) || variants[0];
  }

  function getWishlistIds() {
    if (state.role === 'CUSTOMER' && Array.isArray(state.customerAccount.customer?.wishlist)) {
      return state.customerAccount.customer.wishlist;
    }
    return state.guestWishlist;
  }

  function updateWishlistBadge() {
    const count = getWishlistIds().length;
    const badge = document.getElementById('wishlist-count');
    const dot = document.getElementById('rail-wishlist-dot');
    if (badge) { badge.textContent = count; badge.classList.toggle('hidden', count === 0); }
    if (dot) dot.classList.toggle('hidden', count === 0);
  }

  const CATEGORY_THEMES = ['handloom', 'tea', 'pantry', 'spices', 'crafts'];

  function getCategoryMeta(catName, indexHint, count) {
    const raw = String(catName || '').trim();
    const lc = raw.toLowerCase();
    const plural = `${count} item${count === 1 ? '' : 's'}`;

    if (raw === 'All') {
      return {
        label: 'All',
        sub: plural,
        theme: 'all',
        icon: '<path d="M12 2l2.6 5.3L20 8.2l-4 3.9.9 5.5L12 15l-4.9 2.6.9-5.5-4-3.9 5.4-.9L12 2z"/>'
      };
    }
    // Bangles / Chudi / Chuda
    if (lc.includes('bangle') || lc.includes('chudi') || lc.includes('chuda')) {
      return {
        label: raw,
        sub: plural,
        theme: 'handloom',
        icon: '<circle cx="10" cy="12" r="6"/><circle cx="14" cy="12" r="6"/>'
      };
    }
    // Kangan / Kada
    if (lc.includes('kangan') || lc.includes('kada') || lc.includes('kankan')) {
      return {
        label: raw,
        sub: plural,
        theme: 'pantry',
        icon: '<circle cx="12" cy="13" r="7"/><path d="M12 3l1.6 3h-3.2L12 3z"/><circle cx="12" cy="6" r="1"/>'
      };
    }
    // Shakha & Pola
    if (lc.includes('shakha') || lc.includes('pola') || lc.includes('shankha')) {
      return {
        label: raw,
        sub: plural,
        theme: 'spices',
        icon: '<circle cx="9.5" cy="12" r="5.5" stroke-width="2.5"/><circle cx="14.5" cy="12" r="5.5" stroke-width="2.5"/>'
      };
    }
    // Bridal Sets / Wedding / Combo
    if (lc.includes('bridal') || lc.includes('wedding') || lc.includes('set') || lc.includes('combo') || lc.includes('gift')) {
      return {
        label: raw,
        sub: plural,
        theme: 'handloom',
        icon: '<path d="M6 3h12l4 6-10 12L2 9l4-6zM2 9h20M12 21L8 9l4-6 4 6-4 12z"/>'
      };
    }
    // Lipstick / Lip Care
    if (lc.includes('lip')) {
      return {
        label: raw,
        sub: plural,
        theme: 'handloom',
        icon: '<path d="M9 13h6v8H9zM10 13V6l4-3v10M7 21h10"/>'
      };
    }
    // Eye Makeup / Kajal / Eyeliner / Mascara
    if (lc.includes('eye') || lc.includes('kajal') || lc.includes('liner') || lc.includes('mascara') || lc.includes('brow')) {
      return {
        label: raw,
        sub: plural,
        theme: 'crafts',
        icon: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/><path d="M12 4v2M7 5.5l1 1.7M17 5.5l-1 1.7"/>'
      };
    }
    // Face Makeup / Foundation / Compact / Sindoor / Blush
    if (lc.includes('face') || lc.includes('makeup') || lc.includes('foundation') || lc.includes('compact') || lc.includes('blush') || lc.includes('sindoor') || lc.includes('cream')) {
      return {
        label: raw,
        sub: plural,
        theme: 'pantry',
        icon: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/><path d="M19 4v3M17.5 5.5h3"/>'
      };
    }
    // Nail & Bindi
    if (lc.includes('nail') || lc.includes('bindi') || lc.includes('polish') || lc.includes('mehndi') || lc.includes('alta')) {
      return {
        label: raw,
        sub: plural,
        theme: 'spices',
        icon: '<path d="M9 10h6l1 10H8l1-10zM10.5 3h3v7h-3z"/><circle cx="12" cy="15" r="1.5"/>'
      };
    }
    // Skincare / Toner / Serum / Sunscreen
    if (lc.includes('skin') || lc.includes('care') || lc.includes('glow') || lc.includes('serum') || lc.includes('aloe') || lc.includes('sunscreen') || lc.includes('mask')) {
      return {
        label: raw,
        sub: plural,
        theme: 'tea',
        icon: '<path d="M12 2.5C12 2.5 6 9.2 6 14a6 6 0 0012 0c0-4.8-6-11.5-6-11.5z"/><path d="M9.5 14.5a2.5 2.5 0 002.5 2.5"/>'
      };
    }
    // Perfume / Fragrance / Mist
    if (lc.includes('perfume') || lc.includes('mist') || lc.includes('fragrance') || lc.includes('attar') || lc.includes('deo')) {
      return {
        label: raw,
        sub: plural,
        theme: 'crafts',
        icon: '<rect x="7" y="9" width="10" height="12" rx="3"/><path d="M10 9V5h4v4M9 5h6M16 3l2-1"/>'
      };
    }
    // Haircare
    if (lc.includes('hair') || lc.includes('shampoo') || lc.includes('comb') || lc.includes('clip')) {
      return {
        label: raw,
        sub: plural,
        theme: 'tea',
        icon: '<path d="M12 3c4 2 6 6 6 10a6 6 0 01-12 0c0-4 2-8 6-10zM9 11c1.5 1.5 4.5 1.5 6 0"/>'
      };
    }
    // Earrings / Necklace / Jewellery / Payal / Ring
    if (lc.includes('jewel') || lc.includes('earring') || lc.includes('necklace') || lc.includes('ring') || lc.includes('payal') || lc.includes('anklet') || lc.includes('ornament')) {
      return {
        label: raw,
        sub: plural,
        theme: CATEGORY_THEMES[indexHint % CATEGORY_THEMES.length],
        icon: '<path d="M6 3h12l4 6-10 12L2 9l4-6zM2 9h20M12 21L8 9l4-6 4 6-4 12z"/>'
      };
    }
    if (lc.includes('handloom') || lc.includes('saree') || lc.includes('apparel') || lc.includes('textile') || lc.includes('cloth')) {
      return {
        label: raw,
        sub: raw === 'Handloom' ? `Tant & Jamdani` : plural,
        theme: 'handloom',
        icon: '<path d="M4 4h16v4H4zM4 16h16v4H4zM7 8v8M12 8v8M17 8v8M4 12h16"/>'
      };
    }
    if (lc.includes('tea') || lc.includes('cha') || lc.includes('chai') || lc.includes('drink') || lc.includes('beverage')) {
      return {
        label: raw,
        sub: raw === 'Tea' ? 'Darjeeling' : plural,
        theme: 'tea',
        icon: '<path d="M18 8h1a3 3 0 010 6h-1M3 8h15v6a6 6 0 01-6 6H9a6 6 0 01-6-6V8zM7 2v3M11 2v3M15 2v3"/>'
      };
    }
    if (lc.includes('pantry') || lc.includes('sweet') || lc.includes('mishti') || lc.includes('food') || lc.includes('grocery') || lc.includes('oil') || lc.includes('rice')) {
      return {
        label: raw === 'Pantry & Sweets' ? 'Pantry' : raw,
        sub: raw === 'Pantry & Sweets' ? 'Gur & Mishti' : plural,
        theme: 'pantry',
        icon: '<path d="M7 4h10M8 4v3l-3 5a5 5 0 005 7h4a5 5 0 005-7l-3-5V4M6 12h12"/>'
      };
    }
    if (lc.includes('spice') || lc.includes('masala') || lc.includes('mosla')) {
      return {
        label: raw,
        sub: raw === 'Spices' ? 'Panch Phoron' : plural,
        theme: 'spices',
        icon: '<path d="M4 12h16a7 7 0 01-7 7h-2a7 7 0 01-7-7zM14 5l4 7M8 19l-1 2M16 19l1 2"/>'
      };
    }
    if (lc.includes('craft') || lc.includes('dokra') || lc.includes('terracotta') || lc.includes('clay') || lc.includes('decor') || lc.includes('home')) {
      return {
        label: raw === 'Handicrafts' ? 'Crafts' : raw,
        sub: raw === 'Handicrafts' ? 'Dokra & Clay' : plural,
        theme: 'crafts',
        icon: '<path d="M9 3h6M10 3v3L6 13a6 6 0 006 8 6 6 0 006-8l-4-7V3M8 14h8"/>'
      };
    }
    if (lc.includes('book') || lc.includes('art') || lc.includes('paint') || lc.includes('print')) {
      return {
        label: raw,
        sub: plural,
        theme: CATEGORY_THEMES[indexHint % CATEGORY_THEMES.length],
        icon: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z"/>'
      };
    }
    // Generic smart fallback for any future custom category (returns null icon to trigger auto product photo thumbnail!)
    return {
      label: raw,
      sub: plural,
      theme: CATEGORY_THEMES[indexHint % CATEGORY_THEMES.length],
      icon: null,
      fallbackIcon: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01"/>'
    };
  }

  function renderCategoryTiles() {
    const wrap = document.getElementById('category-pills');
    if (!wrap) return;

    const preferredOrder = ['Handloom', 'Tea', 'Pantry & Sweets', 'Spices', 'Handicrafts'];
    const counts = {};
    state.products.forEach(p => {
      const c = String(p.category || '').trim();
      if (!c) return;
      counts[c] = (counts[c] || 0) + 1;
    });

    const uniqueCats = Object.keys(counts).sort((a, b) => {
      const ia = preferredOrder.indexOf(a);
      const ib = preferredOrder.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });

    const allCats = ['All', ...uniqueCats];
    if (state.filters.category !== 'All' && !uniqueCats.includes(state.filters.category)) {
      state.filters.category = 'All';
    }

    // Update "All" category label cleanly to "Featured" on default 6-item cap
    wrap.innerHTML = allCats.map((cat, idx) => {
      const count = cat === 'All' ? state.products.length : (counts[cat] || 0);
      const meta = getCategoryMeta(cat, idx, count);
      if (cat === 'All') {
        meta.label = 'Featured';
        meta.sub = `Top 6 of ${count}`;
      }
      let iconHtml = '';
      if (meta.icon) {
        iconHtml = `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${meta.icon}</svg>`;
      } else {
        // 100% Future-proof dynamic fallback: auto-use first product's photo from this new category!
        const sampleProd = state.products.find(p => String(p.category || '').trim() === cat);
        const sampleImg = sampleProd ? (sampleProd.variants?.[0]?.imageURL || sampleProd.imageURL) : '';
        if (sampleImg) {
          iconHtml = `<img src="${escapeHtml(safeUrl(sampleImg))}" alt="${escapeHtml(meta.label)}" loading="lazy" decoding="async" class="w-full h-full object-cover rounded-[10px]" onerror="this.outerHTML='<svg class=&quot;w-5 h-5&quot; viewBox=&quot;0 0 24 24&quot; fill=&quot;none&quot; stroke=&quot;currentColor&quot; stroke-width=&quot;2&quot;>${meta.fallbackIcon}</svg>'" />`;
        } else {
          iconHtml = `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${meta.fallbackIcon}</svg>`;
        }
      }
      return `
        <button type="button" data-cat="${escapeHtml(cat)}" class="cat-tile ${state.filters.category === cat ? 'active' : ''}" data-theme="${meta.theme}">
          <span class="cat-tile-icon overflow-hidden">
            ${iconHtml}
          </span>
          <span class="cat-tile-text">
            <span class="cat-tile-label">${escapeHtml(meta.label)}</span>
            <span class="cat-tile-sub">${escapeHtml(meta.sub)}</span>
          </span>
        </button>`;
    }).join('');

    wrap.querySelectorAll('.cat-tile').forEach(btn => {
      btn.addEventListener('click', () => setCategoryFilter(btn.dataset.cat));
    });
  }

  function renderColorFilterChips() {
    const container = document.getElementById('color-filter-chips');
    if (!container) return;
    const chips = [
      { key: 'All', label: 'All', hex: null },
      { key: 'Red', label: 'Red', hex: '#B4232C' },
      { key: 'Ivory', label: 'Ivory', hex: '#F5F1E6' },
      { key: 'Indigo', label: 'Indigo', hex: '#1E3A5F' },
      { key: 'Terracotta', label: 'Clay', hex: '#B84A39' },
      { key: 'Brass', label: 'Gold', hex: '#D4A017' },
      { key: 'Green', label: 'Green', hex: '#2E5A44' }
    ];
    container.innerHTML = chips.map(c => `
      <button type="button" data-color-filter="${c.key}" class="color-chip ${state.filters.color === c.key ? 'active' : ''}">
        ${c.hex ? `<span class="w-2.5 h-2.5 rounded-full border border-black/15" style="background:${c.hex}"></span>` : ''}
        <span>${c.label}</span>
      </button>`).join('');

    container.querySelectorAll('[data-color-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filters.color = btn.dataset.colorFilter;
        renderColorFilterChips();
        renderProductsGrid();
      });
    });
  }

  function matchesColorFamily(variantName, filterKey) {
    if (filterKey === 'All') return true;
    const n = String(variantName || '').toLowerCase();
    const map = {
      Red: ['red', 'alta', 'kumkum', 'brick'],
      Ivory: ['ivory', 'white', 'cream', 'pearl', 'cloth'],
      Indigo: ['indigo', 'blue', 'midnight', 'teal'],
      Terracotta: ['terracotta', 'clay', 'gur', 'bronze', 'ochre', 'pouch'],
      Brass: ['brass', 'gold', 'haldi', 'mustard', 'caddy', 'tin'],
      Green: ['green', 'estate', 'forest']
    };
    return (map[filterKey] || []).some(tok => n.includes(tok));
  }

  const BENGAL_SEARCH_ALIASES = {
    'gur': ['nolen gur', 'jaggery', 'khejur'],
    'khejur': ['nolen gur', 'jaggery'],
    'patali': ['nolen gur', 'jaggery'],
    'rosogolla': ['rosogolla', 'mishti', 'chhena'],
    'roshogolla': ['rosogolla', 'mishti'],
    'rasgulla': ['rosogolla', 'mishti'],
    'rasgula': ['rosogolla', 'mishti'],
    'mishti': ['rosogolla', 'nolen gur', 'pantry & sweets'],
    'pujo saree': ['tant saree', 'jamdani saree', 'handloom'],
    'puja saree': ['tant saree', 'jamdani saree', 'handloom'],
    'pujo': ['tant saree', 'jamdani saree', 'kantha', 'kurta', 'handloom'],
    'tant': ['tant saree', 'shantipur'],
    'taant': ['tant saree', 'shantipur'],
    'shari': ['saree', 'handloom'],
    'sari': ['saree', 'handloom'],
    'saree': ['saree', 'handloom'],
    'jamdani': ['jamdani', 'dhakai'],
    'shorshe tel': ['mustard oil', 'kachi ghani'],
    'sorshe tel': ['mustard oil', 'kachi ghani'],
    'shorshe': ['mustard oil', 'kachi ghani'],
    'sorshe': ['mustard oil', 'kachi ghani'],
    'tel': ['mustard oil', 'oil'],
    'cha': ['darjeeling', 'tea'],
    'chai': ['darjeeling', 'tea'],
    'pata': ['darjeeling', 'tea'],
    'chal': ['gobindobhog', 'rice'],
    'bhat': ['gobindobhog', 'rice'],
    'payesh': ['gobindobhog', 'nolen gur'],
    'bhog': ['gobindobhog', 'rice'],
    'khichuri': ['gobindobhog', 'rice'],
    'mosla': ['panch phoron', 'spices'],
    'masala': ['panch phoron', 'spices'],
    'phoron': ['panch phoron', 'spices'],
    'ghora': ['bankura terracotta', 'horse'],
    'mati': ['terracotta', 'clay'],
    'dhokra': ['dokra', 'brass'],
    'prodip': ['lamp', 'diya', 'dokra'],
    'diya': ['lamp', 'dokra'],
    'katha': ['kantha', 'dupatta'],
    'orna': ['dupatta', 'kantha'],
    'panjabi': ['kurta', 'handloom'],
    'punjabi': ['kurta', 'handloom']
  };

  function editDistance(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[a.length][b.length];
  }

  function matchesSmartSearch(product, rawQuery) {
    const q = String(rawQuery || '').trim().toLowerCase();
    if (!q) return true;
    const haystack = `${product.name} ${product.category} ${product.shortDesc} ${product.description || ''} ${(product.variants || []).map(v => v.colorName).join(' ')}`.toLowerCase();

    // Direct substring match
    if (haystack.includes(q)) return true;

    // Exact phrase alias match (e.g. "pujo saree", "shorshe tel")
    if (BENGAL_SEARCH_ALIASES[q] && BENGAL_SEARCH_ALIASES[q].some(term => haystack.includes(term))) {
      return true;
    }

    // Token-level alias + fuzzy typo match
    const queryTokens = q.split(/\s+/).filter(Boolean);
    const hayTokens = haystack.split(/[^a-z0-9]+/).filter(Boolean);

    return queryTokens.every(qt => {
      if (haystack.includes(qt)) return true;
      const aliasTerms = BENGAL_SEARCH_ALIASES[qt];
      if (aliasTerms && aliasTerms.some(term => haystack.includes(term))) return true;
      if (qt.length >= 4) {
        const maxDist = qt.length >= 7 ? 2 : 1;
        return hayTokens.some(ht => Math.abs(ht.length - qt.length) <= maxDist && editDistance(qt, ht) <= maxDist);
      }
      return false;
    });
  }

  function getFilteredProducts() {
    let list = [...state.products];
    const q = state.filters.search.trim();
    if (q) list = list.filter(p => matchesSmartSearch(p, q));
    if (state.filters.category !== 'All') list = list.filter(p => p.category === state.filters.category);
    if (state.filters.color !== 'All') list = list.filter(p => (p.variants || []).some(v => matchesColorFamily(v.colorName, state.filters.color)));

    switch (state.filters.sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'discount': list.sort((a, b) => ((b.comparePrice - b.price) / (b.comparePrice || 1)) - ((a.comparePrice - a.price) / (a.comparePrice || 1))); break;
      default: list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  }

  function renderProductsSkeleton() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = Array.from({ length: 8 }).map(() => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-shimmer" style="aspect-ratio:4/3"></div>
        <div class="skeleton-shimmer" style="height:22px;width:100%"></div>
        <div class="skeleton-shimmer" style="height:12px;width:72%"></div>
        <div class="skeleton-shimmer" style="height:28px;width:100%;margin-top:4px"></div>
      </div>`).join('');
  }

  function renderProductsGrid() {
    const grid = document.getElementById('products-grid');
    const empty = document.getElementById('products-empty');
    const countEl = document.getElementById('catalog-count');
    if (!grid) return;

    const fullList = getFilteredProducts();
    const isDefaultFeaturedView = state.filters.category === 'All' && !state.filters.search.trim() && state.filters.color === 'All' && !state.showAllProducts;
    const cap = isDefaultFeaturedView ? 6 : state.visibleLimit;
    const list = fullList.slice(0, cap);
    const hasMore = fullList.length > list.length;

    if (countEl) {
      countEl.textContent = isDefaultFeaturedView
        ? `${list.length} Featured (of ${fullList.length})`
        : `${list.length} of ${fullList.length} item${fullList.length === 1 ? '' : 's'}`;
    }
    if (!fullList.length) {
      grid.innerHTML = '';
      document.getElementById('load-more-wrap')?.remove();
      empty?.classList.remove('hidden');
      return;
    }
    empty?.classList.add('hidden');

    const wishlistIds = getWishlistIds();

    grid.innerHTML = list.map(p => {
      const v = getActiveVariant(p);
      const fallback = getBengalFallbackSVG(p.name, p.category, v.hex, v.colorName);
      const isFav = wishlistIds.includes(p.productId);
      const price = Number(v.price || p.price);
      const compare = Number(p.comparePrice || 0);
      const discPct = compare > price ? Math.round(((compare - price) / compare) * 100) : 0;
      const inStock = Number(v.stock) > 0;
      const isLow = inStock && Number(v.stock) <= 3;

      const swatchesHtml = (p.variants || []).length > 1
        ? `<div class="flex items-center gap-1.5 flex-wrap" data-swatch-group="${p.productId}">
             ${p.variants.map(sw => `
               <button type="button"
                 class="swatch-dot ${sw.colorName === v.colorName ? 'active' : ''} ${sw.stock <= 0 ? 'out-of-stock' : ''}"
                 style="background:${escapeHtml(sw.hex)}"
                 title="${escapeHtml(sw.colorName)}${sw.stock <= 0 ? ' (Out of Stock)' : ' (' + sw.stock + ' left)'}"
                 data-select-swatch="${p.productId}"
                 data-color-name="${escapeHtml(sw.colorName)}"
                 aria-label="Select color ${escapeHtml(sw.colorName)}"></button>`).join('')}
           </div>`
        : `<span class="text-[10px] font-semibold text-[#6B7280]">${escapeHtml(v.colorName)}</span>`;

      return `
        <article class="product-card" data-product-card="${p.productId}" style="--card-accent:${escapeHtml(v.hex || '#B4232C')}">
          <div class="product-media-wrap" data-open-qv="${p.productId}">
            <img src="${escapeHtml(v.imageURL || fallback)}" alt="${escapeHtml(p.name)} - ${escapeHtml(v.colorName)}"
              loading="lazy" decoding="async"
              class="swatch-photo"
              data-card-img="${p.productId}"
              onerror="window.__bbFallback(this, '${escapeHtml(p.name)}', '${escapeHtml(p.category)}', '${escapeHtml(v.hex)}', '${escapeHtml(v.colorName)}')" />
            ${p.badge ? `<span class="product-glass-badge">${escapeHtml(p.badge)}</span>` : ''}
            ${discPct > 0 ? `<span class="product-discount-float">-${discPct}%</span>` : ''}
            <button type="button" class="wishlist-btn ${isFav ? 'active' : ''}" data-toggle-wish="${p.productId}" aria-label="Wishlist">${isFav ? '♥' : '♡'}</button>
            <span class="product-qv-pill">Quick View</span>
          </div>

          <div class="product-body">
            <div class="product-swatch-bar">
              ${swatchesHtml}
            </div>

            <div class="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF] mb-0.5">${escapeHtml(p.category)}</div>
            <h3 class="font-extrabold text-[13.5px] text-[#1F242D] leading-snug line-clamp-1 cursor-pointer hover:text-accent transition" data-open-qv="${p.productId}">${escapeHtml(p.name)}</h3>
            <div class="text-[10px] text-[#6B7280] mt-0.5 flex items-center justify-start gap-1.5 truncate">
              <span data-card-color-label="${p.productId}">${escapeHtml(v.colorName)}</span>
              <span>•</span>
              <span class="font-bold ${!inStock ? 'text-alta' : isLow ? 'text-[#B4690E]' : 'text-darjeeling'}" data-card-stock="${p.productId}">
                ${!inStock ? 'Sold Out' : isLow ? `Only ${v.stock}` : 'In Stock'}
              </span>
            </div>

            <div class="product-price-footer">
              <div class="leading-tight">
                <div class="flex items-baseline gap-0.5 tabular-nums">
                  <span class="text-[11px] font-extrabold text-accent">₹</span>
                  <span class="text-[16px] font-extrabold text-[#1F242D] tracking-tight" data-card-price="${p.productId}">${Number(price).toLocaleString('en-IN')}</span>
                </div>
                ${compare > price ? `<div class="text-[9.5px] text-[#9CA3AF] line-through tabular-nums">${formatINR(compare)}</div>` : ''}
              </div>

              <button type="button" class="btn-add-modern" data-quick-add="${p.productId}" ${!inStock ? 'disabled' : ''} title="${inStock ? 'Add to Cart' : 'Out of Stock'}">
                ${inStock ? '<span>+</span><span>Add</span>' : 'Sold Out'}
              </button>
            </div>
          </div>
        </article>`;
    }).join('');

    // Wire events
    grid.querySelectorAll('[data-select-swatch]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        switchCardSwatch(btn.dataset.selectSwatch, btn.dataset.colorName);
      });
    });
    grid.querySelectorAll('[data-quick-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = state.products.find(x => x.productId === btn.dataset.quickAdd);
        if (!p) return;
        addToCart(p, getActiveVariant(p), 1);
      });
    });
    grid.querySelectorAll('[data-open-qv]').forEach(el => {
      el.addEventListener('click', () => openQuickView(el.dataset.openQv));
    });
    grid.querySelectorAll('[data-toggle-wish]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.toggleWish);
      });
    });

    // Clean "View All / Load More" button below grid for blazing-fast initial render
    document.getElementById('load-more-wrap')?.remove();
    if (hasMore || (state.showAllProducts && fullList.length > 6 && state.filters.category === 'All' && !state.filters.search.trim() && state.filters.color === 'All')) {
      const wrap = document.createElement('div');
      wrap.id = 'load-more-wrap';
      wrap.style.cssText = 'text-align:center;margin:26px 0 8px;';
      if (hasMore) {
        const nextLabel = isDefaultFeaturedView
          ? `View All ${fullList.length} Products →`
          : `Load More (${fullList.length - list.length} remaining)`;
        wrap.innerHTML = `<button type="button" id="btn-load-more-products" style="padding:10px 24px;border-radius:9999px;background:#fff;border:1.5px solid #e5e7eb;font-size:12px;font-weight:800;color:#1e3a5f;box-shadow:0 4px 12px rgba(15,23,42,0.05);cursor:pointer;">${nextLabel}</button>`;
        grid.after(wrap);
        document.getElementById('btn-load-more-products')?.addEventListener('click', () => {
          state.showAllProducts = true;
          state.visibleLimit = (isDefaultFeaturedView ? 12 : state.visibleLimit + 12);
          renderProductsGrid();
        });
      } else {
        wrap.innerHTML = `<button type="button" id="btn-show-featured-only" class="px-5 py-2 rounded-full bg-[#F3F4F6] text-xs font-bold text-[#4B5563] hover:bg-[#E5E7EB] transition">Show Top 6 Featured Only ↑</button>`;
        grid.after(wrap);
        document.getElementById('btn-show-featured-only')?.addEventListener('click', () => {
          state.showAllProducts = false;
          state.visibleLimit = 6;
          renderProductsGrid();
          document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    }
  }

  function switchCardSwatch(productId, colorName) {
    const p = state.products.find(x => x.productId === productId);
    if (!p) return;
    const v = (p.variants || []).find(x => x.colorName === colorName);
    if (!v) return;

    state.selectedVariantByProduct[productId] = colorName;
    localStorage.setItem(STORAGE.VARIANTS, JSON.stringify(state.selectedVariantByProduct));

    const card = document.querySelector(`[data-product-card="${productId}"]`);
    if (!card) return;

    // Crossfade photo swap
    const img = card.querySelector(`[data-card-img="${productId}"]`);
    if (img) {
      img.classList.add('is-swapping');
      const targetSrc = v.imageURL || getBengalFallbackSVG(p.name, p.category, v.hex, v.colorName);
      setTimeout(() => {
        img.onerror = () => resolveImgError(img, p.name, p.category, v.hex, v.colorName);
        img.src = targetSrc;
        img.alt = `${p.name} - ${v.colorName}`;
        img.classList.remove('is-swapping');
      }, 120);
    }

    // Active ring
    card.querySelectorAll(`[data-select-swatch="${productId}"]`).forEach(b => {
      b.classList.toggle('active', b.dataset.colorName === colorName);
    });

    // Update card ambient accent glow to match selected color swatch!
    card.style.setProperty('--card-accent', v.hex || '#B4232C');

    // Label, Price, Stock, Button
    const lbl = card.querySelector(`[data-card-color-label="${productId}"]`);
    if (lbl) lbl.textContent = v.colorName;
    const priceEl = card.querySelector(`[data-card-price="${productId}"]`);
    if (priceEl) priceEl.textContent = Number(v.price || p.price).toLocaleString('en-IN');

    const stockEl = card.querySelector(`[data-card-stock="${productId}"]`);
    const inStock = Number(v.stock) > 0;
    const isLow = inStock && Number(v.stock) <= 3;
    if (stockEl) {
      stockEl.textContent = !inStock ? 'Sold Out' : isLow ? `Only ${v.stock}` : 'In Stock';
      stockEl.className = `font-bold ${!inStock ? 'text-alta' : isLow ? 'text-[#B4690E]' : 'text-darjeeling'}`;
    }

    const addBtn = card.querySelector(`[data-quick-add="${productId}"]`);
    if (addBtn) { addBtn.disabled = !inStock; addBtn.innerHTML = inStock ? '<span>+</span><span>Add</span>' : 'Sold Out'; }
  }

  function setCategoryFilter(cat) {
    state.filters.category = cat || 'All';
    state.showAllProducts = (state.filters.category !== 'All');
    state.visibleLimit = (state.filters.category === 'All') ? 6 : 12;
    document.querySelectorAll('#category-pills .cat-tile').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cat === state.filters.category);
    });
    renderProductsGrid();
  }

  /* ==========================================================================
     7. PRODUCT QUICK VIEW MODAL
     ========================================================================== */

  const BANGLE_SIZES = ['2-2', '2-4', '2-6', '2-8', '2-10'];

  function getVariantSizeStock(variant, size) {
    if (!variant) return 0;
    if (variant.sizes && typeof variant.sizes === 'object' && variant.sizes[size] !== undefined) {
      return Number(variant.sizes[size]) || 0;
    }
    return Number(variant.stock) || 0;
  }

  function openQuickView(productId) {
    const p = state.products.find(x => x.productId === productId);
    if (!p) return;
    const active = getActiveVariant(p);
    const defaultSize = (active.sizes && typeof active.sizes === 'object')
      ? (BANGLE_SIZES.find(sz => (Number(active.sizes[sz]) || 0) > 0) || '2-6')
      : '2-6';
    state.quickView = { productId, colorName: active.colorName, size: defaultSize, qty: 1 };
    renderQuickView();
    openModal('modal-quickview');
  }

  function isBangleSizedProduct(product) {
    if (!product) return false;
    if ((product.variants || []).some(v => v && v.sizes && typeof v.sizes === 'object' && Object.keys(v.sizes).length > 0)) {
      return true;
    }
    const text = `${product.category || ''} ${product.name || ''}`.toLowerCase();
    return /bangle|chudi|chuda|kangan|kada|shakha|pola|bracelet|lac|kankan/.test(text);
  }

  function renderQuickView() {
    const p = state.products.find(x => x.productId === state.quickView.productId);
    if (!p) return;
    const v = (p.variants || []).find(x => x.colorName === state.quickView.colorName) || getActiveVariant(p);
    const mainImg = document.getElementById('qv-main-img');
    const fallback = getBengalFallbackSVG(p.name, p.category, v.hex, v.colorName);

    mainImg.classList.add('is-swapping');
    setTimeout(() => {
      mainImg.onerror = () => resolveImgError(mainImg, p.name, p.category, v.hex, v.colorName);
      mainImg.src = v.imageURL || fallback;
      mainImg.classList.remove('is-swapping');
    }, 100);

    document.getElementById('qv-category').textContent = p.category;
    document.getElementById('qv-name').textContent = p.name;
    document.getElementById('qv-sku').textContent = `SKU: ${p.sku} • ${p.unit}`;
    document.getElementById('qv-desc').textContent = p.description || p.shortDesc;

    const badge = document.getElementById('qv-badge');
    badge.textContent = p.badge || '';
    badge.classList.toggle('hidden', !p.badge);

    const price = Number(v.price || p.price);
    document.getElementById('qv-price').textContent = formatINR(price);
    const cmp = document.getElementById('qv-compare');
    const pct = document.getElementById('qv-discount-pct');
    if (p.comparePrice > price) {
      cmp.textContent = formatINR(p.comparePrice); cmp.classList.remove('hidden');
      pct.textContent = `${Math.round(((p.comparePrice - price) / p.comparePrice) * 100)}% OFF`; pct.classList.remove('hidden');
    } else { cmp.classList.add('hidden'); pct.classList.add('hidden'); }

    document.getElementById('qv-color-label').textContent = v.colorName;
    const showSize = isBangleSizedProduct(p);
    const activeSize = showSize ? (state.quickView.size || '2-6') : '';
    const comboStock = showSize ? getVariantSizeStock(v, activeSize) : Number(v.stock || 0);
    const stockBadge = document.getElementById('qv-stock-badge');
    const inStock = comboStock > 0;
    stockBadge.textContent = inStock
      ? (showSize ? `${comboStock} in stock (${activeSize})` : `${comboStock} in stock`)
      : (showSize ? `Out of Stock (${activeSize})` : 'Out of Stock');
    stockBadge.className = `text-[11px] font-bold px-2.5 py-0.5 rounded-full ${inStock ? 'bg-darjeeling/10 text-darjeeling' : 'bg-alta/10 text-alta'}`;

    const sizeWrapEl = document.getElementById('qv-size-wrap');
    if (sizeWrapEl) sizeWrapEl.classList.toggle('hidden', !showSize);
    const sizeLbl = document.getElementById('qv-size-label');
    if (sizeLbl) sizeLbl.textContent = activeSize || '—';
    const sizesWrap = document.getElementById('qv-sizes');
    if (sizesWrap && showSize) {
      sizesWrap.innerHTML = BANGLE_SIZES.map(sz => {
        const szStock = getVariantSizeStock(v, sz);
        return `<button type="button" class="size-pill ${sz === activeSize ? 'active' : ''} ${szStock <= 0 ? 'out-of-stock' : ''}"
          data-qv-size="${sz}" ${szStock <= 0 ? 'disabled' : ''}>
          <span>${sz}</span>
          ${v.sizes && v.sizes[sz] !== undefined ? `<span class="text-[9px] opacity-75">(${szStock})</span>` : ''}
        </button>`;
      }).join('');
      sizesWrap.querySelectorAll('[data-qv-size]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.quickView.size = btn.dataset.qvSize;
          state.quickView.qty = 1;
          renderQuickView();
        });
      });
    }

    document.getElementById('qv-qty-val').textContent = state.quickView.qty;
    const addBtn = document.getElementById('qv-add-cart');
    addBtn.disabled = !inStock;
    addBtn.textContent = inStock ? `Add to Cart • ${formatINR(price * state.quickView.qty)}` : 'Out of Stock';

    const wishBtn = document.getElementById('qv-wishlist-btn');
    wishBtn.textContent = getWishlistIds().includes(p.productId) ? '♥' : '♡';

    // Share Product on WhatsApp link with deep-link URL
    const waShare = document.getElementById('qv-share-wa');
    if (waShare) {
      const shareUrl = `${window.location.origin}${window.location.pathname}#product=${encodeURIComponent(p.productId)}&color=${encodeURIComponent(v.colorName)}`;
      const msg = `Check out *${p.name}* (${v.colorName}) at Umakant Bangle Store!\nPrice: ${formatINR(price)}\nStatus: ${inStock ? 'In Stock' : 'Out of Stock'}\nLink: ${shareUrl}`;
      waShare.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    }

    const swWrap = document.getElementById('qv-swatches');
    swWrap.innerHTML = (p.variants || []).map(sw => `
      <button type="button" class="swatch-dot swatch-dot-lg ${sw.colorName === v.colorName ? 'active' : ''} ${sw.stock <= 0 ? 'out-of-stock' : ''}"
        style="background:${escapeHtml(sw.hex)}" title="${escapeHtml(sw.colorName)}"
        data-qv-color="${escapeHtml(sw.colorName)}"></button>`).join('');
    swWrap.querySelectorAll('[data-qv-color]').forEach(b => {
      b.addEventListener('click', () => {
        state.quickView.colorName = b.dataset.qvColor;
        state.quickView.qty = 1;
        state.selectedVariantByProduct[p.productId] = b.dataset.qvColor;
        localStorage.setItem(STORAGE.VARIANTS, JSON.stringify(state.selectedVariantByProduct));
        renderQuickView();
        switchCardSwatch(p.productId, b.dataset.qvColor);
      });
    });

    const thumbs = document.getElementById('qv-thumbs');
    const allThumbs = (p.variants || []).map(sw => ({ url: sw.imageURL || getBengalFallbackSVG(p.name, p.category, sw.hex, sw.colorName), color: sw.colorName, hex: sw.hex }));
    thumbs.innerHTML = allThumbs.map(t => `
      <button type="button" data-qv-thumb="${escapeHtml(t.color)}" class="w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 ${t.color === v.colorName ? 'border-accent' : 'border-transparent'}">
        <img src="${escapeHtml(t.url)}" alt="${escapeHtml(t.color)}" class="w-full h-full object-cover" onerror="window.__bbFallback(this, '${escapeHtml(p.name)}', '${escapeHtml(p.category)}', '${escapeHtml(t.hex)}', '${escapeHtml(t.color)}')" />
      </button>`).join('');
    thumbs.querySelectorAll('[data-qv-thumb]').forEach(t => {
      t.addEventListener('click', () => { state.quickView.colorName = t.dataset.qvThumb; renderQuickView(); });
    });
  }

  /* ==========================================================================
     8. VARIANT-AWARE CART, COUPON & CHECKOUT
     ========================================================================== */

  function saveCart() {
    localStorage.setItem(STORAGE.CART, JSON.stringify(state.cart));
    renderAllCarts();
  }

  function addToCart(product, variant, qty = 1, size = '') {
    const cleanSize = String(size || '').trim();
    const availStock = cleanSize ? getVariantSizeStock(variant, cleanSize) : Number(variant?.stock || 0);
    if (!variant || availStock <= 0) {
      showToast('Selected color/size is out of stock.', 'error');
      return;
    }
    const key = cleanSize ? `${product.productId}::${variant.colorName}::${cleanSize}` : `${product.productId}::${variant.colorName}`;
    const existing = state.cart.find(item => item.key === key);
    if (existing) {
      if (existing.qty + qty > availStock) {
        showToast(`Only ${availStock} available in ${variant.colorName}${cleanSize ? ' • ' + cleanSize : ''}.`, 'error');
        return;
      }
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        productId: product.productId,
        name: product.name,
        category: product.category,
        colorName: variant.colorName,
        size: cleanSize,
        colorHex: variant.hex || '#B84A39',
        imageURL: variant.imageURL || product.imageURL,
        unitPrice: Number(variant.price || product.price),
        maxStock: availStock,
        qty
      });
    }
    saveCart();
    showToast(`Added ${product.name} (${variant.colorName}${cleanSize ? ' • ' + cleanSize : ''})`, 'success');
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex(i => i.key === key);
    if (idx === -1) return;
    const item = state.cart[idx];
    const next = item.qty + delta;
    if (next <= 0) state.cart.splice(idx, 1);
    else if (item.maxStock && next > item.maxStock) { showToast(`Only ${item.maxStock} left in stock.`, 'error'); return; }
    else item.qty = next;
    saveCart();
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    const discount = state.appliedCoupon ? Math.min(state.appliedCoupon.discount, subtotal) : 0;
    const afterDisc = Math.max(0, subtotal - discount);
    const freeThresh = Number(state.settings.free_shipping_threshold || 999);
    const flatShip = Number(state.settings.flat_shipping_fee || 79);
    const taxRate = Number(state.settings.tax_rate || 5);
    const shipping = subtotal === 0 ? 0 : (afterDisc >= freeThresh ? 0 : flatShip);
    const tax = Math.round((afterDisc * taxRate) / 100);
    const total = afterDisc + shipping + tax;
    return { subtotal, totalQty, discount, shipping, tax, total, freeThresh };
  }

  function renderCartItemHTML(item) {
    const fb = getBengalFallbackSVG(item.name, item.category, item.colorHex, item.colorName);
    return `
      <div class="cart-item-card">
        <div class="cart-item-thumb">
          <img src="${escapeHtml(item.imageURL || fb)}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover"
            onerror="window.__bbFallback(this, '${escapeHtml(item.name)}', '${escapeHtml(item.category)}', '${escapeHtml(item.colorHex)}', '${escapeHtml(item.colorName)}')" />
          <span class="w-3 h-3 rounded-full border border-white shadow absolute bottom-0.5 right-0.5" style="background:${escapeHtml(item.colorHex)}" title="${escapeHtml(item.colorName)}"></span>
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-[12px] font-bold text-[#1F242D] truncate">${escapeHtml(item.name)}</div>
          <div class="text-[10px] text-[#6B7280] flex items-center gap-1 flex-wrap">
            <span>${escapeHtml(item.colorName)}</span>${item.size ? ` • <strong class="text-baluchari">Size ${escapeHtml(item.size)}</strong>` : ''} • <span>×${item.qty}</span>
          </div>
          <div class="inline-flex items-center gap-1.5 mt-1">
            <button type="button" data-cart-dec="${escapeHtml(item.key)}" class="w-5 h-5 rounded-full bg-white border border-[#E5E7EB] text-[11px] font-bold hover:border-accent">−</button>
            <span class="text-[11px] font-bold w-4 text-center">${item.qty}</span>
            <button type="button" data-cart-inc="${escapeHtml(item.key)}" class="w-5 h-5 rounded-full bg-white border border-[#E5E7EB] text-[11px] font-bold hover:border-accent">+</button>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-xs font-extrabold text-[#1F242D]"><span class="text-accent">₹</span>${(item.unitPrice * item.qty).toLocaleString('en-IN')}</div>
        </div>
      </div>`;
  }

  function renderAllCarts() {
    const t = getCartTotals();
    const listHtml = state.cart.length
      ? state.cart.map(renderCartItemHTML).join('')
      : `<div class="text-center py-8 text-xs text-[#9CA3AF]">
           <div class="text-3xl mb-2">🛍️</div>
           Your cart is empty.<br/>Pick a Bengal treasure &amp; color swatch!
         </div>`;

    ['desktop-cart-list', 'cart-items-list'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = listHtml;
      el.querySelectorAll('[data-cart-dec]').forEach(b => b.addEventListener('click', () => updateCartQty(b.dataset.cartDec, -1)));
      el.querySelectorAll('[data-cart-inc]').forEach(b => b.addEventListener('click', () => updateCartQty(b.dataset.cartInc, 1)));
    });

    // Badges & Wallet Card
    const mobileBadge = document.getElementById('cart-count-mobile');
    if (mobileBadge) mobileBadge.textContent = t.totalQty;
    const mbnBadge = document.getElementById('mbn-cart-badge');
    if (mbnBadge) { mbnBadge.textContent = t.totalQty; mbnBadge.classList.toggle('hidden', t.totalQty === 0); }
    const countLabel = document.getElementById('cart-count-label');
    if (countLabel) countLabel.textContent = `${t.totalQty} item${t.totalQty === 1 ? '' : 's'}`;
    const drawerSub = document.getElementById('cart-drawer-subtitle');
    if (drawerSub) drawerSub.textContent = `${t.totalQty} item${t.totalQty === 1 ? '' : 's'} selected`;
    const walletTot = document.getElementById('wallet-total-display');
    if (walletTot) walletTot.textContent = `₹${t.total.toLocaleString('en-IN')}.00`;
    const walletItems = document.getElementById('wallet-item-badge');
    if (walletItems) walletItems.textContent = `${t.totalQty} Item${t.totalQty === 1 ? '' : 's'}`;

    const shipBar = document.getElementById('cart-shipping-bar');
    if (shipBar) {
      shipBar.textContent = t.subtotal >= t.freeThresh ? '🎉 Free India shipping unlocked!' : `Add ${formatINR(t.freeThresh - t.subtotal)} more for FREE shipping`;
    }

    // Sync totals in both desktop rail & mobile drawer
    const syncTotals = (prefix) => {
      const set = (id, val) => { const e = document.getElementById(`${prefix}-${id}`); if (e) e.textContent = val; };
      set('subtotal', formatINR(t.subtotal));
      set('discount', '-' + formatINR(t.discount));
      set('shipping', t.subtotal === 0 ? '—' : (t.shipping === 0 ? 'FREE' : formatINR(t.shipping)));
      set('tax', formatINR(t.tax));
      set('total', formatINR(t.total));
      const dRow = document.getElementById(`${prefix}-discount-row`);
      if (dRow) dRow.classList.toggle('hidden', t.discount <= 0);
    };
    syncTotals('desk');
    syncTotals('cart');
  }

  async function applyCouponCode(code) {
    const clean = String(code || '').trim().toUpperCase();
    const msgDesk = document.getElementById('desktop-coupon-msg');
    const msgMob = document.getElementById('cart-coupon-msg');
    if (!clean) { showToast('Enter a coupon code.', 'error'); return; }
    const { subtotal, totalQty } = getCartTotals();
    const res = await apiCall('validate_coupon', { code: clean, subtotal, itemCount: totalQty });
    [msgDesk, msgMob].forEach(el => {
      if (!el) return;
      el.classList.remove('hidden', 'text-darjeeling', 'text-alta');
      el.classList.add(res.success ? 'text-darjeeling' : 'text-alta');
      el.textContent = res.success ? res.message : res.error;
    });
    if (res.success) {
      state.appliedCoupon = { code: res.code, discount: res.discount };
      localStorage.setItem(STORAGE.COUPON, JSON.stringify(state.appliedCoupon));
      showToast(res.message, 'success');
    } else {
      state.appliedCoupon = null;
      localStorage.removeItem(STORAGE.COUPON);
    }
    renderAllCarts();
  }

  function startCheckoutFlow() {
    if (!state.cart.length) { showToast('Your cart is empty.', 'error'); return; }
    if (state.role !== 'CUSTOMER') {
      state.pendingCheckoutAfterLogin = true;
      closeDrawer('cart-drawer');
      openModal('modal-customer-auth');
      showToast('Please sign in or create an account to checkout.', 'info');
      return;
    }
    closeDrawer('cart-drawer');
    document.getElementById('checkout-form').classList.remove('hidden');
    document.getElementById('checkout-confirmation').classList.add('hidden');

    // Fill saved addresses if available
    const addrs = state.customerAccount.customer?.addresses || [];
    const wrap = document.getElementById('checkout-saved-addresses');
    const list = document.getElementById('checkout-addr-list');
    if (addrs.length) {
      wrap.classList.remove('hidden');
      list.innerHTML = addrs.map((a, i) => `
        <button type="button" data-pick-addr="${i}" class="text-left p-2.5 rounded-xl border border-[#E5E7EB] hover:border-accent bg-[#FCFCFD] text-xs">
          <div class="font-bold">${escapeHtml(a.label || 'Address')} — ${escapeHtml(a.name)}</div>
          <div class="text-[#6B7280] truncate">${escapeHtml(a.line1)}, ${escapeHtml(a.city)} ${escapeHtml(a.pincode)}</div>
        </button>`).join('');
      list.querySelectorAll('[data-pick-addr]').forEach(btn => {
        btn.addEventListener('click', () => fillCheckoutAddress(addrs[Number(btn.dataset.pickAddr)]));
      });
      fillCheckoutAddress(addrs[0]);
    } else wrap.classList.add('hidden');

    const t = getCartTotals();
    document.getElementById('checkout-summary').innerHTML = `
      <div class="font-bold text-[#1F242D] mb-1">Order Summary (${t.totalQty} items)</div>
      <div class="text-xs text-[#6B7280] space-y-0.5 mb-2">${state.cart.map(i => `<div>• ${escapeHtml(i.name)} (${escapeHtml(i.colorName)}) ×${i.qty} — ${formatINR(i.unitPrice * i.qty)}</div>`).join('')}</div>
      <div class="flex justify-between font-extrabold text-sm pt-2 border-t border-[#FDE2BA]"><span>Grand Total</span><span class="text-alta">${formatINR(t.total)}</span></div>`;

    updateUpiQRBox();
    openModal('modal-checkout');
  }

  function updateUpiQRBox() {
    const f = document.getElementById('checkout-form');
    const box = document.getElementById('upi-qr-box');
    if (!f || !box) return;
    const isUpi = f.paymentMode?.value === 'UPI / QR';
    box.classList.toggle('hidden', !isUpi);
    if (!isUpi) return;

    const t = getCartTotals();
    const upiId = state.settings.upi_id || 'UMAKANT@upi';
    const storeName = state.settings.store_name || 'Umakant Bangle Store';
    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(storeName)}&am=${t.total}&cu=INR&tn=${encodeURIComponent('UMAKANT Order')}`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;

    document.getElementById('upi-qr-img').src = qrUrl;
    document.getElementById('upi-qr-amount').textContent = formatINR(t.total);
    document.getElementById('upi-qr-id').textContent = upiId;
  }

  function fillCheckoutAddress(a) {
    const f = document.getElementById('checkout-form');
    if (!a || !f) return;
    ['name', 'phone', 'line1', 'line2', 'city', 'state', 'pincode'].forEach(k => { if (f.elements[k]) f.elements[k].value = a[k] || ''; });
  }

  async function submitOrder(e) {
    e.preventDefault();
    const f = e.target;
    const address = {
      name: f.name.value.trim(), phone: f.phone.value.trim(),
      line1: f.line1.value.trim(), line2: f.line2.value.trim(),
      city: f.city.value.trim(), state: f.state.value.trim(), pincode: f.pincode.value.trim()
    };
    const btn = document.getElementById('btn-submit-order');
    btn.disabled = true; btn.textContent = 'Placing Order...';

    const res = await apiCall('place_order', {
      items: state.cart.map(i => ({ productId: i.productId, colorName: i.colorName, size: i.size || '', qty: i.qty })),
      address,
      couponCode: state.appliedCoupon?.code || '',
      paymentMode: f.paymentMode.value,
      upiRef: f.upiRef ? f.upiRef.value.trim() : '',
      notes: f.notes.value.trim()
    });
    btn.disabled = false; btn.textContent = 'Place Order';

    if (!res.success) { showToast(res.error || 'Could not place order.', 'error'); return; }

    state.lastOrder = res.order;
    state.cart = [];
    state.appliedCoupon = null;
    localStorage.removeItem(STORAGE.COUPON);
    saveCart();
    loadStorefront();

    f.classList.add('hidden');
    const conf = document.getElementById('checkout-confirmation');
    conf.classList.remove('hidden');
    document.getElementById('conf-order-no').textContent = res.order.orderNo;
    document.getElementById('conf-order-details').innerHTML = `
      <div><strong>Total:</strong> ${formatINR(res.order.grandTotal)} (${escapeHtml(res.order.paymentMode)})</div>
      <div><strong>Deliver To:</strong> ${escapeHtml(address.name)}, ${escapeHtml(address.line1)}, ${escapeHtml(address.city)} - ${escapeHtml(address.pincode)}</div>
      <div class="pt-1 font-semibold">Items:</div>
      ${res.order.items.map(i => `<div>• ${escapeHtml(i.name)} <span class="text-alta">[${escapeHtml(i.colorName)}]</span> ×${i.qty}</div>`).join('')}`;

    const waText = encodeURIComponent(
      `Namaskar UMAKANT! I just placed order *${res.order.orderNo}*.\n` +
      res.order.items.map(i => `- ${i.name} (${i.colorName}) x${i.qty} = ₹${i.lineTotal}`).join('\n') +
      `\nTotal: ₹${res.order.grandTotal}\nPayment: ${res.order.paymentMode}\nShip to: ${address.name}, ${address.city} ${address.pincode}`
    );
    document.getElementById('btn-conf-whatsapp').href = `https://wa.me/${state.settings.whatsapp_number || '919876543210'}?text=${waText}`;
    showToast(`Order ${res.order.orderNo} placed!`, 'success');
  }

  /* ==========================================================================
     9. WISHLIST & CUSTOMER ACCOUNT PORTAL
     ========================================================================== */

  async function toggleWishlist(productId) {
    if (state.role === 'CUSTOMER') {
      const res = await apiCall('toggle_wishlist', { productId });
      if (res.success && state.customerAccount.customer) {
        state.customerAccount.customer.wishlist = res.wishlist;
        showToast(res.added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
      }
    } else {
      const i = state.guestWishlist.indexOf(productId);
      if (i >= 0) { state.guestWishlist.splice(i, 1); showToast('Removed from wishlist', 'info'); }
      else { state.guestWishlist.push(productId); showToast('Saved to wishlist', 'success'); }
      localStorage.setItem(STORAGE.WISHLIST, JSON.stringify(state.guestWishlist));
    }
    updateWishlistBadge();
    renderProductsGrid();
    if (!document.getElementById('modal-quickview').classList.contains('hidden')) renderQuickView();
  }

  async function openCustomerPortal(tab = 'orders') {
    if (state.role !== 'CUSTOMER') {
      openModal('modal-customer-auth');
      return;
    }
    switchTopView('account');
    await loadCustomerAccount();
    setAccountTab(tab);
  }

  async function loadCustomerAccount() {
    const res = await apiCall('get_customer_account');
    if (!res.success) return;
    state.customerAccount.customer = res.customer;
    state.customerAccount.orders = res.orders || [];
    document.getElementById('acct-customer-name').textContent = res.customer.fullName;
    document.getElementById('acct-customer-email').textContent = `${res.customer.email} • ${res.customer.phone || ''}`;
    updateWishlistBadge();
    renderAccountPanels();
  }

  function setAccountTab(tab) {
    state.customerAccount.activeTab = tab;
    document.querySelectorAll('.acct-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.acctTab === tab));
    document.querySelectorAll('.acct-panel').forEach(p => p.classList.add('hidden'));
    document.getElementById(`acct-panel-${tab}`)?.classList.remove('hidden');
  }

  function reorderExactColors(order) {
    let addedCount = 0;
    const skipped = [];
    (order.items || []).forEach(item => {
      const p = state.products.find(x => x.productId === item.productId);
      if (!p) { skipped.push(`${item.name} (unavailable)`); return; }
      const v = (p.variants || []).find(sw => String(sw.colorName).toLowerCase() === String(item.colorName || '').toLowerCase());
      const variant = v || getActiveVariant(p);
      if (!variant || Number(variant.stock) <= 0) {
        skipped.push(`${item.name} - ${item.colorName} (out of stock)`);
        return;
      }
      const desiredQty = Math.max(1, Number(item.qty) || 1);
      const qtyToAdd = Math.min(desiredQty, Number(variant.stock));
      const key = `${p.productId}::${variant.colorName}`;
      const existing = state.cart.find(c => c.key === key);
      if (existing) {
        existing.qty = Math.min(Number(variant.stock), existing.qty + qtyToAdd);
      } else {
        state.cart.push({
          key, productId: p.productId, name: p.name, category: p.category,
          colorName: variant.colorName, colorHex: variant.hex || '#B84A39',
          imageURL: variant.imageURL || p.imageURL,
          unitPrice: Number(variant.price || p.price),
          maxStock: Number(variant.stock), qty: qtyToAdd
        });
      }
      addedCount++;
    });
    saveCart();
    if (addedCount > 0) {
      const extra = skipped.length ? ` (Skipped: ${skipped.join(', ')})` : '';
      showToast(`Reordered ${addedCount} item(s) with exact colors!${extra}`, 'success');
      if (window.innerWidth < 1024) openDrawer('cart-drawer');
    } else {
      showToast(`Could not reorder: ${skipped.join(', ') || 'items unavailable'}`, 'error');
    }
  }

  function renderAccountPanels() {
    const { customer, orders } = state.customerAccount;
    if (!customer) return;

    // 1. Orders Panel
    const steps = ['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED'];
    const ordersEl = document.getElementById('acct-panel-orders');
    ordersEl.innerHTML = orders.length ? orders.map(o => {
      const curIdx = steps.indexOf(o.orderStatus);
      return `
        <div class="bg-white rounded-[22px] p-5 border border-[#F1F3F6] shadow-sm mb-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#F1F3F6]">
            <div>
              <div class="font-extrabold text-sm text-[#1F242D]">${escapeHtml(o.orderNo)} <span class="text-xs font-medium text-[#6B7280] ml-2">${escapeHtml(o.date)}</span></div>
              <div class="text-xs text-[#6B7280]">${escapeHtml(o.paymentMode)} • Total: <strong class="text-[#1F242D]">${formatINR(o.grandTotal)}</strong></div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="status-pill status-${o.orderStatus}">${o.orderStatus}</span>
              <button type="button" data-reorder-order="${o.orderId}" class="px-3 py-1 rounded-full bg-accent/15 text-accent text-[11px] font-bold hover:bg-accent hover:text-white transition">🔁 Reorder Exact Colors</button>
              <button type="button" data-print-order="${o.orderId}" class="px-3 py-1 rounded-full border border-[#E5E7EB] text-[11px] font-bold hover:border-baluchari">🖨️ Invoice</button>
              ${o.orderStatus === 'PLACED' ? `<button type="button" data-cancel-order="${o.orderId}" class="px-3 py-1 rounded-full bg-alta/10 text-alta text-[11px] font-bold hover:bg-alta hover:text-white">Cancel</button>` : ''}
            </div>
          </div>

          ${o.orderStatus !== 'CANCELLED' ? `
            <div class="stepper-track py-2">
              ${steps.map((s, idx) => `
                <div class="stepper-step ${idx < curIdx ? 'done' : idx === curIdx ? 'current' : ''}">
                  <div class="stepper-dot">${idx < curIdx ? '✓' : idx + 1}</div>
                  <div class="text-[9px] font-bold text-[#6B7280]">${s}</div>
                </div>`).join('')}
            </div>` : ''}

          <div class="grid sm:grid-cols-2 gap-2">
            ${(o.items || []).map(item => `
              <div class="flex items-center gap-2.5 p-2 rounded-xl bg-[#F9FAFB]">
                <img src="${escapeHtml(item.imageURL || getBengalFallbackSVG(item.name, '', item.colorHex, item.colorName))}" alt="" class="w-11 h-11 rounded-lg object-cover shrink-0"
                  onerror="window.__bbFallback(this, '${escapeHtml(item.name)}', '', '${escapeHtml(item.colorHex)}', '${escapeHtml(item.colorName)}')" />
                <div class="min-w-0 text-xs">
                  <div class="font-bold truncate">${escapeHtml(item.name)}</div>
                  <div class="flex items-center gap-1 text-[#6B7280] text-[11px]">
                    <span class="w-2.5 h-2.5 rounded-full border border-black/10" style="background:${escapeHtml(item.colorHex)}"></span>
                    <span>${escapeHtml(item.colorName)}</span> • ×${item.qty}
                  </div>
                </div>
              </div>`).join('')}
          </div>
        </div>`;
    }).join('') : `<div class="bg-white rounded-2xl p-10 text-center text-sm text-[#6B7280]">You have not placed any orders yet.</div>`;

    ordersEl.querySelectorAll('[data-reorder-order]').forEach(b => b.addEventListener('click', () => {
      const o = orders.find(x => x.orderId === b.dataset.reorderOrder);
      if (o) reorderExactColors(o);
    }));
    ordersEl.querySelectorAll('[data-print-order]').forEach(b => b.addEventListener('click', () => {
      const o = orders.find(x => x.orderId === b.dataset.printOrder);
      if (o) printOrderDocument(o, 'INVOICE');
    }));
    ordersEl.querySelectorAll('[data-cancel-order]').forEach(b => b.addEventListener('click', async () => {
      if (!confirm('Cancel this order and restore item stock?')) return;
      const res = await apiCall('cancel_order', { orderId: b.dataset.cancelOrder });
      if (res.success) { showToast(res.message, 'success'); loadCustomerAccount(); loadStorefront(); }
      else showToast(res.error, 'error');
    }));

    // 2. Wishlist Panel
    const wishIds = customer.wishlist || [];
    const wishProducts = state.products.filter(p => wishIds.includes(p.productId));
    const wishEl = document.getElementById('acct-panel-wishlist');
    wishEl.innerHTML = wishProducts.length ? `<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${wishProducts.map(p => {
      const v = getActiveVariant(p);
      return `<div class="bg-white rounded-2xl p-3 border border-[#F1F3F6] flex gap-3 items-center">
        <img src="${escapeHtml(v.imageURL || getBengalFallbackSVG(p.name, p.category, v.hex, v.colorName))}" class="w-16 h-16 rounded-xl object-cover shrink-0"
          onerror="window.__bbFallback(this, '${escapeHtml(p.name)}', '${escapeHtml(p.category)}', '${escapeHtml(v.hex)}', '${escapeHtml(v.colorName)}')" />
        <div class="min-w-0 flex-1">
          <div class="font-bold text-sm truncate">${escapeHtml(p.name)}</div>
          <div class="text-xs text-accent font-extrabold">${formatINR(v.price || p.price)}</div>
          <div class="flex gap-2 mt-1.5">
            <button type="button" data-wish-add="${p.productId}" class="px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-bold">Add</button>
            <button type="button" data-wish-rem="${p.productId}" class="px-2.5 py-1 rounded-full bg-[#F3F4F6] text-[10px] font-bold">Remove</button>
          </div>
        </div>
      </div>`;
    }).join('')}</div>` : `<div class="bg-white rounded-2xl p-10 text-center text-sm text-[#6B7280]">Your wishlist is empty.</div>`;
    wishEl.querySelectorAll('[data-wish-add]').forEach(b => b.addEventListener('click', () => {
      const p = state.products.find(x => x.productId === b.dataset.wishAdd);
      if (p) addToCart(p, getActiveVariant(p), 1);
    }));
    wishEl.querySelectorAll('[data-wish-rem]').forEach(b => b.addEventListener('click', async () => {
      await toggleWishlist(b.dataset.wishRem);
      renderAccountPanels();
    }));

    // 3. Saved Addresses Panel
    const addrEl = document.getElementById('acct-panel-addresses');
    const addrs = customer.addresses || [];
    addrEl.innerHTML = `
      <div class="grid md:grid-cols-2 gap-4 mb-5">
        ${addrs.map((a, i) => `
          <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] text-xs space-y-1">
            <div class="flex justify-between items-center">
              <strong class="text-sm text-[#1F242D]">${escapeHtml(a.label)} — ${escapeHtml(a.name)}</strong>
              <button type="button" data-del-addr="${i}" class="text-alta font-bold hover:underline">Delete</button>
            </div>
            <div class="text-[#4B5563]">${escapeHtml(a.line1)} ${escapeHtml(a.line2 || '')}</div>
            <div class="text-[#4B5563]">${escapeHtml(a.city)}, ${escapeHtml(a.state)} - ${escapeHtml(a.pincode)}</div>
            <div class="text-[#6B7280]">Phone: ${escapeHtml(a.phone)}</div>
          </div>`).join('')}
      </div>
      <form id="form-add-address" class="bg-white rounded-2xl p-5 border border-[#F1F3F6] space-y-3 max-w-xl">
        <h4 class="font-bold text-sm">Add New Delivery Address</h4>
        <div class="grid sm:grid-cols-2 gap-3">
          <input name="label" placeholder="Label (Home / Office)" required class="form-input" />
          <input name="name" placeholder="Recipient Name" required class="form-input" />
          <input name="phone" placeholder="Phone" required class="form-input" />
          <input name="pincode" placeholder="Pincode" required class="form-input" />
          <input name="line1" placeholder="Address Line 1" required class="form-input sm:col-span-2" />
          <input name="city" placeholder="City" required class="form-input" />
          <input name="state" value="West Bengal" required class="form-input" />
        </div>
        <button type="submit" class="btn-checkout-pill px-5 py-2 rounded-full text-white text-xs font-bold">Save Address</button>
      </form>`;
    addrEl.querySelectorAll('[data-del-addr]').forEach(b => b.addEventListener('click', async () => {
      addrs.splice(Number(b.dataset.delAddr), 1);
      await apiCall('save_customer_addresses', { addresses: addrs });
      renderAccountPanels();
    }));
    document.getElementById('form-add-address')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      addrs.push({ id: 'ADDR-' + Date.now(), ...Object.fromEntries(fd.entries()) });
      const res = await apiCall('save_customer_addresses', { addresses: addrs });
      if (res.success) { showToast('Address saved.', 'success'); renderAccountPanels(); }
    });

    // 4. Profile Panel
    const profEl = document.getElementById('acct-panel-profile');
    profEl.innerHTML = `
      <form id="form-cust-profile" class="bg-white rounded-2xl p-6 border border-[#F1F3F6] space-y-3 max-w-lg">
        <h4 class="font-bold text-base">Profile &amp; Security</h4>
        <div><label class="form-label">Full Name</label><input name="fullName" value="${escapeHtml(customer.fullName)}" class="form-input" /></div>
        <div><label class="form-label">Phone</label><input name="phone" value="${escapeHtml(customer.phone || '')}" class="form-input" /></div>
        <div><label class="form-label">Current Password (required only if changing password)</label><input name="currentPassword" type="password" class="form-input" placeholder="Enter current password" /></div>
        <div><label class="form-label">New Password (leave blank to keep)</label><input name="newPassword" type="password" minlength="6" class="form-input" placeholder="Min 6 characters" /></div>
        <button type="submit" class="btn-checkout-pill px-5 py-2 rounded-full text-white text-xs font-bold">Update Profile</button>
      </form>`;
    document.getElementById('form-cust-profile')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall('update_customer_profile', Object.fromEntries(fd.entries()));
      if (res.success) { showToast('Profile updated!', 'success'); loadCustomerAccount(); }
      else showToast(res.error, 'error');
    });
  }

  /* ==========================================================================
     10. ADMIN / STAFF ERP & COLOR VARIANT PHOTO BUILDER
     ========================================================================== */

  async function openERPPortal() {
    if (!['ADMIN', 'MANAGER', 'STAFF'].includes(state.role)) {
      openModal('modal-staff-auth');
      return;
    }
    switchTopView('erp');
    applyRBAC();
    await loadERPData();
  }

  function applyRBAC() {
    document.getElementById('erp-role-badge').textContent = state.role;
    document.getElementById('erp-user-fullname').textContent = state.user?.fullName || state.user?.username || state.role;
    let firstAllowed = null;
    document.querySelectorAll('[data-erp-view]').forEach(btn => {
      const roles = (btn.dataset.roles || '').split(',');
      const allowed = roles.includes(state.role);
      btn.classList.toggle('hidden', !allowed);
      if (allowed && !firstAllowed) firstAllowed = btn.dataset.erpView;
    });
    const currentBtn = document.querySelector(`[data-erp-view="${state.erp.activeView}"]`);
    if (!currentBtn || currentBtn.classList.contains('hidden')) {
      state.erp.activeView = firstAllowed || 'orders';
    }
  }

  async function loadERPData() {
    const res = await apiCall('get_admin_bootstrap');
    if (!res.success) { showToast(res.error || 'Failed to load ERP.', 'error'); return; }
    state.erp.data = res;
    // Sync fresh live profile (fixes stale cached name after editing own user)
    if (res.user) {
      state.user = res.user;
      localStorage.setItem(STORAGE.USER, JSON.stringify(res.user));
      const fullEl = document.getElementById('erp-user-fullname');
      if (fullEl) fullEl.textContent = res.user.fullName || res.user.username || state.role;
      syncAuthUI();
    }
    renderERPView(state.erp.activeView);
  }

  function renderERPView(viewName) {
    state.erp.activeView = viewName;
    const titles = {
      dashboard: 'Executive Dashboard', orders: 'Orders & Fulfillment',
      products: 'Products & Color Variants', 'bulk-stock': 'Bulk Stock Update Sheet',
      banners: 'Hero Sliders & Banners', coupons: 'Coupons & Discounts',
      customers: 'Customers Directory', users: 'Users, RBAC & Audit Logs',
      settings: 'Store Settings & DB Setup'
    };
    document.getElementById('erp-page-title').textContent = titles[viewName] || 'ERP';
    document.querySelectorAll('[data-erp-view]').forEach(b => b.classList.toggle('active', b.dataset.erpView === viewName));

    const container = document.getElementById('erp-content');
    const data = state.erp.data;
    if (!data) { container.innerHTML = '<div class="p-8 text-center text-sm">Loading...</div>'; return; }

    switch (viewName) {
      case 'dashboard': renderERPDashboard(container, data); break;
      case 'orders': renderERPOrders(container, data); break;
      case 'products': renderERPProducts(container, data); break;
      case 'bulk-stock': renderERPBulkStock(container, data); break;
      case 'banners': renderERPBanners(container, data); break;
      case 'coupons': renderERPCoupons(container, data); break;
      case 'customers': renderERPCustomers(container, data); break;
      case 'users': renderERPUsers(container, data); break;
      case 'settings': renderERPSettings(container, data); break;
    }
  }

  function computeProfitStats(data, mode = 'monthly') {
    const prodMap = {};
    (data.products || []).forEach(p => {
      prodMap[p.productId] = Number(p.costPrice !== undefined ? p.costPrice : Math.round(p.price * 0.62));
    });
    const buckets = {};
    let totalRev = 0, totalCost = 0, totalDisc = 0;

    (data.orders || []).filter(o => o.orderStatus !== 'CANCELLED').forEach(o => {
      const dateStr = String(o.date || o.timestamp || '').slice(0, 10);
      const key = mode === 'daily' ? (dateStr || 'Unknown') : (dateStr.slice(0, 7) || 'Unknown');
      const rev = Number(o.subtotal || 0);
      const disc = Number(o.discountAmount || 0);
      const cost = (o.items || []).reduce((s, item) => s + (prodMap[item.productId] || Math.round(Number(item.unitPrice || 0) * 0.62)) * Number(item.qty || 1), 0);
      const profit = rev - disc - cost;

      if (!buckets[key]) buckets[key] = { label: key, rev: 0, cost: 0, profit: 0 };
      buckets[key].rev += rev;
      buckets[key].cost += cost;
      buckets[key].profit += profit;
      totalRev += rev;
      totalCost += cost;
      totalDisc += disc;
    });

    const netProfit = totalRev - totalDisc - totalCost;
    const marginPct = totalRev > 0 ? Math.round((netProfit / totalRev) * 100) : 0;
    const rows = Object.values(buckets).sort((a, b) => a.label.localeCompare(b.label));
    return { totalRev, totalCost, totalDisc, netProfit, marginPct, rows };
  }

  function renderERPDashboard(el, data) {
    const validOrders = (data.orders || []).filter(o => o.orderStatus !== 'CANCELLED');
    const revenue = validOrders.reduce((s, o) => s + Number(o.grandTotal || 0), 0);
    const pending = validOrders.filter(o => ['PLACED', 'CONFIRMED', 'PACKED'].includes(o.orderStatus)).length;
    const lowStock = (data.products || []).reduce((cnt, p) => cnt + (p.variants || []).filter(v => v.stock <= 3).length, 0);

    const catTotals = {};
    validOrders.forEach(o => (o.items || []).forEach(i => {
      const p = (data.products || []).find(x => x.productId === i.productId);
      const cat = p?.category || 'Other';
      catTotals[cat] = (catTotals[cat] || 0) + Number(i.lineTotal || 0);
    }));
    const entries = Object.entries(catTotals);
    const maxVal = Math.max(1000, ...entries.map(e => e[1]));

    const isAdmin = state.role === 'ADMIN';
    const profitMode = state.erp.profitMode || 'monthly';
    const ps = isAdmin ? computeProfitStats(data, profitMode) : null;
    const maxProfitBar = ps ? Math.max(1000, ...ps.rows.map(r => Math.max(r.rev, r.cost))) : 1000;

    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 class="font-extrabold text-sm text-[#1F242D]">Executive Overview</h3>
          <p class="text-[11px] text-[#6B7280]">Live revenue, orders, dispatch &amp; low-stock metrics</p>
        </div>
        ${isAdmin ? `<button type="button" data-export-gst-csv class="px-4 py-2 rounded-full bg-darjeeling text-white text-xs font-bold hover:brightness-110 transition shadow-sm">📥 Export GST &amp; Sales CSV</button>` : ''}
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] shadow-sm">
          <div class="text-xs font-bold text-[#6B7280]">Gross Revenue</div>
          <div class="text-2xl font-extrabold text-[#1F242D] mt-1">${formatINR(revenue)}</div>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] shadow-sm">
          <div class="text-xs font-bold text-[#6B7280]">Active Orders</div>
          <div class="text-2xl font-extrabold text-baluchari mt-1">${validOrders.length}</div>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] shadow-sm">
          <div class="text-xs font-bold text-[#6B7280]">Pending Dispatch</div>
          <div class="text-2xl font-extrabold text-accent mt-1">${pending}</div>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] shadow-sm">
          <div class="text-xs font-bold text-[#6B7280]">Low-Stock Swatches</div>
          <div class="text-2xl font-extrabold text-alta mt-1">${lowStock}</div>
        </div>
      </div>

      ${isAdmin ? `
        <div class="bg-white rounded-2xl p-5 border border-[#F1F3F6] shadow-sm mb-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="font-extrabold text-sm text-[#1F242D]">Profit &amp; Margin Calculator <span class="ml-1 px-2 py-0.5 rounded-full bg-alta/10 text-alta text-[9px] font-bold">ADMIN ONLY</span></h3>
              <p class="text-[11px] text-[#6B7280]">Calculated from product Cost Price (CP), discounts &amp; confirmed sales</p>
            </div>
            <div class="inline-flex bg-[#F3F4F6] p-1 rounded-full">
              <button type="button" data-profit-mode="daily" class="profit-toggle-btn ${profitMode === 'daily' ? 'active' : ''}">Daily</button>
              <button type="button" data-profit-mode="monthly" class="profit-toggle-btn ${profitMode === 'monthly' ? 'active' : ''}">Monthly</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="bg-[#F8FAFC] rounded-xl p-3 border border-[#E5E7EB]">
              <div class="text-[10px] font-bold text-[#6B7280] uppercase">Sales (Excl. Tax)</div>
              <div class="text-lg font-extrabold text-[#1F242D]">${formatINR(ps.totalRev)}</div>
            </div>
            <div class="bg-[#F8FAFC] rounded-xl p-3 border border-[#E5E7EB]">
              <div class="text-[10px] font-bold text-[#6B7280] uppercase">Total Cost (COGS)</div>
              <div class="text-lg font-extrabold text-terracotta">${formatINR(ps.totalCost)}</div>
            </div>
            <div class="bg-[#F0F7F4] rounded-xl p-3 border border-darjeeling/20">
              <div class="text-[10px] font-bold text-darjeeling uppercase">Net Profit</div>
              <div class="text-lg font-extrabold text-darjeeling">${formatINR(ps.netProfit)}</div>
            </div>
            <div class="bg-[#FFF8EE] rounded-xl p-3 border border-[#FDE2BA]">
              <div class="text-[10px] font-bold text-[#9B7208] uppercase">Gross Margin</div>
              <div class="text-lg font-extrabold text-accent">${ps.marginPct}%</div>
            </div>
          </div>

          <div class="space-y-3 pt-2">
            ${ps.rows.length ? ps.rows.map(r => `
              <div class="space-y-1">
                <div class="flex justify-between text-[11px] font-bold">
                  <span>${escapeHtml(r.label)}</span>
                  <span class="text-darjeeling">Profit: ${formatINR(r.profit)} <span class="text-[#6B7280] font-normal">(Rev ${formatINR(r.rev)} • CP ${formatINR(r.cost)})</span></span>
                </div>
                <div class="grid grid-cols-1 gap-1">
                  <div class="h-2.5 bg-[#F3F4F6] rounded-full overflow-hidden">
                    <div class="h-full rounded-full bg-baluchari" style="width:${Math.round((r.rev / maxProfitBar) * 100)}%" title="Revenue"></div>
                  </div>
                  <div class="h-2.5 bg-[#F3F4F6] rounded-full overflow-hidden flex">
                    <div class="h-full bg-terracotta" style="width:${Math.round((r.cost / maxProfitBar) * 100)}%" title="Cost Price"></div>
                    <div class="h-full bg-darjeeling" style="width:${Math.max(0, Math.round((r.profit / maxProfitBar) * 100))}%" title="Net Profit"></div>
                  </div>
                </div>
              </div>`).join('') : '<div class="text-xs text-[#6B7280]">No profit records yet.</div>'}
          </div>
          <div class="flex items-center gap-4 text-[10px] font-semibold text-[#6B7280]">
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-baluchari"></span> Revenue</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-terracotta"></span> Cost (COGS)</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-darjeeling"></span> Net Profit</span>
          </div>
        </div>` : ''}

      <div class="bg-white rounded-2xl p-5 border border-[#F1F3F6] shadow-sm">
        <h3 class="font-bold text-sm mb-4">Revenue by Bengal Category</h3>
        <div class="space-y-3">
          ${entries.length ? entries.map(([cat, val]) => `
            <div>
              <div class="flex justify-between text-xs font-semibold mb-1"><span>${escapeHtml(cat)}</span><span>${formatINR(val)}</span></div>
              <div class="h-3 bg-[#F3F4F6] rounded-full overflow-hidden">
                <div class="h-full rounded-full" style="width:${Math.round((val / maxVal) * 100)}%;background:linear-gradient(90deg,#FFAD33,#F58C0A)"></div>
              </div>
            </div>`).join('') : '<div class="text-xs text-[#6B7280]">No sales data yet.</div>'}
        </div>
      </div>`;

    el.querySelectorAll('[data-profit-mode]').forEach(btn => btn.addEventListener('click', () => {
      state.erp.profitMode = btn.dataset.profitMode;
      renderERPDashboard(el, data);
    }));
    el.querySelectorAll('[data-export-gst-csv]').forEach(btn => btn.addEventListener('click', () => exportGstSalesCsv(data)));
  }

  function csvSafeCell(val) {
    let s = String(val ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    if (/[",\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportGstSalesCsv(data) {
    if (state.role !== 'ADMIN') {
      showToast('Only ADMIN can export GST & Sales reports.', 'error');
      return;
    }
    const orders = (data && Array.isArray(data.orders)) ? data.orders : [];
    if (!orders.length) {
      showToast('No orders available to export.', 'error');
      return;
    }

    const taxRate = Number((data.settings && data.settings.tax_rate) || state.settings.tax_rate || 5);
    const header = [
      'Order No', 'Date', 'Customer Name', 'Phone', 'State',
      'Order Status', 'Payment Mode', 'Payment Status', 'Coupon Code',
      'Gross Subtotal (INR)', 'Discount (INR)', 'Taxable Value (INR)',
      'GST Rate (%)', 'CGST (INR)', 'SGST (INR)', 'IGST (INR)',
      'Total Tax (INR)', 'Shipping Fee (INR)', 'Grand Total (INR)'
    ];

    const lines = [header.map(csvSafeCell).join(',')];

    let activeCount = 0;
    let cancelledCount = 0;
    let sumSubtotal = 0, sumDiscount = 0, sumTaxable = 0;
    let sumCgst = 0, sumSgst = 0, sumIgst = 0, sumTax = 0;
    let sumShipping = 0, sumGrand = 0;
    let totalUpi = 0, totalCod = 0, totalCard = 0, totalOther = 0;

    const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

    orders.forEach(o => {
      const status = String(o.orderStatus || '').toUpperCase();
      const addrState = String((o.address && o.address.state) || 'West Bengal').trim();
      const isIntraState = addrState.toLowerCase().includes('west bengal');

      const subtotal = round2(o.subtotal);
      const discount = round2(o.discountAmount);
      const taxable = round2(Math.max(0, subtotal - discount));
      const totalTax = round2(o.taxAmount);
      const cgst = isIntraState ? round2(totalTax / 2) : 0;
      const sgst = isIntraState ? round2(totalTax - cgst) : 0;
      const igst = isIntraState ? 0 : totalTax;
      const shipping = round2(o.shippingFee);
      const grand = round2(o.grandTotal);
      const payMode = String(o.paymentMode || 'Other');

      lines.push([
        o.orderNo, o.date, o.customerName, o.phone, addrState,
        status, payMode, o.paymentStatus || '', o.couponCode || '',
        subtotal.toFixed(2), discount.toFixed(2), taxable.toFixed(2),
        taxRate, cgst.toFixed(2), sgst.toFixed(2), igst.toFixed(2),
        totalTax.toFixed(2), shipping.toFixed(2), grand.toFixed(2)
      ].map(csvSafeCell).join(','));

      if (status === 'CANCELLED') {
        cancelledCount++;
      } else {
        activeCount++;
        sumSubtotal += subtotal;
        sumDiscount += discount;
        sumTaxable += taxable;
        sumCgst += cgst;
        sumSgst += sgst;
        sumIgst += igst;
        sumTax += totalTax;
        sumShipping += shipping;
        sumGrand += grand;

        const pm = payMode.toLowerCase();
        if (pm.includes('upi')) totalUpi += grand;
        else if (pm.includes('cash') || pm.includes('cod')) totalCod += grand;
        else if (pm.includes('card')) totalCard += grand;
        else totalOther += grand;
      }
    });

    // Accountant Summary Block (Active Orders Only)
    lines.push('');
    lines.push(['SUMMARY (ACTIVE NON-CANCELLED ORDERS ONLY)', 'Value'].map(csvSafeCell).join(','));
    lines.push(['Active Orders', activeCount].map(csvSafeCell).join(','));
    lines.push(['Cancelled Orders (Excluded from Totals)', cancelledCount].map(csvSafeCell).join(','));
    lines.push(['Total Gross Subtotal (INR)', sumSubtotal.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Total Discounts (INR)', sumDiscount.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Total Taxable Value (INR)', sumTaxable.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Total CGST — Intra-State WB (INR)', sumCgst.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Total SGST — Intra-State WB (INR)', sumSgst.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Total IGST — Inter-State (INR)', sumIgst.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Total GST Collected (INR)', sumTax.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Total Shipping Fees (INR)', sumShipping.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Total Grand Sales (INR)', sumGrand.toFixed(2)].map(csvSafeCell).join(','));
    lines.push('');
    lines.push(['PAYMENT MODE BREAKDOWN (ACTIVE ORDERS)', 'Amount (INR)'].map(csvSafeCell).join(','));
    lines.push(['UPI / QR Total', totalUpi.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Cash on Delivery (COD) Total', totalCod.toFixed(2)].map(csvSafeCell).join(','));
    lines.push(['Card Total', totalCard.toFixed(2)].map(csvSafeCell).join(','));
    if (totalOther > 0) lines.push(['Other Total', totalOther.toFixed(2)].map(csvSafeCell).join(','));

    const csvContent = '\uFEFF' + lines.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const today = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `UMAKANT_GST_Sales_Report_${today}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Exported GST & Sales CSV (${activeCount} active orders).`, 'success');
  }

  function renderERPOrders(el, data) {
    const isStaff = state.role === 'STAFF';
    const isAdmin = state.role === 'ADMIN';
    const nextOptions = isStaff ? ['CONFIRMED', 'PACKED', 'SHIPPED'] : ['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div class="text-xs font-semibold text-[#6B7280]">${(data.orders || []).length} total orders</div>
        ${isAdmin ? `<button type="button" data-export-gst-csv class="px-4 py-1.5 rounded-full bg-darjeeling text-white text-xs font-bold hover:brightness-110 transition shadow-sm">📥 Export GST &amp; Sales CSV</button>` : ''}
      </div>
      <div class="space-y-3">${(data.orders || []).map(o => `
      <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] shadow-sm space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="font-extrabold text-sm">${escapeHtml(o.orderNo)} <span class="text-xs font-normal text-[#6B7280]">• ${escapeHtml(o.customerName)} (${escapeHtml(o.phone)})</span></div>
            <div class="text-[11px] text-[#6B7280]">${escapeHtml(o.date)} • ${escapeHtml(o.paymentMode)} ${!isStaff ? `• <strong>${formatINR(o.grandTotal)}</strong>` : ''}</div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="status-pill status-${o.orderStatus}">${o.orderStatus}</span>
            ${!isStaff && (o.paymentStatus === 'VERIFYING' || (o.paymentStatus === 'PENDING' && String(o.paymentMode).includes('UPI'))) ? `<button type="button" data-mark-paid="${o.orderId}" class="px-2.5 py-1 rounded-full bg-darjeeling text-white text-[10px] font-bold hover:brightness-110 transition">✓ Mark Paid</button>` : ''}
            <select data-order-status="${o.orderId}" class="text-xs font-semibold border border-[#E5E7EB] rounded-full px-3 py-1 bg-[#F9FAFB]" ${isStaff && (o.orderStatus === 'DELIVERED' || o.orderStatus === 'CANCELLED') ? 'disabled' : ''}>
              <option value="">Update Status...</option>
              ${nextOptions.map(s => {
                const rank = { PLACED: 0, CONFIRMED: 1, PACKED: 2, SHIPPED: 3, DELIVERED: 4, CANCELLED: 5 };
                const dis = o.orderStatus === s || (isStaff && (rank[s] || 0) <= (rank[o.orderStatus] || 0));
                return `<option value="${s}" ${dis ? 'disabled' : ''}>${s}</option>`;
              }).join('')}
            </select>
            <button type="button" data-erp-print="${o.orderId}" class="px-3 py-1 rounded-full bg-baluchari text-white text-[11px] font-bold">🖨️ ${isStaff ? 'Packing Slip' : 'Print'}</button>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          ${(o.items || []).map(i => `
            <div class="flex items-center gap-2 p-2 rounded-xl bg-[#F8FAFC] border border-[#F1F3F6]">
              <img src="${escapeHtml(i.imageURL || getBengalFallbackSVG(i.name, '', i.colorHex, i.colorName))}" class="w-10 h-10 rounded-lg object-cover shrink-0"
                onerror="window.__bbFallback(this, '${escapeHtml(i.name)}', '', '${escapeHtml(i.colorHex)}', '${escapeHtml(i.colorName)}')" />
              <div class="min-w-0 text-[11px]">
                <div class="font-bold truncate">${escapeHtml(i.name)}</div>
                <div class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full border border-black/15" style="background:${escapeHtml(i.colorHex)}"></span><strong>${escapeHtml(i.colorName)}</strong> • Qty: ${i.qty}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>`).join('')}</div>`;

    el.querySelectorAll('[data-mark-paid]').forEach(b => b.addEventListener('click', async () => {
      const o = data.orders.find(x => x.orderId === b.dataset.markPaid);
      if (!o) return;
      const res = await apiCall('update_order_status', { orderId: o.orderId, orderStatus: o.orderStatus, paymentStatus: 'PAID' });
      if (res.success) { showToast(`Payment marked PAID for ${o.orderNo}`, 'success'); loadERPData(); }
      else showToast(res.error || 'Could not update payment status.', 'error');
    }));
    el.querySelectorAll('[data-order-status]').forEach(sel => sel.addEventListener('change', async () => {
      if (!sel.value) return;
      const res = await apiCall('update_order_status', { orderId: sel.dataset.orderStatus, orderStatus: sel.value });
      if (res.success) { showToast('Order status updated.', 'success'); loadERPData(); loadStorefront(); }
      else showToast(res.error, 'error');
    }));
    el.querySelectorAll('[data-erp-print]').forEach(b => b.addEventListener('click', () => {
      const o = data.orders.find(x => x.orderId === b.dataset.erpPrint);
      if (o) printOrderDocument(o, isStaff ? 'PACKING_SLIP' : 'INVOICE');
    }));
    el.querySelectorAll('[data-export-gst-csv]').forEach(btn => btn.addEventListener('click', () => exportGstSalesCsv(data)));
  }

  function renderERPProducts(el, data) {
    const canEdit = state.role === 'ADMIN' || state.role === 'MANAGER';
    const canDelete = state.role === 'ADMIN';
    el.innerHTML = `
      <div class="flex flex-wrap justify-between items-center gap-2 mb-4">
        <div class="text-xs text-[#6B7280] font-semibold">${(data.products || []).length} catalog products</div>
        ${canEdit ? `<div class="flex flex-wrap items-center gap-2">
          <button id="btn-erp-bulk-import" type="button" class="px-4 py-2 rounded-full bg-baluchari/10 text-baluchari text-xs font-bold hover:bg-baluchari hover:text-white transition">📥 Bulk Import CSV</button>
          <button id="btn-erp-new-product" type="button" class="btn-checkout-pill px-4 py-2 rounded-full text-white text-xs font-bold">+ Add Product &amp; Variants</button>
        </div>` : ''}
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        ${(data.products || []).map(p => `
          <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] shadow-sm space-y-3">
            <div class="flex items-start gap-3">
              <img src="${escapeHtml(p.imageURL || getBengalFallbackSVG(p.name, p.category, '#B84A39', ''))}" class="w-16 h-16 rounded-xl object-cover shrink-0"
                onerror="window.__bbFallback(this, '${escapeHtml(p.name)}', '${escapeHtml(p.category)}', '#B84A39', '')" />
              <div class="flex-1 min-w-0">
                <div class="font-bold text-sm truncate">${escapeHtml(p.name)}</div>
                <div class="text-[11px] text-[#6B7280]">${escapeHtml(p.category)} • SKU: ${escapeHtml(p.sku)}</div>
                <div class="text-xs font-extrabold mt-0.5">${!state.role.includes('STAFF') ? formatINR(p.price) + ' • ' : ''}Total Stock: ${p.stock}</div>
              </div>
              <div class="flex flex-col gap-1">
                ${canEdit ? `<button type="button" data-promote-hero="${p.productId}" class="px-3 py-1 rounded-full bg-haldi/20 text-[#9B7208] text-[10px] font-bold hover:bg-haldi hover:text-[#1F242D]" title="Add to Hero Slider">★ Hero</button>` : ''}
                ${canEdit ? `<button type="button" data-edit-prod="${p.productId}" class="px-3 py-1 rounded-full bg-baluchari/10 text-baluchari text-[10px] font-bold">Edit</button>` : ''}
                ${canDelete ? `<button type="button" data-del-prod="${p.productId}" class="px-3 py-1 rounded-full bg-alta/10 text-alta text-[10px] font-bold">Delete</button>` : ''}
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-2 border-t border-[#F1F3F6]">
              ${(p.variants || []).map(v => `
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E5E7EB] text-[10px] font-semibold">
                  <span class="w-2.5 h-2.5 rounded-full border border-black/15" style="background:${escapeHtml(v.hex)}"></span>
                  ${escapeHtml(v.colorName)}: <strong>${v.stock}</strong>
                </span>`).join('')}
            </div>
          </div>`).join('')}
      </div>`;

    document.getElementById('btn-erp-new-product')?.addEventListener('click', () => openProductModal(null));
    document.getElementById('btn-erp-bulk-import')?.addEventListener('click', openBulkImportModal);
    el.querySelectorAll('[data-promote-hero]').forEach(b => b.addEventListener('click', () => {
      const p = data.products.find(x => x.productId === b.dataset.promoteHero);
      if (p) openBannerModalWithProduct(p);
    }));
    el.querySelectorAll('[data-edit-prod]').forEach(b => b.addEventListener('click', () => {
      const p = data.products.find(x => x.productId === b.dataset.editProd);
      if (p) openProductModal(p);
    }));
    el.querySelectorAll('[data-del-prod]').forEach(b => b.addEventListener('click', async () => {
      if (!confirm('Delete this product permanently?')) return;
      const res = await apiCall('delete_product', { productId: b.dataset.delProd });
      if (res.success) { showToast('Product deleted.', 'success'); loadERPData(); loadStorefront(); }
    }));
  }

  function renderERPBulkStock(el, data) {
    const isAdmin = state.role === 'ADMIN';
    const rows = [];
    (data.products || []).forEach(p => {
      const variants = (p.variants && p.variants.length) ? p.variants : [{ colorName: 'Standard', hex: '#B84A39', stock: p.stock, price: p.price }];
      variants.forEach(v => {
        rows.push({
          productId: p.productId, sku: p.sku, name: p.name, category: p.category,
          colorName: v.colorName, hex: v.hex, stock: Number(v.stock || 0),
          price: Number(v.price || p.price), costPrice: p.costPrice ?? Math.round(p.price * 0.62)
        });
      });
    });

    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div class="text-sm font-extrabold text-[#1F242D]">Bulk Stock Update Sheet (${rows.length} variant rows)</div>
          <div class="text-xs text-[#6B7280]">Edit stock${isAdmin ? ', price, or cost price (CP)' : ' or price'} inline and click Save All.</div>
        </div>
        <div class="flex items-center gap-2">
          <span id="bulk-dirty-badge" class="hidden px-3 py-1 rounded-full bg-haldi/20 text-[#9B7208] text-xs font-bold">0 changes</span>
          <button id="btn-bulk-save" type="button" class="btn-checkout-pill px-5 py-2 rounded-full text-white text-xs font-bold" disabled>Save All Changes</button>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-[#F1F3F6] shadow-sm overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-[#F8FAFC] text-[#6B7280] uppercase text-[10px]">
            <tr>
              <th class="p-3">Product / SKU</th>
              <th class="p-3">Color Swatch</th>
              <th class="p-3 text-center">Current Stock</th>
              <th class="p-3 text-center">New Stock</th>
              <th class="p-3 text-center">Variant Price (₹)</th>
              ${isAdmin ? '<th class="p-3 text-center">Cost Price CP (₹)</th>' : ''}
            </tr>
          </thead>
          <tbody id="bulk-stock-tbody" class="divide-y divide-[#F1F3F6]">
            ${rows.map((r, i) => `
              <tr data-bulk-idx="${i}" data-pid="${escapeHtml(r.productId)}" data-color="${escapeHtml(r.colorName)}"
                data-orig-stock="${r.stock}" data-orig-price="${r.price}" data-orig-cp="${r.costPrice}">
                <td class="p-3">
                  <div class="font-bold text-[#1F242D]">${escapeHtml(r.name)}</div>
                  <div class="text-[10px] text-[#6B7280]">${escapeHtml(r.sku)} • ${escapeHtml(r.category)}</div>
                </td>
                <td class="p-3">
                  <span class="inline-flex items-center gap-1.5 font-semibold">
                    <span class="w-3 h-3 rounded-full border border-black/15" style="background:${escapeHtml(r.hex)}"></span>
                    ${escapeHtml(r.colorName)}
                  </span>
                </td>
                <td class="p-3 text-center font-bold ${r.stock <= 3 ? 'text-alta' : 'text-darjeeling'}">${r.stock}</td>
                <td class="p-3 text-center"><input type="number" min="0" class="bulk-input bulk-stock" value="${r.stock}" /></td>
                <td class="p-3 text-center"><input type="number" min="0" class="bulk-input bulk-price" value="${r.price}" /></td>
                ${isAdmin ? `<td class="p-3 text-center"><input type="number" min="0" class="bulk-input bulk-cp" value="${r.costPrice}" /></td>` : ''}
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    const tbody = document.getElementById('bulk-stock-tbody');
    const badge = document.getElementById('bulk-dirty-badge');
    const saveBtn = document.getElementById('btn-bulk-save');

    const getDirtyUpdates = () => {
      const updates = [];
      tbody.querySelectorAll('tr').forEach(tr => {
        const s = Number(tr.querySelector('.bulk-stock').value || 0);
        const p = Number(tr.querySelector('.bulk-price').value || 0);
        const cpEl = tr.querySelector('.bulk-cp');
        const cp = cpEl ? Number(cpEl.value || 0) : undefined;
        const isDirty = s !== Number(tr.dataset.origStock) || p !== Number(tr.dataset.origPrice) || (cp !== undefined && cp !== Number(tr.dataset.origCp));
        tr.classList.toggle('bulk-row-dirty', isDirty);
        if (isDirty) {
          updates.push({ productId: tr.dataset.pid, colorName: tr.dataset.color, stock: s, price: p, costPrice: cp });
        }
      });
      return updates;
    };

    tbody.addEventListener('input', () => {
      const list = getDirtyUpdates();
      badge.textContent = `${list.length} unsaved change${list.length === 1 ? '' : 's'}`;
      badge.classList.toggle('hidden', list.length === 0);
      saveBtn.disabled = list.length === 0;
    });

    saveBtn.addEventListener('click', async () => {
      const updates = getDirtyUpdates();
      if (!updates.length) return;
      saveBtn.disabled = true; saveBtn.textContent = 'Saving...';
      const res = await apiCall('bulk_update_stock', { updates });
      saveBtn.textContent = 'Save All Changes';
      if (res.success) {
        showToast(res.message, 'success');
        await loadERPData();
        await loadStorefront();
      } else {
        saveBtn.disabled = false;
        showToast(res.error || 'Bulk update failed.', 'error');
      }
    });
  }

  function openProductModal(product) {
    const f = document.getElementById('form-erp-product');
    f.reset();
    document.getElementById('erp-prod-modal-title').textContent = product ? `Edit: ${product.name}` : 'Add Product';
    f.productId.value = product?.productId || '';
    const cpWrap = document.getElementById('erp-cost-price-wrap');
    if (cpWrap) cpWrap.classList.toggle('hidden', state.role !== 'ADMIN');
    if (product) {
      ['name', 'category', 'sku', 'price', 'comparePrice', 'costPrice', 'unit', 'badge', 'imageURL', 'shortDesc', 'description', 'status'].forEach(k => { if (f.elements[k]) f.elements[k].value = product[k] ?? ''; });
      f.featured.checked = Boolean(product.featured);
    }
    const rowsWrap = document.getElementById('variant-builder-rows');
    rowsWrap.innerHTML = '';
    const variants = product?.variants?.length ? product.variants : [{ colorName: 'Default', hex: '#B4232C', imageURL: '', stock: 10, price: product?.price || '' }];
    variants.forEach(v => addVariantBuilderRow(v));
    openModal('modal-erp-product');
  }

  function addVariantBuilderRow(v = {}) {
    const wrap = document.getElementById('variant-builder-rows');
    const row = document.createElement('div');
    row.className = 'variant-row grid grid-cols-12 gap-2 items-center bg-[#F8FAFC] p-2.5 rounded-xl border border-[#E5E7EB]';
    const preview = v.imageURL || getBengalFallbackSVG(v.colorName || 'Color', '', v.hex || '#B4232C', v.colorName || '');
    row.innerHTML = `
      <div class="col-span-1">
        <img src="${escapeHtml(preview)}" class="var-preview w-9 h-9 rounded-lg object-cover border border-[#E5E7EB]" onerror="window.__bbFallback(this, 'Preview', '', '${escapeHtml(v.hex || '#B4232C')}', '')" />
      </div>
      <div class="col-span-3"><input type="text" class="form-input text-xs var-name" placeholder="Color Name" value="${escapeHtml(v.colorName || '')}" required /></div>
      <div class="col-span-1"><input type="color" class="w-full h-9 rounded-lg border border-[#E5E7EB] p-0.5 var-hex" value="${escapeHtml(v.hex || '#B4232C')}" /></div>
      <div class="col-span-3"><input type="url" class="form-input text-xs var-img" placeholder="Photo URL (https://...)" value="${escapeHtml(v.imageURL || '')}" /></div>
      <div class="col-span-2"><input type="number" min="0" class="form-input text-xs var-stock" placeholder="Stock" value="${v.stock ?? 5}" /></div>
      <div class="col-span-1"><input type="number" min="0" class="form-input text-xs var-price px-1.5" placeholder="₹" value="${v.price || ''}" title="Optional price override" /></div>
      <div class="col-span-1 text-right"><button type="button" class="text-alta font-bold text-sm hover:scale-110 var-del">✕</button></div>`;
    const imgInput = row.querySelector('.var-img');
    const previewImg = row.querySelector('.var-preview');
    imgInput.addEventListener('input', () => { previewImg.src = imgInput.value || getBengalFallbackSVG('Preview', '', row.querySelector('.var-hex').value, ''); });
    row.querySelector('.var-del').addEventListener('click', () => row.remove());
    wrap.appendChild(row);
  }

  function renderERPBanners(el, data) {
    el.innerHTML = `
      <div class="flex justify-end mb-4"><button id="btn-erp-new-banner" type="button" class="btn-checkout-pill px-4 py-2 rounded-full text-white text-xs font-bold">+ Add Hero Slide</button></div>
      <div class="grid md:grid-cols-2 gap-4">
        ${(data.banners || []).map(b => `
          <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] flex gap-3 items-center">
            <img src="${escapeHtml(b.imageURL)}" class="w-20 h-16 rounded-xl object-cover shrink-0" onerror="window.__bbFallback(this, '${escapeHtml(b.title)}', '', '${escapeHtml(b.accentColor)}', '')" />
            <div class="flex-1 min-w-0">
              <div class="font-bold text-sm truncate">${escapeHtml(b.title)}</div>
              <div class="text-[11px] text-[#6B7280]">Order #${b.sortOrder} • ${escapeHtml(b.targetCategory)} • ${b.status}</div>
            </div>
            <div class="flex flex-col gap-1">
              <button type="button" data-edit-bnr="${b.bannerId}" class="px-3 py-1 rounded-full bg-baluchari/10 text-baluchari text-[10px] font-bold">Edit</button>
              <button type="button" data-del-bnr="${b.bannerId}" class="px-3 py-1 rounded-full bg-alta/10 text-alta text-[10px] font-bold">Delete</button>
            </div>
          </div>`).join('')}
      </div>`;
    document.getElementById('btn-erp-new-banner')?.addEventListener('click', () => {
      const f = document.getElementById('form-erp-banner');
      f.reset();
      f.bannerId.value = '';
      populateBannerProductPicker();
      openModal('modal-erp-banner');
    });
    el.querySelectorAll('[data-edit-bnr]').forEach(btn => btn.addEventListener('click', () => {
      const b = data.banners.find(x => x.bannerId === btn.dataset.editBnr);
      const f = document.getElementById('form-erp-banner');
      populateBannerProductPicker();
      ['bannerId', 'title', 'subtitle', 'badgeText', 'ctaText', 'targetCategory', 'accentColor', 'sortOrder', 'status', 'imageURL'].forEach(k => { if (f.elements[k]) f.elements[k].value = b[k] || ''; });
      openModal('modal-erp-banner');
    }));
    el.querySelectorAll('[data-del-bnr]').forEach(btn => btn.addEventListener('click', async () => {
      if (!confirm('Delete this banner?')) return;
      await apiCall('delete_banner', { bannerId: btn.dataset.delBnr });
      loadERPData(); loadStorefront();
    }));
  }

  function renderERPCoupons(el, data) {
    const canEdit = state.role === 'ADMIN';
    el.innerHTML = `
      ${canEdit ? `<div class="flex justify-end mb-4"><button id="btn-erp-new-coupon" type="button" class="btn-checkout-pill px-4 py-2 rounded-full text-white text-xs font-bold">+ Add Coupon</button></div>` : ''}
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${(data.coupons || []).map(c => `
          <div class="bg-white rounded-2xl p-4 border border-[#F1F3F6] space-y-1.5">
            <div class="flex justify-between items-center"><strong class="text-base text-baluchari">${escapeHtml(c.code)}</strong><span class="status-pill status-${c.status === 'ACTIVE' ? 'DELIVERED' : 'CANCELLED'}">${c.status}</span></div>
            <div class="text-xs text-[#4B5563]">${c.discountType === 'FLAT' ? `₹${c.discountValue} OFF` : `${c.discountValue}% OFF (max ₹${c.maxDiscount})`} • Min ${formatINR(c.minOrderAmount)}</div>
            <div class="text-[11px] text-[#6B7280]">Used: ${c.usedCount}/${c.usageLimit} • Exp: ${c.expiryDate}</div>
          </div>`).join('')}
      </div>`;
    document.getElementById('btn-erp-new-coupon')?.addEventListener('click', () => {
      document.getElementById('form-erp-coupon').reset();
      document.getElementById('form-erp-coupon').couponId.value = '';
      openModal('modal-erp-coupon');
    });
  }

  function renderERPCustomers(el, data) {
    const customers = (data.customers || []).map(c => {
      const orders = Number(c.orderCount || 0);
      const spent = Number(c.totalSpent || 0);
      const tier = spent >= 5000 ? 'VIP' : orders >= 2 ? 'REPEAT' : 'NEW';
      return { ...c, tier, orderCount: orders, totalSpent: spent };
    });
    const vipCnt = customers.filter(c => c.tier === 'VIP').length;
    const repCnt = customers.filter(c => c.tier === 'REPEAT').length;
    const newCnt = customers.filter(c => c.tier === 'NEW').length;

    el.innerHTML = `
      <div class="flex flex-wrap items-center gap-2 mb-4">
        <span class="tier-badge tier-VIP">★ VIP: ${vipCnt}</span>
        <span class="tier-badge tier-REPEAT">↻ Repeat: ${repCnt}</span>
        <span class="tier-badge tier-NEW">● New: ${newCnt}</span>
        <span class="text-[11px] text-[#6B7280] ml-2">VIP = ₹5,000+ spent • Repeat = 2+ orders</span>
      </div>
      <div class="bg-white rounded-2xl border border-[#F1F3F6] overflow-x-auto"><table class="w-full text-left text-xs">
        <thead class="bg-[#F8FAFC] text-[#6B7280] uppercase"><tr><th class="p-3">Customer</th><th class="p-3">Tier</th><th class="p-3">Email</th><th class="p-3">Phone</th><th class="p-3">Orders</th><th class="p-3">Total Spent</th><th class="p-3 text-right">Action</th></tr></thead>
        <tbody class="divide-y divide-[#F1F3F6]">
          ${customers.map(c => {
            const waMsg = encodeURIComponent(`Namaskar ${c.fullName}! Thank you for being a valued ${c.tier} customer of Umakant Bangle Store. Enjoy code BENGAL10 on your next order!`);
            return `<tr>
              <td class="p-3 font-bold">${escapeHtml(c.fullName)}</td>
              <td class="p-3"><span class="tier-badge tier-${c.tier}">${c.tier === 'VIP' ? '★ VIP' : c.tier === 'REPEAT' ? '↻ Repeat' : '● New'}</span></td>
              <td class="p-3">${escapeHtml(c.email)}</td>
              <td class="p-3">${escapeHtml(c.phone)}</td>
              <td class="p-3 font-semibold">${c.orderCount}</td>
              <td class="p-3 font-bold">${formatINR(c.totalSpent)}</td>
              <td class="p-3 text-right"><a href="https://wa.me/${escapeHtml(String(c.phone || '').replace(/\D/g, ''))}?text=${waMsg}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-full bg-[#25D366]/15 text-[#128C7E] text-[10px] font-bold hover:bg-[#25D366] hover:text-white transition">WhatsApp</a></td>
            </tr>`;
          }).join('')}
        </tbody></table></div>`;
  }

  function renderERPUsers(el, data) {
    el.innerHTML = `
      <div class="flex justify-end mb-4"><button id="btn-erp-new-user" type="button" class="px-4 py-2 rounded-full bg-baluchari text-white text-xs font-bold">+ Add Staff User</button></div>
      <div class="bg-white rounded-2xl border border-[#F1F3F6] overflow-x-auto mb-6"><table class="w-full text-left text-xs">
        <thead class="bg-[#F8FAFC] text-[#6B7280] uppercase"><tr><th class="p-3">Username</th><th class="p-3">Full Name</th><th class="p-3">Role</th><th class="p-3">PIN</th><th class="p-3">Status</th><th class="p-3"></th></tr></thead>
        <tbody class="divide-y divide-[#F1F3F6]">
          ${(data.users || []).map(u => `<tr><td class="p-3 font-bold">${escapeHtml(u.username)}</td><td class="p-3">${escapeHtml(u.fullName)}</td><td class="p-3"><span class="px-2 py-0.5 rounded-full bg-haldi/20 font-bold text-[10px]">${u.role}</span></td><td class="p-3">****</td><td class="p-3">${u.status}</td><td class="p-3 text-right"><button type="button" data-edit-usr="${u.userId}" class="text-baluchari font-bold">Edit</button></td></tr>`).join('')}
        </tbody></table></div>
      <h4 class="font-bold text-sm mb-2">Recent Audit Logs</h4>
      <div class="bg-white rounded-2xl border border-[#F1F3F6] p-3 max-h-64 overflow-y-auto text-[11px] space-y-1.5">
        ${(data.auditLogs || []).map(a => `<div class="border-b border-[#F3F4F6] pb-1"><strong>${escapeHtml(a.Action)}</strong> • ${escapeHtml(a.Username)} (${escapeHtml(a.Role)}) — ${escapeHtml(a.Details)}</div>`).join('')}
      </div>`;
    document.getElementById('btn-erp-new-user')?.addEventListener('click', () => {
      document.getElementById('form-erp-user').reset();
      document.getElementById('form-erp-user').userId.value = '';
      openModal('modal-erp-user');
    });
    el.querySelectorAll('[data-edit-usr]').forEach(btn => btn.addEventListener('click', () => {
      const u = data.users.find(x => x.userId === btn.dataset.editUsr);
      const f = document.getElementById('form-erp-user');
      ['userId', 'username', 'fullName', 'role', 'status'].forEach(k => { if (f.elements[k]) f.elements[k].value = u[k] || ''; });
      f.pin.value = '****';
      openModal('modal-erp-user');
    }));
  }

  function renderERPSettings(el, data) {
    const s = data.settings || {};
    el.innerHTML = `
      <form id="form-erp-settings" class="bg-white rounded-2xl p-6 border border-[#F1F3F6] space-y-3 max-w-2xl mb-6">
        <h4 class="font-bold text-base">Store Configuration</h4>
        <div class="grid sm:grid-cols-2 gap-3">
          <div class="sm:col-span-2"><label class="form-label">Store Name</label><input name="store_name" value="${escapeHtml(s.store_name || '')}" class="form-input" /></div>
          <div class="sm:col-span-2">
            <label class="form-label">Store Logo URL (Auto-syncs Header, Favicon, Splash, Install Card &amp; Invoice)</label>
            <div class="flex items-center gap-2.5">
              <img id="settings-logo-preview" src="${escapeHtml(s.logo_url || './icon-192.png')}" alt="Logo Preview" class="w-10 h-10 rounded-xl object-cover border border-[#E5E7EB] shrink-0 bg-[#F8FAFC]" onerror="this.src='./icon-192.png'" />
              <input name="logo_url" id="settings-logo-input" type="url" value="${escapeHtml(s.logo_url || '')}" placeholder="https://example.com/your-logo.png" class="form-input text-xs" />
            </div>
          </div>
          <div class="sm:col-span-2"><label class="form-label">Announcement Bar</label><input name="announcement_bar" value="${escapeHtml(s.announcement_bar || '')}" class="form-input" /></div>
          <div><label class="form-label">Tax Rate (%)</label><input name="tax_rate" type="number" value="${escapeHtml(s.tax_rate || 5)}" class="form-input" /></div>
          <div><label class="form-label">Free Shipping Above (₹)</label><input name="free_shipping_threshold" type="number" value="${escapeHtml(s.free_shipping_threshold || 999)}" class="form-input" /></div>
          <div><label class="form-label">Flat Shipping Fee (₹)</label><input name="flat_shipping_fee" type="number" value="${escapeHtml(s.flat_shipping_fee || 79)}" class="form-input" /></div>
          <div><label class="form-label">WhatsApp Number</label><input name="whatsapp_number" value="${escapeHtml(s.whatsapp_number || '')}" class="form-input" /></div>
          <div><label class="form-label">UPI ID</label><input name="upi_id" value="${escapeHtml(s.upi_id || '')}" class="form-input" /></div>
          <div><label class="form-label">Support Email</label><input name="support_email" value="${escapeHtml(s.support_email || '')}" class="form-input" /></div>
          <div class="sm:col-span-2"><label class="form-label">Store Address</label><input name="address" value="${escapeHtml(s.address || '')}" class="form-input" /></div>
        </div>
        <button type="submit" class="btn-checkout-pill px-6 py-2.5 rounded-full text-white text-xs font-bold">Save Settings</button>
      </form>

      <div class="bg-[#FFF8EE] border border-[#FDE2BA] rounded-2xl p-5 max-w-2xl flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 class="font-bold text-sm text-[#1F242D]">Initialize / Seed Demo Database</h4>
          <p class="text-xs text-[#6B7280]">Auto-creates all 9 Google Sheets tabs, 4 Hero Sliders, 12 Bengal Products, Coupons, Staff &amp; Demo Customer.</p>
        </div>
        <button id="btn-run-db-setup" type="button" class="px-4 py-2.5 rounded-full bg-baluchari text-white text-xs font-bold">Run Demo DB Setup</button>
      </div>`;

    document.getElementById('settings-logo-input')?.addEventListener('input', (e) => {
      const prev = document.getElementById('settings-logo-preview');
      if (prev) prev.src = e.target.value.trim() || './icon-192.png';
    });
    document.getElementById('form-erp-settings')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall('update_settings', { settings: Object.fromEntries(fd.entries()) });
      if (res.success) { showToast('Settings saved.', 'success'); loadStorefront(); }
    });
    document.getElementById('btn-run-db-setup')?.addEventListener('click', async () => {
      if (!confirm('Run database setup & seed demo data if sheets are empty?')) return;
      const res = await apiCall('setup');
      if (res.success) { showToast(res.message, 'success'); loadERPData(); loadStorefront(); }
      else showToast(res.error, 'error');
    });
  }

  /* ==========================================================================
     11. A4 ORDER INVOICE & PACKING SLIP PRINT RENDERER
     ========================================================================== */

  function printOrderDocument(order, mode = 'INVOICE') {
    const container = document.getElementById('print-order-invoice');
    const addr = order.address || {};
    const isPacking = mode === 'PACKING_SLIP';
    container.innerHTML = `
      <div style="font-family:'Plus Jakarta Sans',sans-serif;padding:20px;color:#111827">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1E3A5F;padding-bottom:12px;margin-bottom:18px">
          <div style="display:flex;align-items:center;gap:12px">
            ${state.settings.logo_url ? `<img src="${escapeHtml(state.settings.logo_url)}" alt="Logo" style="width:46px;height:46px;border-radius:10px;object-fit:cover;border:1px solid #E5E7EB" onerror="this.style.display='none'" />` : ''}
            <div>
              <h1 style="font-size:22px;margin:0;color:#B4232C">${escapeHtml(state.settings.store_name || 'Umakant Bangle Store')}</h1>
              <div style="font-size:11px;color:#4B5563">${escapeHtml(state.settings.address || 'Park Street, Kolkata, West Bengal 700016')}</div>
            </div>
          </div>
          <div style="text-align:right">
            <div style="font-size:14px;font-weight:800;color:#1E3A5F">${isPacking ? 'PACKING SLIP' : 'TAX INVOICE'}</div>
            <div style="font-size:12px">Order: <strong>${escapeHtml(order.orderNo)}</strong></div>
            <div style="font-size:11px">Date: ${escapeHtml(order.date)}</div>
          </div>
        </div>
        <div style="margin-bottom:16px;font-size:12px">
          <strong>Ship To:</strong> ${escapeHtml(addr.name || order.customerName)} (${escapeHtml(addr.phone || order.phone)})<br/>
          ${escapeHtml(addr.line1 || '')} ${escapeHtml(addr.line2 || '')}, ${escapeHtml(addr.city || '')}, ${escapeHtml(addr.state || '')} - ${escapeHtml(addr.pincode || '')}
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:18px">
          <thead><tr style="background:#EEF2F9;text-align:left"><th style="padding:8px;border:1px solid #D1D5DB">Product</th><th style="padding:8px;border:1px solid #D1D5DB">Color Variant</th><th style="padding:8px;border:1px solid #D1D5DB;text-align:center">Qty</th>${!isPacking ? '<th style="padding:8px;border:1px solid #D1D5DB;text-align:right">Unit Price</th><th style="padding:8px;border:1px solid #D1D5DB;text-align:right">Total</th>' : ''}</tr></thead>
          <tbody>
            ${(order.items || []).map(i => `<tr>
              <td style="padding:8px;border:1px solid #E5E7EB">${escapeHtml(i.name)}</td>
              <td style="padding:8px;border:1px solid #E5E7EB"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${escapeHtml(i.colorHex)};border:1px solid #999;margin-right:6px"></span>${escapeHtml(i.colorName)}</td>
              <td style="padding:8px;border:1px solid #E5E7EB;text-align:center">${i.qty}</td>
              ${!isPacking ? `<td style="padding:8px;border:1px solid #E5E7EB;text-align:right">${formatINR(i.unitPrice)}</td><td style="padding:8px;border:1px solid #E5E7EB;text-align:right">${formatINR(i.lineTotal)}</td>` : ''}
            </tr>`).join('')}
          </tbody>
        </table>
        ${!isPacking ? `<div style="margin-left:auto;max-width:260px;font-size:12px;line-height:1.8">
          <div style="display:flex;justify-content:space-between"><span>Subtotal:</span><span>${formatINR(order.subtotal)}</span></div>
          ${order.discountAmount > 0 ? `<div style="display:flex;justify-content:space-between"><span>Discount (${escapeHtml(order.couponCode)}):</span><span>-${formatINR(order.discountAmount)}</span></div>` : ''}
          <div style="display:flex;justify-content:space-between"><span>Shipping:</span><span>${formatINR(order.shippingFee)}</span></div>
          <div style="display:flex;justify-content:space-between"><span>GST:</span><span>${formatINR(order.taxAmount)}</span></div>
          <div style="display:flex;justify-content:space-between;font-weight:800;font-size:14px;border-top:2px solid #1E3A5F;padding-top:4px"><span>Grand Total:</span><span>${formatINR(order.grandTotal)}</span></div>
        </div>` : `<div style="font-size:11px;color:#4B5563">Pack exact color variant shown above. Notes: ${escapeHtml(order.notes || 'None')}</div>`}
        <div style="margin-top:32px;text-align:center;font-size:10px;color:#6B7280;border-top:1px solid #E5E7EB;padding-top:8px">Thank you for shopping at ${escapeHtml(state.settings.store_name || 'Umakant Bangle Store')} • Authentic Bengal Crafts &amp; Flavours</div>
      </div>`;
    container.classList.add('active-print');
    window.print();
    setTimeout(() => container.classList.remove('active-print'), 500);
  }

  /* ==========================================================================
     12. VIEW SWITCHING, MODALS, DRAWERS & EVENT BINDINGS
     ========================================================================== */

  function switchTopView(view) {
    ['view-storefront', 'view-account', 'view-erp'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
    document.getElementById(`view-${view}`)?.classList.remove('hidden');
    document.getElementById('right-panel')?.classList.toggle('lg:hidden', view === 'erp');
    document.querySelectorAll('.rail-btn').forEach(b => b.classList.remove('active'));
    if (view === 'storefront') document.getElementById('rail-home')?.classList.add('active');
    if (view === 'account') document.getElementById('rail-orders')?.classList.add('active');
    if (view === 'erp') document.getElementById('rail-staff')?.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncBodyScrollLock() {
    const anyOpen = document.querySelectorAll('.modal-overlay:not(.hidden), .drawer-overlay:not(.hidden)').length > 0;
    document.body.style.overflow = anyOpen ? 'hidden' : '';
  }

  function openModal(id) { document.getElementById(id)?.classList.remove('hidden'); syncBodyScrollLock(); }
  function closeModal(id) { document.getElementById(id)?.classList.add('hidden'); syncBodyScrollLock(); }
  function openDrawer(id) { document.getElementById(id)?.classList.remove('hidden'); syncBodyScrollLock(); }
  function closeDrawer(id) { document.getElementById(id)?.classList.add('hidden'); syncBodyScrollLock(); }

  function bindEvents() {
    // Left rail & top navigation
    document.getElementById('rail-home')?.addEventListener('click', () => switchTopView('storefront'));
    document.getElementById('rail-catalog')?.addEventListener('click', () => { switchTopView('storefront'); setCategoryFilter('All'); });
    document.getElementById('rail-orders')?.addEventListener('click', () => openCustomerPortal('orders'));
    document.getElementById('rail-wallet')?.addEventListener('click', () => openCustomerPortal('addresses'));
    document.getElementById('rail-wishlist')?.addEventListener('click', () => openCustomerPortal('wishlist'));
    document.getElementById('rail-staff')?.addEventListener('click', openERPPortal);
    document.getElementById('rail-logout')?.addEventListener('click', () => {
      if (state.role === 'GUEST') openModal('modal-customer-auth');
      else { apiCall('logout'); clearAuth(); switchTopView('storefront'); showToast('Signed out.', 'info'); }
    });

    // Header / Footer / Mobile actions
    document.getElementById('btn-header-wishlist')?.addEventListener('click', () => openCustomerPortal('wishlist'));
    document.getElementById('btn-customer-auth')?.addEventListener('click', () => {
      if (state.role === 'CUSTOMER') openCustomerPortal('orders');
      else if (['ADMIN', 'MANAGER', 'STAFF'].includes(state.role)) openERPPortal();
      else openModal('modal-customer-auth');
    });
    document.getElementById('btn-mobile-account-top')?.addEventListener('click', () => openCustomerPortal('orders'));
    document.getElementById('btn-mobile-account')?.addEventListener('click', () => { closeDrawer('mobile-drawer'); openCustomerPortal('orders'); });
    document.getElementById('btn-footer-account')?.addEventListener('click', () => openCustomerPortal('orders'));
    document.getElementById('btn-staff-portal')?.addEventListener('click', openERPPortal);
    document.getElementById('btn-footer-staff')?.addEventListener('click', openERPPortal);
    document.getElementById('btn-mobile-staff')?.addEventListener('click', () => { closeDrawer('mobile-drawer'); openERPPortal(); });
    document.getElementById('btn-mobile-menu')?.addEventListener('click', () => openDrawer('mobile-drawer'));
    document.getElementById('btn-open-cart-mobile')?.addEventListener('click', () => openDrawer('cart-drawer'));
    document.querySelectorAll('[data-close-mobile-drawer]').forEach(b => b.addEventListener('click', () => closeDrawer('mobile-drawer')));
    document.querySelectorAll('[data-close-cart]').forEach(b => b.addEventListener('click', () => closeDrawer('cart-drawer')));
    document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.closeModal)));

    // Global Escape key handler to close open modals & drawers
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.modal-overlay:not(.hidden), .drawer-overlay:not(.hidden)').forEach(el => {
        el.classList.add('hidden');
      });
      syncBodyScrollLock();
    });

    // Native-App Mobile Bottom Navigation
    document.querySelectorAll('[data-mbn]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-mbn]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.mbn;
        if (target === 'home') { switchTopView('storefront'); }
        else if (target === 'cats') { switchTopView('storefront'); document.getElementById('category-pills')?.scrollIntoView({ behavior: 'smooth' }); }
        else if (target === 'set') { openSetBuilder(); }
        else if (target === 'orders') { openCustomerPortal('orders'); }
        else if (target === 'cart') { openDrawer('cart-drawer'); }
      });
    });

    // Category tiles & quick links
    document.querySelectorAll('#category-pills .cat-tile').forEach(btn => btn.addEventListener('click', () => setCategoryFilter(btn.dataset.cat)));
    document.getElementById('btn-view-all-cats')?.addEventListener('click', () => setCategoryFilter('All'));
    document.querySelectorAll('[data-quick-cat]').forEach(btn => btn.addEventListener('click', () => {
      closeDrawer('mobile-drawer');
      switchTopView('storefront');
      setCategoryFilter(btn.dataset.quickCat);
    }));

    // Search & Sort
    document.getElementById('store-search')?.addEventListener('input', (e) => { state.filters.search = e.target.value; renderProductsGrid(); });
    document.getElementById('sort-select')?.addEventListener('change', (e) => { state.filters.sort = e.target.value; renderProductsGrid(); });
    document.getElementById('btn-reset-filters')?.addEventListener('click', () => {
      state.filters = { search: '', category: 'All', color: 'All', sort: 'featured' };
      document.getElementById('store-search').value = '';
      renderColorFilterChips();
      setCategoryFilter('All');
    });

    // Hero Slider Controls & Touch Swipe
    const hero = document.getElementById('hero-slider');
    document.getElementById('hero-prev')?.addEventListener('click', () => goToHeroSlide(state.heroIndex - 1));
    document.getElementById('hero-next')?.addEventListener('click', () => goToHeroSlide(state.heroIndex + 1));
    hero?.addEventListener('mouseenter', () => { state.heroPaused = true; });
    hero?.addEventListener('mouseleave', () => { state.heroPaused = false; });
    let touchStartX = 0;
    hero?.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    hero?.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 40) goToHeroSlide(state.heroIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });

    // Wallet Card Quick Promo & Cart Buttons
    document.getElementById('wallet-card-trigger')?.addEventListener('click', () => {
      if (state.cart.length && !state.appliedCoupon) applyCouponCode('BENGAL10');
      else startCheckoutFlow();
    });
    document.getElementById('btn-right-clear-cart')?.addEventListener('click', () => {
      if (state.cart.length && confirm('Clear all items from cart?')) { state.cart = []; saveCart(); }
    });
    document.getElementById('btn-desktop-apply-coupon')?.addEventListener('click', () => applyCouponCode(document.getElementById('desktop-coupon-input').value));
    document.getElementById('btn-apply-coupon')?.addEventListener('click', () => applyCouponCode(document.getElementById('cart-coupon-input').value));
    document.getElementById('btn-desktop-checkout')?.addEventListener('click', startCheckoutFlow);
    document.getElementById('btn-proceed-checkout')?.addEventListener('click', startCheckoutFlow);

    // Quick View Qty & Actions
    document.getElementById('qv-qty-dec')?.addEventListener('click', () => { state.quickView.qty = Math.max(1, state.quickView.qty - 1); renderQuickView(); });
    document.getElementById('qv-qty-inc')?.addEventListener('click', () => { state.quickView.qty += 1; renderQuickView(); });
    document.getElementById('qv-add-cart')?.addEventListener('click', () => {
      const p = state.products.find(x => x.productId === state.quickView.productId);
      const v = (p?.variants || []).find(x => x.colorName === state.quickView.colorName) || getActiveVariant(p);
      if (p) addToCart(p, v, state.quickView.qty, isBangleSizedProduct(p) ? (state.quickView.size || '2-6') : '');
      closeModal('modal-quickview');
    });
    document.getElementById('btn-open-size-guide')?.addEventListener('click', () => {
      syncRingVisualizer(state.quickView.size || '2-6');
      openModal('modal-size-guide');
    });
    document.getElementById('btn-qv-poster')?.addEventListener('click', openStatusPosterModal);
    document.getElementById('btn-poster-download')?.addEventListener('click', downloadStatusPoster);
    document.getElementById('btn-poster-share')?.addEventListener('click', shareStatusPoster);
    document.querySelectorAll('[data-ruler-size]').forEach(btn => {
      btn.addEventListener('click', () => syncRingVisualizer(btn.dataset.rulerSize));
    });
    document.getElementById('ruler-cal-slider')?.addEventListener('input', (e) => {
      localStorage.setItem('bb_ruler_cal', e.target.value);
      syncRingVisualizer(rulerState.size);
    });
    document.getElementById('btn-apply-ruler-size')?.addEventListener('click', () => {
      state.quickView.size = rulerState.size;
      closeModal('modal-size-guide');
      if (state.quickView.productId) renderQuickView();
      showToast(`Selected Bangle Size ${rulerState.size}`, 'success');
    });
    document.getElementById('btn-open-set-builder')?.addEventListener('click', openSetBuilder);
    document.getElementById('btn-sb-add-set')?.addEventListener('click', addBuiltSetToCart);
    document.getElementById('banner-product-picker')?.addEventListener('change', (e) => {
      const list = (state.erp.data && state.erp.data.products) ? state.erp.data.products : state.products;
      const p = list.find(x => x.productId === e.target.value);
      if (p) fillBannerFormFromProduct(p);
    });
    document.getElementById('btn-download-csv-template')?.addEventListener('click', downloadProductCsvTemplate);
    document.getElementById('input-bulk-csv-file')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('input-bulk-csv-text').value = String(reader.result || '');
        previewBulkImportCsv();
      };
      reader.readAsText(file);
    });
    document.getElementById('btn-parse-bulk-csv')?.addEventListener('click', previewBulkImportCsv);
    document.getElementById('btn-confirm-bulk-import')?.addEventListener('click', submitBulkImportProducts);
    document.getElementById('qv-wishlist-btn')?.addEventListener('click', () => toggleWishlist(state.quickView.productId));

    // Checkout form, UPI QR toggle & confirmation
    document.getElementById('checkout-form')?.addEventListener('submit', submitOrder);
    document.querySelector('#checkout-form select[name="paymentMode"]')?.addEventListener('change', updateUpiQRBox);
    document.getElementById('btn-copy-upi')?.addEventListener('click', () => {
      const id = document.getElementById('upi-qr-id')?.textContent || '';
      if (navigator.clipboard && id) navigator.clipboard.writeText(id);
      showToast('UPI ID copied: ' + id, 'success');
    });
    document.getElementById('btn-conf-print')?.addEventListener('click', () => state.lastOrder && printOrderDocument(state.lastOrder, 'INVOICE'));
    document.getElementById('btn-conf-done')?.addEventListener('click', () => closeModal('modal-checkout'));

    // Customer Auth Modal Tabs & Forms
    document.querySelectorAll('.cust-auth-tab').forEach(tab => tab.addEventListener('click', () => {
      document.querySelectorAll('.cust-auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const isLogin = tab.dataset.authMode === 'login';
      document.getElementById('form-customer-login').classList.toggle('hidden', !isLogin);
      document.getElementById('form-customer-register').classList.toggle('hidden', isLogin);
    }));

    document.getElementById('form-customer-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall('customer_login', Object.fromEntries(fd.entries()));
      if (!res.success) { showToast(res.error, 'error'); return; }
      persistAuth(res.token, 'CUSTOMER', res.customer);
      state.customerAccount.customer = res.customer;
      closeModal('modal-customer-auth');
      showToast(`Welcome back, ${res.customer.fullName}!`, 'success');
      if (state.pendingCheckoutAfterLogin) { state.pendingCheckoutAfterLogin = false; await loadCustomerAccount(); startCheckoutFlow(); }
    });

    document.getElementById('form-customer-register')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall('customer_register', Object.fromEntries(fd.entries()));
      if (!res.success) { showToast(res.error, 'error'); return; }
      persistAuth(res.token, 'CUSTOMER', res.customer);
      state.customerAccount.customer = res.customer;
      closeModal('modal-customer-auth');
      showToast('Account created!', 'success');
      if (state.pendingCheckoutAfterLogin) { state.pendingCheckoutAfterLogin = false; startCheckoutFlow(); }
    });

    // Account Portal controls
    document.getElementById('btn-account-back')?.addEventListener('click', () => switchTopView('storefront'));
    document.getElementById('btn-account-refresh')?.addEventListener('click', loadCustomerAccount);
    document.getElementById('btn-customer-logout')?.addEventListener('click', () => { apiCall('logout'); clearAuth(); switchTopView('storefront'); });
    document.querySelectorAll('.acct-tab-btn').forEach(b => b.addEventListener('click', () => setAccountTab(b.dataset.acctTab)));

    // Staff Auth & API URL Config
    document.getElementById('input-api-url').value = state.apiUrl;
    document.getElementById('btn-save-api-url')?.addEventListener('click', () => {
      const val = document.getElementById('input-api-url').value.trim();
      state.apiUrl = val;
      localStorage.setItem(STORAGE.API_URL, val);
      showToast(val ? 'Apps Script API URL saved! Reloading...' : 'Switched to local Demo Mode.', 'success');
      loadStorefront();
    });
    document.getElementById('btn-clear-api-url')?.addEventListener('click', () => {
      state.apiUrl = '';
      localStorage.removeItem(STORAGE.API_URL);
      document.getElementById('input-api-url').value = '';
      showToast('Switched to local Demo Mode.', 'info');
      loadStorefront();
    });

    document.getElementById('form-staff-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall('staff_login', Object.fromEntries(fd.entries()));
      if (!res.success) { showToast(res.error, 'error'); return; }
      persistAuth(res.token, res.role, res.user);
      closeModal('modal-staff-auth');
      showToast(`Signed in as ${res.role}`, 'success');
      openERPPortal();
    });

    // ERP Shell Navigation & Forms
    document.getElementById('btn-erp-storefront')?.addEventListener('click', () => switchTopView('storefront'));
    document.getElementById('btn-erp-refresh')?.addEventListener('click', loadERPData);
    document.getElementById('btn-erp-logout')?.addEventListener('click', () => { apiCall('logout'); clearAuth(); switchTopView('storefront'); });
    document.querySelectorAll('[data-erp-view]').forEach(b => b.addEventListener('click', () => renderERPView(b.dataset.erpView)));

    document.getElementById('btn-add-variant-row')?.addEventListener('click', () => addVariantBuilderRow({ colorName: '', hex: '#B4232C', imageURL: '', stock: 5, price: '' }));
    document.getElementById('form-erp-product')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target;
      const variants = Array.from(document.querySelectorAll('#variant-builder-rows .variant-row')).map(r => ({
        colorName: r.querySelector('.var-name').value.trim(),
        hex: r.querySelector('.var-hex').value,
        imageURL: r.querySelector('.var-img').value.trim(),
        stock: Number(r.querySelector('.var-stock').value || 0),
        price: r.querySelector('.var-price').value ? Number(r.querySelector('.var-price').value) : Number(f.price.value || 0)
      })).filter(v => v.colorName);

      const product = {
        productId: f.productId.value, name: f.name.value.trim(), category: f.category.value, sku: f.sku.value.trim(),
        price: Number(f.price.value || 0), comparePrice: Number(f.comparePrice.value || 0),
        costPrice: f.costPrice && f.costPrice.value !== '' ? Number(f.costPrice.value) : undefined,
        unit: f.unit.value.trim(), badge: f.badge.value.trim(), imageURL: f.imageURL.value.trim(),
        shortDesc: f.shortDesc.value.trim(), description: f.description.value.trim(),
        featured: f.featured.checked, status: f.status.value, variants
      };
      const res = await apiCall('save_product', { product });
      if (res.success) { showToast('Product & color variants saved!', 'success'); closeModal('modal-erp-product'); loadERPData(); loadStorefront(); }
      else showToast(res.error, 'error');
    });

    document.getElementById('form-erp-banner')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall('save_banner', { banner: Object.fromEntries(fd.entries()) });
      if (res.success) { showToast('Banner saved.', 'success'); closeModal('modal-erp-banner'); loadERPData(); loadStorefront(); }
    });

    document.getElementById('form-erp-coupon')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall('save_coupon', { coupon: Object.fromEntries(fd.entries()) });
      if (res.success) { showToast('Coupon saved.', 'success'); closeModal('modal-erp-coupon'); loadERPData(); }
    });

    document.getElementById('form-erp-user')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const userObj = Object.fromEntries(fd.entries());
      const res = await apiCall('save_user', { user: userObj });
      if (res.success) {
        showToast('User saved.', 'success');
        if (state.user && (userObj.userId === state.user.userId || userObj.username === state.user.username)) {
          state.user = { ...state.user, fullName: userObj.fullName || state.user.fullName, username: userObj.username || state.user.username };
          localStorage.setItem(STORAGE.USER, JSON.stringify(state.user));
          const fullEl = document.getElementById('erp-user-fullname');
          if (fullEl) fullEl.textContent = state.user.fullName;
          syncAuthUI();
        }
        closeModal('modal-erp-user');
        loadERPData();
      }
      else showToast(res.error, 'error');
    });
  }

  /* ==========================================================================
     12B. BRIDAL / FESTIVE BANGLE SET BUILDER (AUTO 10–15% COMBO DISCOUNT)
     ========================================================================== */

  const SET_SLOT_LABELS = [
    { title: 'Slot 1 • Chudi / Primary Set', hint: 'Choose your main base set' },
    { title: 'Slot 2 • Kangan / Accent Pair', hint: 'Pair with a contrasting shine' },
    { title: 'Slot 3 • Shakha / Pola / Add-on', hint: 'Complete bridal trio for 15% OFF' }
  ];

  function openSetBuilder() {
    if (!state.products.length) { showToast('Products are loading, please retry.', 'info'); return; }
    if (!Array.isArray(state.setBuilder) || state.setBuilder.length !== 3) {
      state.setBuilder = [null, null, null];
    }
    renderSetBuilder();
    openModal('modal-set-builder');
  }

  function renderSetBuilder() {
    const wrap = document.getElementById('set-builder-slots');
    if (!wrap) return;

    const inStockProducts = state.products.filter(p => (p.variants || []).some(v => Number(v.stock) > 0) || Number(p.stock) > 0);

    wrap.innerHTML = SET_SLOT_LABELS.map((meta, idx) => {
      const sel = state.setBuilder[idx];
      const product = sel ? inStockProducts.find(p => p.productId === sel.productId) : null;
      const variants = product ? (product.variants || []) : [];
      const activeVar = product ? (variants.find(v => v.colorName === sel.colorName) || variants[0]) : null;
      const price = product && activeVar ? Number(activeVar.price || product.price) : 0;

      return `
        <div class="set-slot-card ${product ? 'is-filled' : ''}">
          <div>
            <div class="text-xs font-extrabold text-[#1F242D]">${meta.title}</div>
            <div class="text-[10px] text-[#6B7280]">${meta.hint}</div>
          </div>

          <select data-sb-prod="${idx}" class="form-input text-xs py-2">
            <option value="">— Select item —</option>
            ${inStockProducts.map(p => `<option value="${escapeHtml(p.productId)}" ${sel?.productId === p.productId ? 'selected' : ''}>${escapeHtml(p.name)} (${formatINR(p.price)})</option>`).join('')}
          </select>

          ${product && activeVar ? `
            <div class="flex items-center gap-2.5 bg-[#F8FAFC] p-2 rounded-xl border border-[#F1F3F6]">
              <img src="${escapeHtml(activeVar.imageURL || getBengalFallbackSVG(product.name, product.category, activeVar.hex, activeVar.colorName))}"
                class="w-12 h-12 rounded-lg object-cover shrink-0"
                onerror="window.__bbFallback(this, '${escapeHtml(product.name)}', '${escapeHtml(product.category)}', '${escapeHtml(activeVar.hex)}', '${escapeHtml(activeVar.colorName)}')" />
              <div class="min-w-0 text-[11px]">
                <div class="font-bold truncate">${escapeHtml(product.name)}</div>
                <div class="text-accent font-extrabold">${formatINR(price)}</div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <select data-sb-color="${idx}" class="form-input text-[11px] py-1.5">
                ${variants.filter(v => Number(v.stock) > 0).map(v => `<option value="${escapeHtml(v.colorName)}" ${activeVar.colorName === v.colorName ? 'selected' : ''}>${escapeHtml(v.colorName)}</option>`).join('')}
              </select>
              <select data-sb-size="${idx}" class="form-input text-[11px] py-1.5">
                ${BANGLE_SIZES.map(sz => `<option value="${sz}" ${(sel.size || '2-6') === sz ? 'selected' : ''}>Size ${sz}</option>`).join('')}
              </select>
            </div>
          ` : `<div class="py-6 text-center text-[11px] text-[#9CA3AF]">Empty slot</div>`}
        </div>`;
    }).join('');

    wrap.querySelectorAll('[data-sb-prod]').forEach(selEl => {
      selEl.addEventListener('change', () => {
        const idx = Number(selEl.dataset.sbProd);
        const pid = selEl.value;
        if (!pid) { state.setBuilder[idx] = null; }
        else {
          const p = state.products.find(x => x.productId === pid);
          const firstVar = (p?.variants || []).find(v => Number(v.stock) > 0) || p?.variants?.[0];
          state.setBuilder[idx] = { productId: pid, colorName: firstVar?.colorName || 'Standard', size: '2-6' };
        }
        renderSetBuilder();
      });
    });

    wrap.querySelectorAll('[data-sb-color]').forEach(selEl => {
      selEl.addEventListener('change', () => {
        const idx = Number(selEl.dataset.sbColor);
        if (state.setBuilder[idx]) state.setBuilder[idx].colorName = selEl.value;
        renderSetBuilder();
      });
    });

    wrap.querySelectorAll('[data-sb-size]').forEach(selEl => {
      selEl.addEventListener('change', () => {
        const idx = Number(selEl.dataset.sbSize);
        if (state.setBuilder[idx]) state.setBuilder[idx].size = selEl.value;
      });
    });

    // Live combo summary (2 items = 10% OFF, 3 items = 15% OFF)
    const filled = state.setBuilder.filter(Boolean);
    const subtotal = filled.reduce((sum, sel) => {
      const p = state.products.find(x => x.productId === sel.productId);
      const v = p?.variants?.find(x => x.colorName === sel.colorName) || p?.variants?.[0];
      return sum + Number(v?.price || p?.price || 0);
    }, 0);
    const discPct = filled.length >= 3 ? 15 : filled.length === 2 ? 10 : 0;
    const savings = Math.round((subtotal * discPct) / 100);
    const total = subtotal - savings;

    document.getElementById('sb-summary-count').textContent = `${filled.length} of 3 slots selected`;
    document.getElementById('sb-subtotal').textContent = formatINR(subtotal);
    document.getElementById('sb-disc-pct').textContent = `${discPct}%`;
    document.getElementById('sb-savings').textContent = `-${formatINR(savings)}`;
    document.getElementById('sb-total').textContent = formatINR(total);
    document.getElementById('btn-sb-add-set').disabled = filled.length < 2;
  }

  function addBuiltSetToCart() {
    const filled = (state.setBuilder || []).filter(Boolean);
    if (filled.length < 2) { showToast('Please select at least 2 items to build a set.', 'error'); return; }

    let added = 0;
    let subtotal = 0;
    filled.forEach(sel => {
      const p = state.products.find(x => x.productId === sel.productId);
      const v = p?.variants?.find(x => x.colorName === sel.colorName) || getActiveVariant(p);
      if (p && v && getVariantSizeStock(v, sel.size || '2-6') > 0) {
        addToCart(p, v, 1, sel.size || '2-6');
        subtotal += Number(v.price || p.price || 0);
        added++;
      }
    });

    if (added >= 2) {
      const discPct = added >= 3 ? 15 : 10;
      const savings = Math.round((subtotal * discPct) / 100);
      state.appliedCoupon = { code: `COMBO${discPct}`, discount: savings };
      localStorage.setItem(STORAGE.COUPON, JSON.stringify(state.appliedCoupon));
      renderAllCarts();
      showToast(`Bridal Set added! ${discPct}% Combo discount (-${formatINR(savings)}) applied!`, 'success');
    }

    state.setBuilder = [null, null, null];
    closeModal('modal-set-builder');
    if (window.innerWidth < 1024) openDrawer('cart-drawer');
  }

  /* ==========================================================================
     12C. ON-SCREEN BANGLE RING SIZE VISUALIZER & STATUS POSTER GENERATOR
     ========================================================================== */

  const BANGLE_MM_MAP = { '2-2': 54.0, '2-4': 57.2, '2-6': 60.3, '2-8': 63.5, '2-10': 66.7 };
  const rulerState = { size: '2-6' };

  function syncRingVisualizer(size) {
    const valid = BANGLE_MM_MAP[size] ? size : '2-6';
    rulerState.size = valid;
    const baseMm = BANGLE_MM_MAP[valid];
    const slider = document.getElementById('ruler-cal-slider');
    const savedCal = Number(localStorage.getItem('bb_ruler_cal') || 100);
    if (slider && document.activeElement !== slider) slider.value = savedCal;
    const scale = (Number(slider ? slider.value : savedCal) || 100) / 100;

    const ring = document.getElementById('bangle-ring-circle');
    if (ring) {
      ring.style.width = `${(baseMm * scale).toFixed(1)}mm`;
      ring.style.height = `${(baseMm * scale).toFixed(1)}mm`;
    }
    const cardRef = document.getElementById('ruler-card-ref');
    if (cardRef) {
      cardRef.style.width = `${(85.6 * scale).toFixed(1)}mm`;
    }
    const calLbl = document.getElementById('ruler-cal-val');
    if (calLbl) calLbl.textContent = `${Math.round(scale * 100)}%`;
    const sizeRead = document.getElementById('ring-size-readout');
    if (sizeRead) sizeRead.textContent = valid;
    const mmRead = document.getElementById('ring-mm-readout');
    if (mmRead) mmRead.textContent = `${baseMm.toFixed(1)} mm`;
    const applyBtn = document.getElementById('btn-apply-ruler-size');
    if (applyBtn) applyBtn.textContent = `Use Size ${valid}`;

    document.querySelectorAll('[data-ruler-size]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.rulerSize === valid);
    });
  }

  function loadCanvasImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = src;
    });
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 2) {
    const words = String(text || '').split(' ');
    let line = '';
    let lineIdx = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y + lineIdx * lineHeight);
        line = words[i];
        lineIdx++;
        if (lineIdx >= maxLines - 1) break;
      } else {
        line = test;
      }
    }
    if (lineIdx < maxLines) ctx.fillText(line, x, y + lineIdx * lineHeight);
    return y + (lineIdx + 1) * lineHeight;
  }

  async function openStatusPosterModal() {
    const p = state.products.find(x => x.productId === state.quickView.productId);
    if (!p) return;
    const v = (p.variants || []).find(sw => sw.colorName === state.quickView.colorName) || getActiveVariant(p);
    openModal('modal-poster-preview');
    await generateStatusPoster(p, v, isBangleSizedProduct(p) ? (state.quickView.size || '2-6') : '');
  }

  async function generateStatusPoster(p, v, sizeLabel) {
    const canvas = document.getElementById('poster-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 1080, H = 1920;
    const storeName = state.settings.store_name || 'Umakant Bangle Store';
    const waNum = state.settings.whatsapp_number || '919876543210';
    const price = Number(v.price || p.price);
    const compare = Number(p.comparePrice || 0);
    const discPct = compare > price ? Math.round(((compare - price) / compare) * 100) : 0;

    // 1. Luxury warm ivory-to-gold gradient canvas
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#FFFDF9');
    grad.addColorStop(0.55, '#FFF5E6');
    grad.addColorStop(1, '#FCE7CC');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative alpana rings
    ctx.strokeStyle = 'rgba(245, 140, 10, 0.14)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(980, 140, 260, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(100, 1780, 290, 0, Math.PI * 2); ctx.stroke();

    // 2. Top Brand Header Pill
    drawRoundedRect(ctx, 110, 110, 860, 130, 65);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(15, 23, 42, 0.08)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 12;
    ctx.fill();
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

    // Brand Monogram Circle
    ctx.fillStyle = '#F58C0A';
    ctx.beginPath(); ctx.arc(185, 175, 42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(storeName.slice(0, 1).toUpperCase(), 185, 177);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1F242D';
    ctx.font = '800 40px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(storeName, 250, 163);
    ctx.fillStyle = '#B4232C';
    ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('AUTHENTIC BANGLE & HERITAGE COLLECTION', 250, 200);

    // 3. Large Rounded Product Image Card
    const imgX = 95, imgY = 300, imgW = 890, imgH = 890;
    ctx.save();
    drawRoundedRect(ctx, imgX - 14, imgY - 14, imgW + 28, imgH + 28, 56);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(30, 58, 95, 0.14)'; ctx.shadowBlur = 46; ctx.shadowOffsetY = 20;
    ctx.fill();
    ctx.restore();

    let drawnImg = null;
    try {
      if (v.imageURL) drawnImg = await loadCanvasImage(v.imageURL);
    } catch {
      drawnImg = null;
    }
    if (!drawnImg) {
      drawnImg = await loadCanvasImage(getBengalFallbackSVG(p.name, p.category, v.hex, v.colorName));
    }

    ctx.save();
    drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 44);
    ctx.clip();
    const scale = Math.max(imgW / drawnImg.width, imgH / drawnImg.height);
    const dw = drawnImg.width * scale;
    const dh = drawnImg.height * scale;
    ctx.drawImage(drawnImg, imgX + (imgW - dw) / 2, imgY + (imgH - dh) / 4, dw, dh);
    ctx.restore();

    // Discount Badge over image
    if (discPct > 0) {
      drawRoundedRect(ctx, imgX + 34, imgY + 34, 190, 68, 34);
      ctx.fillStyle = '#B4232C';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 32px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${discPct}% OFF`, imgX + 129, imgY + 70);
    }

    // 4. Shade & Size Chips
    let chipX = 110;
    const chipY = 1265;
    drawRoundedRect(ctx, chipX, chipY, 340, 66, 33);
    ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.fillStyle = v.hex || '#B4232C';
    ctx.beginPath(); ctx.arc(chipX + 38, chipY + 33, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#1F242D'; ctx.textAlign = 'left';
    ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(v.colorName.slice(0, 16), chipX + 70, chipY + 35);

    if (sizeLabel) {
      drawRoundedRect(ctx, 470, chipY, 220, 66, 33);
      ctx.fillStyle = '#1E3A5F'; ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center';
      ctx.font = '800 28px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`Size ${sizeLabel}`, 580, chipY + 35);
    }

    // 5. Product Name & Pricing
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1F242D';
    ctx.font = '800 58px "Plus Jakarta Sans", system-ui, sans-serif';
    const nextY = wrapCanvasText(ctx, p.name, 110, 1410, 860, 70, 2);

    ctx.fillStyle = '#F58C0A';
    ctx.font = '800 72px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`₹${price.toLocaleString('en-IN')}`, 110, nextY + 55);
    if (compare > price) {
      const priceWidth = ctx.measureText(`₹${price.toLocaleString('en-IN')}`).width;
      ctx.fillStyle = '#9CA3AF';
      ctx.font = '600 40px "Plus Jakarta Sans", system-ui, sans-serif';
      const mrpText = `₹${compare.toLocaleString('en-IN')}`;
      ctx.fillText(mrpText, 136 + priceWidth, nextY + 50);
      const mrpW = ctx.measureText(mrpText).width;
      ctx.strokeStyle = '#9CA3AF'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(134 + priceWidth, nextY + 50); ctx.lineTo(140 + priceWidth + mrpW, nextY + 50); ctx.stroke();
    }

    // 6. Footer WhatsApp CTA Pill
    drawRoundedRect(ctx, 110, 1690, 860, 128, 64);
    ctx.fillStyle = '#1E3A5F'; ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center';
    ctx.font = '800 36px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`Order on WhatsApp: +${waNum}`, W / 2, 1742);
    ctx.fillStyle = '#FDE68A';
    ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('DM or Tap Link • Pan-India Delivery • UPI & COD', W / 2, 1784);
  }

  function downloadStatusPoster() {
    const canvas = document.getElementById('poster-canvas');
    if (!canvas) return;
    try {
      const link = document.createElement('a');
      const p = state.products.find(x => x.productId === state.quickView.productId);
      const slug = (p?.name || 'umakant-bangle').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      link.download = `${slug}-story-poster.png`;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Story/Status poster downloaded!', 'success');
    } catch {
      showToast('Could not export poster image.', 'error');
    }
  }

  async function shareStatusPoster() {
    const canvas = document.getElementById('poster-canvas');
    if (!canvas) return;
    canvas.toBlob(async (blob) => {
      if (!blob) { downloadStatusPoster(); return; }
      const file = new File([blob], 'umakant-bangle-status.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: state.settings.store_name || 'Umakant Bangle Store',
            text: 'Check out this design at Umakant Bangle Store!'
          });
          return;
        } catch {}
      }
      downloadStatusPoster();
    }, 'image/png');
  }

  /* ==========================================================================
     12D. BULK CSV PRODUCT IMPORT & HERO SLIDER PRODUCT PICKER
     ========================================================================== */

  let parsedBulkProducts = [];

  function populateBannerProductPicker() {
    const sel = document.getElementById('banner-product-picker');
    if (!sel) return;
    const list = (state.erp.data && state.erp.data.products) ? state.erp.data.products : state.products;
    sel.innerHTML = `<option value="">— Choose a product to auto-fill banner —</option>` +
      list.map(p => `<option value="${escapeHtml(p.productId)}">${escapeHtml(p.name)} (${escapeHtml(p.category)} • ${formatINR(p.price)})</option>`).join('');
  }

  function fillBannerFormFromProduct(p) {
    if (!p) return;
    const f = document.getElementById('form-erp-banner');
    if (!f) return;
    const firstVar = (p.variants || [])[0] || {};
    f.title.value = p.name || '';
    f.subtitle.value = p.shortDesc || p.description || '';
    f.badgeText.value = p.badge || 'Featured Collection';
    f.ctaText.value = `Shop ${p.category || 'Now'}`;
    if (f.targetCategory) {
      const exists = Array.from(f.targetCategory.options).some(o => o.value === p.category);
      if (!exists && p.category) {
        const opt = document.createElement('option');
        opt.value = p.category; opt.textContent = p.category;
        f.targetCategory.appendChild(opt);
      }
      f.targetCategory.value = p.category || 'All';
    }
    f.accentColor.value = /^#[0-9a-fA-F]{6}$/.test(firstVar.hex || '') ? firstVar.hex : '#B4232C';
    f.imageURL.value = firstVar.imageURL || p.imageURL || '';
    if (!f.bannerId.value) {
      const existingCount = (state.erp.data && state.erp.data.banners) ? state.erp.data.banners.length : 0;
      f.sortOrder.value = existingCount + 1;
    }
  }

  function openBannerModalWithProduct(p) {
    const f = document.getElementById('form-erp-banner');
    f.reset();
    f.bannerId.value = '';
    populateBannerProductPicker();
    const picker = document.getElementById('banner-product-picker');
    if (picker) picker.value = p.productId;
    fillBannerFormFromProduct(p);
    openModal('modal-erp-banner');
    showToast(`Pre-filled Hero Slide from "${p.name}". Click Save Banner!`, 'info');
  }

  function openBulkImportModal() {
    parsedBulkProducts = [];
    document.getElementById('input-bulk-csv-text').value = '';
    document.getElementById('bulk-import-preview').classList.add('hidden');
    document.getElementById('bulk-import-preview').innerHTML = '';
    document.getElementById('bulk-import-summary').textContent = '';
    document.getElementById('btn-confirm-bulk-import').disabled = true;
    openModal('modal-bulk-import');
  }

  function downloadProductCsvTemplate() {
    const sample = [
      'Name,Category,SKU,Price,ComparePrice,CostPrice,Unit,Badge,ColorName,Hex,ImageURL,Stock,SizesJSON,ShortDesc,Featured',
      'Bridal Velvet Chuda,Bangles,UBS-CHU-01,899,1299,520,Full Set,Bestseller,Alta Red,#B4232C,https://example.com/chuda-red.jpg,12,"{""2-4"":3,""2-6"":5,""2-8"":4}","Classic bridal matte velvet chuda with golden pearls.",true',
      'Bridal Velvet Chuda,Bangles,UBS-CHU-01,899,1299,520,Full Set,Bestseller,Maroon,#7A1C24,https://example.com/chuda-maroon.jpg,8,"{""2-4"":2,""2-6"":4,""2-8"":2}","Classic bridal matte velvet chuda with golden pearls.",true',
      'Gold-Plated Kangan Pair,Kangan,UBS-KNG-02,1150,1599,680,Pair (2 pcs),New,Antique Gold,#D4A017,https://example.com/kangan-gold.jpg,10,"{""2-4"":3,""2-6"":4,""2-8"":3}","Hand-engraved festive gold-plated kangan pair.",true'
    ].join('\r\n');
    const blob = new Blob(['\uFEFF' + sample], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'Umakant_Bulk_Products_Template.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('CSV template downloaded! Fill in Excel/Sheets and upload.', 'success');
  }

  function parseCsvLine(line) {
    const out = []; let cur = ''; let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQuotes = !inQuotes;
      else if (ch === ',' && !inQuotes) { out.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    out.push(cur.trim());
    return out;
  }

  function previewBulkImportCsv() {
    const raw = (document.getElementById('input-bulk-csv-text').value || '').trim();
    if (!raw) { showToast('Upload a CSV file or paste rows first.', 'error'); return; }
    const lines = raw.split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) { showToast('Include header row + at least 1 product row.', 'error'); return; }

    const headers = parseCsvLine(lines[0]).map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
    const col = (arr, key) => { const idx = headers.indexOf(key); return idx >= 0 ? (arr[idx] || '').trim() : ''; };

    const grouped = {};
    for (let i = 1; i < lines.length; i++) {
      const vals = parseCsvLine(lines[i]);
      const name = col(vals, 'name');
      if (!name) continue;
      const sku = col(vals, 'sku');
      const groupKey = (sku || name).toLowerCase();
      const price = Number(col(vals, 'price')) || 0;
      const colorName = col(vals, 'colorname') || 'Standard';
      const sizesRaw = col(vals, 'sizesjson');
      let sizes = undefined;
      if (sizesRaw) { try { sizes = JSON.parse(sizesRaw); } catch {} }

      if (!grouped[groupKey]) {
        grouped[groupKey] = {
          name, category: col(vals, 'category') || 'Bangles', sku,
          price, comparePrice: Number(col(vals, 'compareprice')) || 0,
          costPrice: col(vals, 'costprice') !== '' ? Number(col(vals, 'costprice')) : undefined,
          unit: col(vals, 'unit') || 'Set', badge: col(vals, 'badge'),
          shortDesc: col(vals, 'shortdesc'), description: col(vals, 'shortdesc'),
          featured: String(col(vals, 'featured')).toLowerCase() === 'true',
          imageURL: col(vals, 'imageurl'), variants: []
        };
      }
      grouped[groupKey].variants.push({
        colorName, hex: col(vals, 'hex') || '#B4232C',
        imageURL: col(vals, 'imageurl') || grouped[groupKey].imageURL,
        stock: Number(col(vals, 'stock')) || 0, price,
        ...(sizes ? { sizes } : {})
      });
    }

    parsedBulkProducts = Object.values(grouped);
    const summary = document.getElementById('bulk-import-summary');
    const preview = document.getElementById('bulk-import-preview');
    const confirmBtn = document.getElementById('btn-confirm-bulk-import');

    if (!parsedBulkProducts.length) {
      summary.textContent = 'No valid rows found.';
      confirmBtn.disabled = true;
      return;
    }

    summary.textContent = `${parsedBulkProducts.length} product(s) ready to import`;
    confirmBtn.disabled = false;
    preview.classList.remove('hidden');
    preview.innerHTML = `<table class="w-full text-left text-[11px]">
      <thead class="bg-[#F8FAFC] text-[#6B7280] uppercase"><tr><th class="p-2">Product</th><th class="p-2">Category</th><th class="p-2">Price</th><th class="p-2">Color Variants</th></tr></thead>
      <tbody class="divide-y divide-[#F1F3F6]">
        ${parsedBulkProducts.map(p => `<tr>
          <td class="p-2 font-bold">${escapeHtml(p.name)}</td>
          <td class="p-2">${escapeHtml(p.category)}</td>
          <td class="p-2 font-bold">${formatINR(p.price)}</td>
          <td class="p-2">${p.variants.map(v => `${escapeHtml(v.colorName)} (${v.stock})`).join(', ')}</td>
        </tr>`).join('')}
      </tbody></table>`;
  }

  async function submitBulkImportProducts() {
    if (!parsedBulkProducts.length) return;
    const btn = document.getElementById('btn-confirm-bulk-import');
    btn.disabled = true; btn.textContent = 'Importing...';
    const res = await apiCall('bulk_import_products', { products: parsedBulkProducts });
    btn.textContent = 'Import All Products';
    if (res.success) {
      showToast(res.message, 'success');
      closeModal('modal-bulk-import');
      await loadERPData();
      await loadStorefront({ skipCache: true });
    } else {
      btn.disabled = false;
      showToast(res.error || 'Import failed.', 'error');
    }
  }

  /* ==========================================================================
     13. PWA (SERVICE WORKER, INSTALL PROMPT, SPLASH & OFFLINE SUPPORT)
     ========================================================================== */

  let deferredInstallPrompt = null;
  const PWA_DISMISS_KEY = 'bb_pwa_prompt_dismissed_at';

  function isStandaloneMode() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function isIosSafari() {
    const ua = window.navigator.userAgent.toLowerCase();
    return /iphone|ipad|ipod/.test(ua) && !window.MSStream;
  }

  function showInstallBanner(isIos = false) {
    if (isStandaloneMode()) return;
    const lastDismiss = Number(localStorage.getItem(PWA_DISMISS_KEY) || 0);
    // Re-prompt after 24 hours if dismissed earlier
    if (lastDismiss && (Date.now() - lastDismiss) < 24 * 60 * 60 * 1000) return;
    const banner = document.getElementById('pwa-install-banner');
    const desc = document.getElementById('pwa-install-desc');
    const btn = document.getElementById('btn-pwa-install');
    if (!banner || !btn) return;
    if (isIos && desc) {
      desc.textContent = 'Tap the Share icon in Safari, then choose "Add to Home Screen" for the full app experience.';
      btn.textContent = 'How to Install';
    }
    banner.classList.remove('hidden');
  }

  function hideInstallBanner(remember = false) {
    document.getElementById('pwa-install-banner')?.classList.add('hidden');
    if (remember) localStorage.setItem(PWA_DISMISS_KEY, String(Date.now()));
  }

  function initPWA() {
    // Service Worker registration (only works over http/https or localhost)
    if ('serviceWorker' in navigator && /^https?:/.test(window.location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    // Online / Offline indicator
    const offlineBanner = document.getElementById('offline-banner');
    const syncNetworkUI = () => {
      if (!offlineBanner) return;
      offlineBanner.classList.toggle('hidden', navigator.onLine);
    };
    window.addEventListener('online', () => { syncNetworkUI(); showToast('Back online! Syncing store...', 'success'); loadStorefront({ skipCache: true }); });
    window.addEventListener('offline', () => { syncNetworkUI(); showToast('Offline mode active — browsing cached store.', 'info'); });
    syncNetworkUI();

    // Capture Chromium install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      setTimeout(() => showInstallBanner(false), 1200);
    });

    // If installed, hide prompt & celebrate
    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      hideInstallBanner(false);
      showToast('UMAKANT App installed successfully!', 'success');
    });

    // iOS Safari fallback prompt on first visit
    if (isIosSafari() && !isStandaloneMode()) {
      setTimeout(() => showInstallBanner(true), 1800);
    }

    // First-visit encouragement fallback if browser hasn't fired beforeinstallprompt yet
    if (!isStandaloneMode() && !localStorage.getItem(PWA_DISMISS_KEY)) {
      setTimeout(() => {
        if (!deferredInstallPrompt && !isIosSafari()) {
          showInstallBanner(false);
        }
      }, 2800);
    }

    document.getElementById('btn-pwa-install')?.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        if (choice && choice.outcome === 'accepted') {
          hideInstallBanner(false);
          showToast('Installing UMAKANT App...', 'success');
        } else {
          hideInstallBanner(true);
        }
      } else if (isIosSafari()) {
        showToast('In Safari: tap Share (↑) → "Add to Home Screen".', 'info');
        hideInstallBanner(true);
      } else {
        showToast('Use your browser menu (⋮) → "Install app" / "Add to Home screen".', 'info');
        hideInstallBanner(true);
      }
    });

    document.getElementById('btn-pwa-dismiss')?.addEventListener('click', () => hideInstallBanner(true));
    document.getElementById('btn-pwa-later')?.addEventListener('click', () => hideInstallBanner(true));
  }

  function hideSplashScreen() {
    const splash = document.getElementById('pwa-splash');
    if (!splash) return;
    splash.classList.add('is-hidden');
    setTimeout(() => splash.remove(), 420);
  }

  /* ==========================================================================
     14. BOOTSTRAP
     ========================================================================== */

  document.addEventListener('DOMContentLoaded', async () => {
    syncAuthUI();
    bindEvents();
    initPWA();
    await loadStorefront();
    hideSplashScreen();

    // Handle deep links & PWA shortcuts (#product=..., #cat=Handloom, #account=orders)
    const hash = window.location.hash || '';
    if (hash.includes('product=')) {
      const params = new URLSearchParams(hash.slice(1));
      const pid = params.get('product');
      const color = params.get('color');
      const p = state.products.find(x => x.productId === pid);
      if (p) {
        if (color) {
          state.selectedVariantByProduct[pid] = color;
          localStorage.setItem(STORAGE.VARIANTS, JSON.stringify(state.selectedVariantByProduct));
        }
        openQuickView(pid);
      }
    } else if (hash.includes('set=open')) {
      openSetBuilder();
    } else if (hash.includes('cat=')) {
      const params = new URLSearchParams(hash.slice(1));
      const cat = params.get('cat');
      if (cat) setCategoryFilter(cat);
    } else if (hash.includes('account=')) {
      const params = new URLSearchParams(hash.slice(1));
      openCustomerPortal(params.get('account') || 'orders');
    }
  });
})();
