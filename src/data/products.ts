export type CategorySlug =
  | 'food-provisions'
  | 'beverages'
  | 'household-consumer'
  | 'plywood'
  | 'hardware'
  | 'food-packaging'

export interface Product {
  slug: string
  name: string
  category: CategorySlug
  summary: string
  packFormats: string[]
  supplyRegion: string
  applications: string
}

export interface ProductCategory {
  slug: CategorySlug
  name: string
  shortName: string
  description: string
  note: string
}

export const categories: ProductCategory[] = [
  {
    slug: 'food-provisions',
    name: 'Food Provisions',
    shortName: 'Food',
    description: 'Shelf-stable staples and packaged foods for wholesale and distribution.',
    note: 'Pack sizes and private-label availability can be discussed for qualifying orders.',
  },
  {
    slug: 'beverages',
    name: 'Beverages',
    shortName: 'Drinks',
    description: 'Everyday refreshments selected for varied regional markets.',
    note: 'Formats and flavour assortments are subject to market and shipment requirements.',
  },
  {
    slug: 'household-consumer',
    name: 'Household & Consumer Products',
    shortName: 'Household',
    description: 'Practical everyday products for homes, retailers and institutional buyers.',
    note: 'Mixed household shipments can be consolidated with other merchandise categories.',
  },
  {
    slug: 'plywood',
    name: 'Plywood',
    shortName: 'Plywood',
    description: 'Decorative embossed boards, blockboard and plywood for furniture, cabinetry and interiors.',
    note: 'Thickness, dimensions, grade and certification requirements should be confirmed at enquiry.',
  },
  {
    slug: 'hardware',
    name: 'Hardware',
    shortName: 'Hardware',
    description: 'uPVC trunking, conduit and drain fittings for electrical and air-conditioning installations.',
    note: 'Product specifications, certifications and pack formats can be discussed for qualifying orders.',
  },
  {
    slug: 'food-packaging',
    name: 'Food Packaging',
    shortName: 'Packaging',
    description: 'Foils, wraps, trays and bags for food preparation, storage and service.',
    note: 'Roll sizes, lid options and pack formats can be confirmed at enquiry.',
  },
]

const applicationsByCategory: Record<CategorySlug, string> = {
  'food-provisions': 'Wholesale, retail, hospitality and institutional distribution',
  beverages: 'Wholesale, retail, hospitality and institutional distribution',
  'household-consumer': 'Wholesale, retail, hospitality and institutional distribution',
  plywood: 'Wholesale, manufacturing and project supply',
  hardware: 'Trade supply for electrical and air-conditioning installation',
  'food-packaging': 'Food service, catering and retail distribution',
}

