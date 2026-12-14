/* AUREZA — DEMONSTRATION DATA ONLY.
   Products, brands, prices and stock below are placeholders for prototyping.
   They are NOT real inventory. Replace with database-backed data in production.
   Authenticity is never assumed: every product ships with verified:false until an admin approves it. */

window.AUREZA_CONFIG = {
  domain: "https://aureza.com.bd",
  slogan: "Beauty Without Doubt.",
  currency: "৳",
  emails: {
    support: "support@aureza.com.bd",
    invoice: "invoice@aureza.com.bd",
    accounts: "accounts@aureza.com.bd"
  },
  // Not configured yet. Leave empty until the business supplies real links/numbers.
  whatsapp: "",
  facebook: "",
  instagram: "",
  delivery: [
    { id: "dhaka", label: "Inside Dhaka", fee: 70, eta: "1–2 working days" },
    { id: "outside", label: "Outside Dhaka", fee: 130, eta: "3–5 working days" }
  ],
  payments: [
    { id: "cod", label: "Cash on Delivery", enabled: true },
    { id: "bkash", label: "bKash", enabled: false },
    { id: "nagad", label: "Nagad", enabled: false },
    { id: "rocket", label: "Rocket", enabled: false }
  ]
};

window.AUREZA_CATEGORIES = [
  { slug: "skincare", name: "Skincare", sub: ["Face Wash","Cleanser","Moisturizer","Sunscreen","Serum","Toner","Face Mask","Exfoliator","Eye Care","Lip Care"] },
  { slug: "makeup", name: "Makeup", sub: ["Foundation","Concealer","Lipstick","Lip Gloss","Mascara","Eyeliner","Blush","Highlighter","Eyeshadow","Makeup Brushes"] },
  { slug: "haircare", name: "Haircare", sub: ["Shampoo","Conditioner","Hair Oil","Hair Mask","Hair Serum","Hair Styling Products"] },
  { slug: "bodycare", name: "Bodycare", sub: ["Body Lotion","Body Wash","Body Scrub","Hand Cream","Body Butter","Body Moisturizer"] },
  { slug: "fragrance", name: "Fragrance", sub: ["Perfume","Body Mist","Deodorant"] },
  { slug: "personal-care", name: "Personal Care", sub: ["Oral Care","Feminine Care","Bath Accessories","Personal Hygiene Products"] }
];

