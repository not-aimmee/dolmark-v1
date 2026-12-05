export type CategorySlug = 'food-provisions' | 'beverages' | 'household-consumer' | 'plywood'

export interface Product {
  slug: string
  name: string
  category: CategorySlug
  summary: string
  packFormats: string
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
    description: 'Versatile panel products for furniture, interiors, packaging and construction.',
    note: 'Thickness, dimensions, grade and certification requirements should be confirmed at enquiry.',
  },
]

const productRows: Array<[CategorySlug, string, string, string, string, string]> = [
  ['food-provisions', 'Premium Fragrant Rice', 'fragrant-rice', 'A versatile long-grain staple with a light aroma and clean finish.', 'Retail bags and bulk sacks', 'Regional Asian supply'],
  ['food-provisions', 'Canned Sardines', 'canned-sardines', 'Convenient shelf-stable fish packed for everyday retail demand.', 'Individual cans and master cartons', 'Regional and international supply'],
  ['food-provisions', 'Instant Noodles', 'instant-noodles', 'Fast-preparation noodles available in market-friendly flavour assortments.', 'Single packs, multipacks and cartons', 'Regional Asian supply'],
  ['food-provisions', 'Coconut Milk', 'coconut-milk', 'Smooth coconut milk suited to curries, desserts and beverage production.', 'Cans, cartons and food-service packs', 'Southeast Asian supply'],
  ['food-provisions', 'Cooking Oil', 'cooking-oil', 'Everyday edible oil for household, hospitality and food-service use.', 'Bottles, pouches and bulk formats', 'Regional supply'],
  ['food-provisions', 'Tomato Paste', 'tomato-paste', 'Concentrated tomato base for kitchens, catering and food production.', 'Cans and food-service tins', 'International supply'],
  ['food-provisions', 'Assorted Biscuits', 'assorted-biscuits', 'Sweet and savoury biscuits suited to family and convenience retail.', 'Retail packs and assorted cartons', 'Regional supply'],
  ['food-provisions', 'Evaporated Milk', 'evaporated-milk', 'Shelf-stable dairy product for drinks, baking and everyday cooking.', 'Cans and master cartons', 'Regional and international supply'],
  ['food-provisions', 'Canned Sweet Corn', 'canned-sweet-corn', 'Ready-to-use sweet corn for household and professional kitchens.', 'Retail cans and food-service tins', 'International supply'],
  ['food-provisions', 'Seasoning Mixes', 'seasoning-mixes', 'Practical blended seasonings for consistent everyday preparation.', 'Sachets, jars and food-service bags', 'Regional Asian supply'],
  ['beverages', 'Tropical Fruit Juice', 'tropical-fruit-juice', 'Bright fruit refreshment for retail, hospitality and institutional supply.', 'Cans, bottles and cartons', 'Regional supply'],
  ['beverages', 'Malt Drink', 'malt-drink', 'A smooth non-alcoholic malt beverage for family-focused markets.', 'Cans and glass bottles', 'International supply'],
  ['beverages', 'Coconut Water', 'coconut-water', 'Light tropical hydration with broad convenience and lifestyle appeal.', 'Cans, PET bottles and cartons', 'Southeast Asian supply'],
  ['beverages', 'Instant Coffee', 'instant-coffee', 'Convenient coffee formats for home, office and hospitality channels.', 'Sachets, jars and bulk bags', 'Regional supply'],
  ['beverages', 'Black Tea', 'black-tea', 'Classic tea selected for dependable colour, aroma and everyday value.', 'Tea bags, loose leaf and cartons', 'International supply'],
  ['beverages', 'Chocolate Malt Powder', 'chocolate-malt-powder', 'Family beverage powder suitable for hot and cold preparation.', 'Sachets, pouches and tins', 'Regional supply'],
  ['beverages', 'Sparkling Water', 'sparkling-water', 'Clean carbonated refreshment for food service and modern retail.', 'Cans, glass and PET bottles', 'International supply'],
  ['beverages', 'Soy Beverage', 'soy-beverage', 'Plant-based drink available in convenient shelf-stable formats.', 'Cartons and multipacks', 'Regional Asian supply'],
  ['beverages', 'Energy Drink', 'energy-drink', 'Carbonated functional beverage for convenience-led distribution.', 'Slim cans and master cartons', 'Regional supply'],
  ['beverages', 'Flavoured Syrup', 'flavoured-syrup', 'Versatile beverage concentrate for cafés, dessert shops and hospitality.', 'Glass and PET bottles', 'International supply'],
  ['household-consumer', 'Laundry Detergent', 'laundry-detergent', 'Everyday fabric-cleaning formats for household and institutional use.', 'Powder bags, liquid bottles and cartons', 'Regional supply'],
  ['household-consumer', 'Dishwashing Liquid', 'dishwashing-liquid', 'Concentrated hand-wash formula for effective everyday cleaning.', 'Bottles, refill pouches and bulk packs', 'Regional supply'],
  ['household-consumer', 'Multipurpose Cleaner', 'multipurpose-cleaner', 'Practical surface cleaner for homes, offices and hospitality settings.', 'Trigger bottles, refill packs and bulk', 'Regional supply'],
  ['household-consumer', 'Facial Tissues', 'facial-tissues', 'Soft everyday tissues suited to household and commercial channels.', 'Boxes, soft packs and cases', 'Regional Asian supply'],
  ['household-consumer', 'Kitchen Towels', 'kitchen-towels', 'Absorbent paper rolls for household, catering and workplace use.', 'Single rolls, multipacks and cases', 'Regional supply'],
  ['household-consumer', 'Food Storage Bags', 'food-storage-bags', 'Convenient storage and freezer bags in common household sizes.', 'Retail boxes and master cases', 'International supply'],
  ['household-consumer', 'Aluminium Foil', 'aluminium-foil', 'Reliable food preparation and storage foil for home and professional use.', 'Retail rolls and catering rolls', 'International supply'],
  ['household-consumer', 'Household Sponges', 'household-sponges', 'Everyday cleaning sponges for dishes and general surface care.', 'Multipacks and display cartons', 'Regional supply'],
  ['household-consumer', 'Liquid Hand Soap', 'liquid-hand-soap', 'General-purpose hand cleanser for domestic and institutional settings.', 'Pump bottles, refill pouches and bulk', 'Regional supply'],
  ['household-consumer', 'Waste Bags', 'waste-bags', 'Durable disposal bags in a practical range of capacities.', 'Retail rolls and bulk cartons', 'International supply'],
  ['plywood', 'Commercial Plywood', 'commercial-plywood', 'General-purpose panel for furniture, partitions and interior applications.', 'Standard and custom sheet sizes', 'Regional mill supply'],
  ['plywood', 'Marine Plywood', 'marine-plywood', 'Moisture-resistant panel intended for demanding interior and exterior uses.', 'Standard and custom sheet sizes', 'Regional mill supply'],
  ['plywood', 'Film-Faced Plywood', 'film-faced-plywood', 'Durable coated panel commonly used for concrete formwork applications.', 'Standard construction sheets', 'Regional mill supply'],
  ['plywood', 'Furniture-Grade Plywood', 'furniture-grade-plywood', 'Smooth, stable panel selected for cabinetry and furniture production.', 'Multiple thicknesses and grades', 'Regional mill supply'],
  ['plywood', 'Packing Plywood', 'packing-plywood', 'Cost-effective panel for crates, cases and industrial packaging.', 'Standard and cut-to-size sheets', 'Regional mill supply'],
  ['plywood', 'Hardwood Plywood', 'hardwood-plywood', 'Strong multi-layer panel for practical joinery and interior projects.', 'Multiple thicknesses and grades', 'Regional mill supply'],
  ['plywood', 'Birch-Faced Plywood', 'birch-faced-plywood', 'Clean-faced decorative panel for furniture and visible interior finishes.', 'Standard and custom sheet sizes', 'International mill supply'],
  ['plywood', 'Blockboard', 'blockboard', 'Lightweight core panel for doors, shelving and long furniture components.', 'Standard sheets in varied thicknesses', 'Regional mill supply'],
  ['plywood', 'Veneer-Faced Panel', 'veneer-faced-panel', 'Decorative natural-finish panel for interiors and furniture surfaces.', 'Assorted veneers and sheet formats', 'Regional and international supply'],
  ['plywood', 'MDF Panel', 'mdf-panel', 'Consistent engineered panel for machining, cabinetry and painted finishes.', 'Standard sheets in varied thicknesses', 'Regional mill supply'],
]

export const products: Product[] = productRows.map(
  ([category, name, slug, summary, packFormats, supplyRegion]) => ({
    category,
    name,
    slug,
    summary,
    packFormats,
    supplyRegion,
    applications:
      category === 'plywood'
        ? 'Wholesale, manufacturing and project supply'
        : 'Wholesale, retail, hospitality and institutional distribution',
  }),
)

export const getCategory = (slug?: string) =>
  categories.find((category) => category.slug === slug)

export const getProductsByCategory = (slug?: string) =>
  products.filter((product) => product.category === slug)

export const getProduct = (categorySlug?: string, productSlug?: string) =>
  products.find((product) => product.category === categorySlug && product.slug === productSlug)