const productRows: Array<[CategorySlug, string, string, string, string[], string]> = [
  // =====================================================================
  // FOOD PROVISIONS (41)
  // =====================================================================

  // --- Spice powders and flours (12) ---
  ['food-provisions', 'Antelope Curry Powder', 'antelope-curry-powder', 'Housebrand curry powder for meat and fish dishes.', ['Meat / Fish curry powder, 48 tins x 340 g'], 'TBC with client'],
  ['food-provisions', 'Besan Flour', 'besan-flour', 'Gram (chickpea) flour for batters, snacks and Indian cooking.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Biriyani', 'biriyani', 'Housebrand biriyani spice mix for rice dishes.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Chilli Powder (100 pkt x 125 gm)', 'chilli-powder-100-pkt-x-125-gm', 'Housebrand ground chilli powder in retail packs.', ['100 packets x 125 g'], 'TBC with client'],
  ['food-provisions', 'Coriander Powder (50 pkt x 125 gm)', 'corriender-powder-50-pkt-x-125-gm', 'Housebrand ground coriander powder in retail packs.', ['50 packets x 125 g'], 'TBC with client'],
  ['food-provisions', 'Cumin Powder (50 pkt x 100 gm)', 'cumin-powder-50-pkt-x-100-gm', 'Housebrand ground cumin powder in retail packs.', ['50 packets x 100 g'], 'TBC with client'],
  ['food-provisions', 'Fennel Seed Powder (50 pkt x 100 gm)', 'fennel-seed-powder-50-pkt-x-100-gm', 'Housebrand ground fennel seed powder in retail packs.', ['50 packets x 100 g'], 'TBC with client'],
  ['food-provisions', 'Fresh Whole Wheat Atta (25 kg x 1 kg)', 'fresh-whole-wheat-atta-25-kg-x-1kg', 'Whole wheat flour for rotis, chapatis and flatbreads.', ['25 packs x 1 kg'], 'TBC with client'],
  ['food-provisions', 'Kuruma', 'kuruma', 'Housebrand kuruma spice mix for curries.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Rice Flour', 'rice-flour', 'Fine rice flour for cooking, batters and traditional snacks.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Sambar', 'sambar', 'Housebrand sambar powder for lentil and vegetable stews.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Turmeric Powder (50 pkt x 125 gm)', 'turmaric-powder-50-pkt-x-125-gm', 'Housebrand ground turmeric powder in retail packs.', ['50 packets x 125 g'], 'TBC with client'],

  // --- Biscuits, snacks and confectionery (17) ---
  ['food-provisions', 'Blossom Biscuit Assortment', 'blossom-biscuit-assortment', 'Assorted biscuits packed in tins for gifting and retail.', ['Assorted tin pack'], 'TBC with client'],
  ['food-provisions', 'Chocolate Wafer', 'chocolate_wafer', 'Crisp wafer biscuits with a chocolate filling.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Cookies & Cream 12 x 260g', 'cookies-cream-12-x-260g', 'Cookies and cream flavoured biscuits in retail packs.', ['12 packs x 260 g'], 'TBC with client'],
  ['food-provisions', 'Cream Crackers 6 x 600g', 'cream-crackers-6-x-600g', 'Light, crisp cream crackers in bulk retail packs.', ['6 packs x 600 g'], 'TBC with client'],
  ['food-provisions', 'Cream Crackers', 'cream_crackers', 'Light, crisp cream crackers.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'EZ Choice Biscuit Assortment 6 tins x 700 g', 'ez-choice-biscuit-assortment-6-tins-x-700-g', 'Assorted biscuits packed in tins.', ['6 tins x 700 g'], 'TBC with client'],
  ['food-provisions', 'Fancy Gems 24 pkt x 110 g', 'fancy-gems-24-pkt-x-110-g', 'Colourful iced gem biscuits in individual packets.', ['24 packets x 110 g'], 'TBC with client'],
  ['food-provisions', 'Happy Family Biscuit Assortment 6 tins x 1 kg', 'happy-family-biscuit-assortment-6-tins-x-1-kg', 'Family-size assorted biscuits packed in tins.', ['6 tins x 1 kg'], 'TBC with client'],
  ['food-provisions', 'Inspiration Mint', 'inspiration-mint', 'Mint confectionery in retail packs.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Lemon Puff', 'lemon-puff', 'Lemon cream-filled biscuits.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Marie Biscuits', 'marie-biscuits', 'Classic plain Marie biscuits for tea time.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Rose Biscuit Assortment 6 tins x 700 g', 'rose-biscuit-assortment-6-tins-x-700-g', 'Assorted biscuits packed in tins.', ['6 tins x 700 g'], 'TBC with client'],
  ['food-provisions', 'Square Puff 12 Bags X 12 pkt x 25g', 'square-puff-12-bags-x-12-pkt-x-25g', 'Light puffed snack in small packets.', ['12 bags x 12 packets x 25 g'], 'TBC with client'],
  ['food-provisions', 'Sultana Biscuits', 'sultana-biscuits', 'Biscuits baked with sultanas.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Top Choice Biscuit Assortment 6 tins x 1', 'top-choice-biscuit-assortment-6-tins-x-1', 'Assorted biscuits packed in tins.', ['6 tins (size TBC)'], 'TBC with client'],
  ['food-provisions', 'Treats Biscuit Assortment 6 boxes x 650 g', 'treats-biscuit-assortment-6-boxes-x-650-g', 'Assorted biscuits packed in boxes.', ['6 boxes x 650 g'], 'TBC with client'],
  ['food-provisions', 'Wheat Crackers 90 x 24g', 'wheat-crackers-90-x-24g', 'Wholesome wheat crackers in single-serve packs.', ['90 packs x 24 g'], 'TBC with client'],

  // --- Baking and cooking ingredients (9) ---
  ['food-provisions', 'Baking Powder 5K', 'baking-powder-5k', 'Raising agent for cakes, breads and baked goods.', ['5 kg pack'], 'TBC with client'],
  ['food-provisions', 'Baking Powder 15 Kilogram', 'baking-powder-15-kilogram', 'Raising agent for cakes, breads and baked goods, in bulk.', ['15 kg pack'], 'TBC with client'],
  ['food-provisions', 'Custard Powder', 'custard-powder', 'Custard powder for desserts, puddings and bakery fillings.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Daisy Margarine', 'daisy-margarine', 'Vegetable-oil margarine with BakePlus for a buttery taste and better cake volume; also suits cooking, frying and roasting.', ['2.5 kg x 6 tubs', '18 kg tin'], 'TBC with client'],
  ['food-provisions', 'Food Colour', 'food-colour', 'Food colouring for baking, confectionery and cooking.', ['Colours and pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Icing Sugar 500 Grams', 'icing-sugar-500-grams', 'Fine icing sugar for frosting and decorating.', ['500 g pack'], 'TBC with client'],
  ['food-provisions', 'Icing Sugar 1 KG', 'icing-sugar-1-kg', 'Fine icing sugar for frosting and decorating.', ['1 kg pack'], 'TBC with client'],
  ['food-provisions', 'Liquid Maltose', 'liquid-maltose', 'Maltose syrup for baking, confectionery and Asian sweets.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Northen Luck Rose Syrup', 'northen-luck-rose-syrup', 'Rose-flavoured syrup for drinks and desserts.', ['Pack sizes TBC'], 'TBC with client'],

  // --- Sauces and vinegar (3) ---
  ['food-provisions', 'Elephant Brand Dark Bean Sauce', 'elephant-brand-dark-bean-sauce', 'Dark soya bean sauce for colouring and flavouring dishes.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Elephant Light Soya Sauce', 'elephant-light-soya-sauce', 'Light soya sauce for seasoning and dipping.', ['Pack sizes TBC'], 'TBC with client'],
  ['food-provisions', 'Lucky White Vinegar', 'lucky-white-vinegar', 'White vinegar for cooking, pickling and cleaning.', ['Pack sizes TBC'], 'TBC with client'],

  // =====================================================================
  // BEVERAGES (6)
  // =====================================================================
  ['beverages', 'F&N Fruit Tree Fresh 100% Juice', 'fruit-tree-fresh-no-sugar', '100% fruit juice with no added sugar or artificial sweetener, rich in vitamins and antioxidants.', ['Apple', 'Orange', 'Fruit & Vegetable', 'Cranberry Pomegranate & Apple', 'Carrot Mixed Fruit with Wolfberry', 'Pomegranate Mangosteen & Mixed Fruit', 'Blueberry & Cranberry & Mixed Fruit'], 'TBC with client'],
  ['beverages', 'F&N Fruit Tree Fresh Juice Drink', 'fruit-tree-fresh-juice-drink', 'Juice drink made with pure squeezed juice and added vitamins A, C and E.', ['Flavours TBC'], 'TBC with client'],
  ['beverages', 'F&N Fruit Tree Juice', 'fruit-tree', 'Ready-to-drink canned fruit drink made with real fruit juice.', ['Orange with Sacs', 'Mango with Nata De Coco', 'Blackcurrant with Aloe Bits', 'Calamansi'], 'TBC with client'],
  ['beverages', 'F&N Sparkling Drinks', 'fn-sparkling-drinks', 'Long-running range of fizzy sparkling drinks in fun flavours.', ['Flavours TBC'], 'TBC with client'],
  ['beverages', 'My Cola', 'my-cola', 'Value-priced cola from F&N, with a reduced-sugar variant also available.', ['Regular', 'Reduced sugar'], 'TBC with client'],
  ['beverages', 'No. 1 Juice Drink', 'no-1-juice-drink', 'Affordable UHT juice drinks in handy packs.', ['Orange', 'Pineapple', 'Mango'], 'TBC with client'],

  // =====================================================================
  // HOUSEHOLD & CONSUMER PRODUCTS (7)
  // =====================================================================
  ['household-consumer', 'Astra Blade', 'astra-blade', 'Astra-brand blades for personal grooming.', ['Types TBC'], 'TBC with client'], // VERIFY: site shows image only
  ['household-consumer', 'Axe Brand Medicated Oil', 'axe-brand-medicated-oil', 'Universal medicated oil for relief from aches, colic, headaches, insect bites and blocked nose; used worldwide for nearly 60 years.', ['Sizes TBC'], 'TBC with client'],
  ['household-consumer', 'COMFY Adult Diaper', 'comfy-adult-diaper', 'Adult diaper with super-absorbent polymer, double fastening tapes, leak guards and a saddle-shaped fit.', ['Sizes TBC'], 'TBC with client'],
  ['household-consumer', 'Cutie Toilet Roll', 'cutie-toilet-roll', 'Soft, durable toilet tissue that offers good value for money.', ['Budget toilet roll', 'More variants in the Cutie Toilet Roll PDF'], 'TBC with client'],
  ['household-consumer', "Lacy's Gloves", 'lacys-gloves', 'Disposable gloves for food handling and cleaning.', ['Vinyl gloves: Small, Medium, Large', 'HDPE disposable gloves: Free size'], 'TBC with client'],
  ['household-consumer', 'Mops and Brooms', 'mops-and-brooms', 'Household mops and brooms for everyday cleaning.', ['Types TBC'], 'TBC with client'],
  ['household-consumer', 'Premier Tissue', 'premier-tissue', 'Soft, strong tissue range covering facial tissue, kitchen towel, hanky packs, serviettes and pocket tissues.', ['Facial tissue', 'Kitchen towel', 'Hanky pack', 'Serviette', 'Pocket tissue'], 'TBC with client'],

  // =====================================================================
  // PLYWOOD (26)
  // =====================================================================
  ['plywood', 'Polyester Blockboard', 'polyester-blockboard', 'Blockboard in polyester, PVC and plain finishes for cabinetry and interior panelling.', ['White matt, 1 or 2 side (15 / 18 mm)', 'Plain (18 mm)', 'PVC white, 1 or 2 side (18 mm)', 'PVC design, 2 side (18 mm)', 'Sheet 1220 x 2440 mm'], 'TBC with client'],

  ['plywood', 'Plywood 1', 'plywood-1', 'Plywood panel for general interior and furniture use.', ['Grade and thickness TBC'], 'TBC with client'], // VERIFY: placeholder name
  ['plywood', 'Plywood 2', 'plywood-2', 'Plywood panel for general interior and furniture use.', ['Grade and thickness TBC'], 'TBC with client'], // VERIFY: placeholder name
  ['plywood', 'Plywood 3', 'plywood-3', 'Plywood panel for general interior and furniture use.', ['Grade and thickness TBC'], 'TBC with client'], // VERIFY: placeholder name
  ['plywood', 'Plywood 4', 'plywood-4', 'Plywood panel for general interior and furniture use.', ['Grade and thickness TBC'], 'TBC with client'], // VERIFY: placeholder name

  ['plywood', 'Hairline Embossed Ivory WS 088', 'hairline-embossed-ivory-ws-088', 'Decorative board with a fine hairline embossed surface in ivory.', ['Hairline embossed finish', 'Ivory, code WS 088'], 'TBC with client'],
  ['plywood', 'Hairline Embossed Ivory WS 099', 'hairline-embossed-ivory-ws-099', 'Decorative board with a fine hairline embossed surface in ivory.', ['Hairline embossed finish', 'Ivory, code WS 099'], 'TBC with client'],

  ['plywood', 'Sand Embossed Beige WS 022', 'sand-embossed-beige-ws-022', 'Decorative board with a sand-textured embossed surface in beige.', ['Sand embossed finish', 'Beige, code WS 022'], 'TBC with client'],
  ['plywood', 'Sand Embossed Beige WS 033', 'sand-embossed-beige-ws-033', 'Decorative board with a sand-textured embossed surface in beige.', ['Sand embossed finish', 'Beige, code WS 033'], 'TBC with client'],
  ['plywood', 'Sand Embossed Beige WS 055', 'sand-embossed-beige-ws-055', 'Decorative board with a sand-textured embossed surface in beige.', ['Sand embossed finish', 'Beige, code WS 055'], 'TBC with client'],

  ['plywood', 'Wood Grain 3D Embossed WS 111', 'wood-grain-3d-embossed-ws-111', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 111'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 112', 'wood-grain-3d-embossed-ws-112', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 112'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 113', 'wood-grain-3d-embossed-ws-113', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 113'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 115', 'wood-grain-3d-embossed-ws-115', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 115'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 116', 'wood-grain-3d-embossed-ws-116', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 116'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 117', 'wood-grain-3d-embossed-ws-117', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 117'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 118', 'wood-grain-3d-embossed-ws-118', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 118'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 119', 'wood-grain-3d-embossed-ws-119', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 119'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 121', 'wood-grain-3d-embossed-ws-121', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 121'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 122', 'wood-grain-3d-embossed-ws-122', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 122'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 231', 'wood-grain-3d-embossed-ws-231', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 231'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 232', 'wood-grain-3d-embossed-ws-232', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 232'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 233', 'wood-grain-3d-embossed-ws-233', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 233'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 235', 'wood-grain-3d-embossed-ws-235', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 235'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 236', 'wood-grain-3d-embossed-ws-236', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 236'], 'TBC with client'],
  ['plywood', 'Wood Grain 3D Embossed WS 237', 'wood-grain-3d-embossed-ws-237', 'Decorative board with a 3D embossed wood-grain surface.', ['3D embossed wood grain', 'Design code WS 237'], 'TBC with client'],

  // =====================================================================
  // HARDWARE (5)
  // =====================================================================
  ['hardware', 'uPVC Air-Con Trunking', 'upvc-air-con-trunking', 'High-impact, fire-resistant uPVC trunking for air-conditioning pipework, complying with SS 275:1999.', ['uPVC trunking', 'Fire resistant'], 'TBC with client'],
  ['hardware', 'uPVC Cable Trunking', 'upvc-cable-trunking', 'High-impact PVC cable trunking made in line with SS 275:1999.', ['uPVC cable trunking'], 'TBC with client'],
  ['hardware', 'uPVC Conduit Pipe', 'upvc-conduit-pipe', 'uPVC conduit pipes and fittings made to BS EN 61386-21:2004 and BS 4607 Part 5.', ['Conduit pipes', 'Conduit fittings'], 'TBC with client'],
  ['hardware', 'uPVC Corrugated Conduit & Fittings', 'upvc-corrugated-conduit-fittings', 'Corrugated conduit with a range of fittings and accessories for continuous installations.', ['Corrugated conduit', 'Fittings and accessories'], 'TBC with client'],
  ['hardware', 'uPVC Drain Pipe Fittings', 'upvc-drain-pipe-fittings', 'Fittings for air-conditioning drainage insulation.', ['Drain pipe fittings'], 'TBC with client'],

  // =====================================================================
  // FOOD PACKAGING (12)
  // =====================================================================
  ['food-packaging', "Lacy's Aluminium Tray", 'lacys-aluminium-tray', 'Aluminium food trays with matching plastic lids.', ['Large rectangular plastic lids', 'Small plastic lids', 'Square plastic lids'], 'TBC with client'],
  ['food-packaging', "Lacy's Chefbake", 'lacys-chefbake', 'Baking and cooking paper siliconised on both sides.', ['Sizes TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Chefoil Aliminium Foil", 'lacys-chefoil-aliminium-foil', 'Aluminium foil for cooking, baking and food storage.', ['Roll sizes TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Cling Wrap (PE)", 'lacys-cling-wrap-pe', 'Polyethylene cling wrap for covering and storing food.', ['PE cling wrap', 'Roll sizes TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Food Warmer", 'lacys-food-warmer', 'Food warmer for keeping prepared dishes hot.', ['Types TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Greaseproof Paper", 'lacys-greaseproof-paper', 'Greaseproof paper for wrapping and lining food.', ['Sizes TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Premium Quality Aluminium Foil", 'lacys-premium-quality-aluminium-foil', 'Premium-grade aluminium foil for cooking, baking and food storage.', ['Roll sizes TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Premium Quality Chefwrap", 'lacys-premium-quality-chefwrap', 'Premium-quality wrap for food service and kitchen use.', ['Roll sizes TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Premium Quality Cling Wrap With Easy Slider Cutter (PVC)", 'lacys-premium-quality-cling-wrap-with-easy-slider-cutter-pvc', 'PVC cling wrap in a box with an easy slider cutter.', ['PVC cling wrap', 'Slider cutter box'], 'TBC with client'],
  ['food-packaging', "Lacy's Quality Aluminium Foil", 'lacys-quality-aluminium-foil', 'Standard-grade aluminium foil for everyday kitchen use.', ['Roll sizes TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Zipbag", 'lacys-zipbag', 'Storage and freezer bags with an improved colour-lock, thicker and tighter zip.', ['Sizes TBC'], 'TBC with client'],
  ['food-packaging', "Lacy's Zipwrap", 'lacys-zipwrap', 'Premium PVC cling film in a zip-style box.', ['PVC cling film', 'Roll sizes TBC'], 'TBC with client'],
]

export const products: Product[] = productRows.map(
  ([category, name, slug, summary, packFormats, supplyRegion]) => ({
    category,
    name,
    slug,
    summary,
    packFormats,
    supplyRegion,
    applications: applicationsByCategory[category],
  }),
)

export const getCategory = (slug?: string) =>
  categories.find((category) => category.slug === slug)

export const getProductsByCategory = (slug?: string) =>
  products.filter((product) => product.category === slug)

export const getProduct = (categorySlug?: string, productSlug?: string) =>
  products.find((product) => product.category === categorySlug && product.slug === productSlug)