// rating/reviews intentionally absent: no customer reviews exist yet.
window.AUREZA_PRODUCTS = [
  { id:"p1", name:"Gentle Foaming Face Wash", brand:"Demo Lab", cat:"skincare", sub:"Face Wash", price:850, sale:690, size:"150 ml", stock:24, sku:"DEMO-FW-150", added:"2026-12-01", pop:90, origin:"Demo data", ingredients:"Demo ingredient list — to be supplied from product packaging.", usage:"Massage onto damp skin, rinse well.", variants:[{label:"150 ml",sku:"DEMO-FW-150",stock:24},{label:"250 ml",sku:"DEMO-FW-250",stock:0}] },
  { id:"p2", name:"Hydrating Daily Moisturizer", brand:"Demo Lab", cat:"skincare", sub:"Moisturizer", price:1450, sale:null, size:"50 ml", stock:12, sku:"DEMO-MO-50", added:"2026-11-20", pop:80, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Apply morning and night after cleansing.", variants:[{label:"50 ml",sku:"DEMO-MO-50",stock:12}] },
  { id:"p3", name:"Daily Sunscreen SPF 50", brand:"Demo Studio", cat:"skincare", sub:"Sunscreen", price:1250, sale:1050, size:"60 ml", stock:30, sku:"DEMO-SS-60", added:"2026-12-05", pop:95, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Apply generously 15 minutes before sun exposure.", variants:[{label:"60 ml",sku:"DEMO-SS-60",stock:30}] },
  { id:"p4", name:"Brightening Vitamin C Serum", brand:"Demo Studio", cat:"skincare", sub:"Serum", price:1990, sale:null, size:"30 ml", stock:8, sku:"DEMO-SE-30", added:"2026-12-10", pop:70, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"2–3 drops on clean skin.", variants:[{label:"30 ml",sku:"DEMO-SE-30",stock:8}] },
  { id:"p5", name:"Soft Matte Lipstick", brand:"Demo Colour", cat:"makeup", sub:"Lipstick", price:990, sale:850, size:"3.5 g", stock:40, sku:"DEMO-LS", added:"2026-12-08", pop:88, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Apply directly to lips.", variants:[{label:"Rosewood",sku:"DEMO-LS-RW",stock:15},{label:"Nude Beige",sku:"DEMO-LS-NB",stock:25},{label:"Deep Berry",sku:"DEMO-LS-DB",stock:0}] },
  { id:"p6", name:"Skin-Like Liquid Foundation", brand:"Demo Colour", cat:"makeup", sub:"Foundation", price:2250, sale:null, size:"30 ml", stock:18, sku:"DEMO-FD", added:"2026-11-15", pop:75, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Blend with sponge or brush.", variants:[{label:"Shade 01 Ivory",sku:"DEMO-FD-01",stock:6},{label:"Shade 02 Sand",sku:"DEMO-FD-02",stock:7},{label:"Shade 03 Honey",sku:"DEMO-FD-03",stock:5}] },
  { id:"p7", name:"Volume Lash Mascara", brand:"Demo Colour", cat:"makeup", sub:"Mascara", price:1150, sale:null, size:"9 ml", stock:20, sku:"DEMO-MA-9", added:"2026-10-30", pop:60, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Wiggle from root to tip.", variants:[{label:"Black",sku:"DEMO-MA-BK",stock:20}] },
  { id:"p8", name:"Soft Cheek Blush", brand:"Demo Colour", cat:"makeup", sub:"Blush", price:1050, sale:890, size:"5 g", stock:14, sku:"DEMO-BL", added:"2026-12-12", pop:55, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Sweep onto cheeks.", variants:[{label:"Peach",sku:"DEMO-BL-PC",stock:8},{label:"Rose",sku:"DEMO-BL-RS",stock:6}] },
  { id:"p9", name:"Nourishing Argan Shampoo", brand:"Demo Hair", cat:"haircare", sub:"Shampoo", price:950, sale:null, size:"250 ml", stock:35, sku:"DEMO-SH-250", added:"2026-11-02", pop:65, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Lather on wet hair, rinse.", variants:[{label:"250 ml",sku:"DEMO-SH-250",stock:35},{label:"500 ml",sku:"DEMO-SH-500",stock:10}] },
  { id:"p10", name:"Repair Hair Mask", brand:"Demo Hair", cat:"haircare", sub:"Hair Mask", price:1350, sale:1150, size:"200 ml", stock:9, sku:"DEMO-HM-200", added:"2026-12-03", pop:50, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Leave on 5–10 minutes, rinse.", variants:[{label:"200 ml",sku:"DEMO-HM-200",stock:9}] },
  { id:"p11", name:"Shea Body Butter", brand:"Demo Body", cat:"bodycare", sub:"Body Butter", price:1250, sale:null, size:"200 g", stock:16, sku:"DEMO-BB-200", added:"2026-11-25", pop:72, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Massage into skin after bathing.", variants:[{label:"200 g",sku:"DEMO-BB-200",stock:16}] },
  { id:"p12", name:"Rich Hand Cream", brand:"Demo Body", cat:"bodycare", sub:"Hand Cream", price:550, sale:450, size:"75 ml", stock:50, sku:"DEMO-HC-75", added:"2026-12-09", pop:68, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Apply as needed.", variants:[{label:"75 ml",sku:"DEMO-HC-75",stock:50}] },
  { id:"p13", name:"Floral Eau de Parfum", brand:"Demo Scent", cat:"fragrance", sub:"Perfume", price:3950, sale:null, size:"50 ml", stock:7, sku:"DEMO-PF-50", added:"2026-12-11", pop:85, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Spray on pulse points.", variants:[{label:"50 ml",sku:"DEMO-PF-50",stock:7},{label:"100 ml",sku:"DEMO-PF-100",stock:3}] },
  { id:"p14", name:"Fresh Body Mist", brand:"Demo Scent", cat:"fragrance", sub:"Body Mist", price:850, sale:720, size:"150 ml", stock:28, sku:"DEMO-BM-150", added:"2026-11-28", pop:62, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Spray over body.", variants:[{label:"Vanilla",sku:"DEMO-BM-VA",stock:14},{label:"Citrus",sku:"DEMO-BM-CI",stock:14}] },
  { id:"p15", name:"Whitening Toothpaste", brand:"Demo Care", cat:"personal-care", sub:"Oral Care", price:320, sale:null, size:"100 g", stock:60, sku:"DEMO-TP-100", added:"2026-10-15", pop:40, origin:"Demo data", ingredients:"Demo ingredient list.", usage:"Brush twice daily.", variants:[{label:"100 g",sku:"DEMO-TP-100",stock:60}] },
  { id:"p16", name:"Silicone Makeup Brush Set", brand:"Demo Colour", cat:"makeup", sub:"Makeup Brushes", price:1650, sale:1390, size:"6 pcs", stock:0, sku:"DEMO-BR-6", added:"2026-11-10", pop:45, origin:"Demo data", ingredients:"", usage:"Wash gently after use.", variants:[{label:"6 pcs",sku:"DEMO-BR-6",stock:0}] }
];

// Admin-approved authenticity records (none exist yet). Shape: { productId: { verified:true, source, note, approvedBy, approvedAt } }
window.AUREZA_AUTHENTICITY = {};
