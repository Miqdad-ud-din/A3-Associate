import { PrismaClient, Prisma } from '@prisma/client'

const prisma = new PrismaClient()

// ---------------------------------------------------------------------------
// Source of truth: 02-CONTENT-VERIFIED.md (company PDF profile).
// Specs use ONLY the verified numbers — the Stitch-mockup errors flagged in
// 03-CONTENT-FLAGS.md are deliberately NOT carried in here. In particular:
//   - Bitumen -> penetration grades 40/50, 60/70, 80/100 (NOT "VG-10/VG-30")
//   - HSD / LDO densities shown as full ranges (NOT single points)
//   - Base Oils -> no "Group I/II/III" claim (not in source PDF)
//
// `iconName` values are Material Symbols Outlined names chosen as sensible
// defaults (the source PDF does not specify icons); they avoid the icon bugs
// flagged in 03-CONTENT-FLAGS.md (e.g. Naphtha is not a tooth, Glass is not a
// wine glass) and are editable later from the admin area.
//
// `shortDescription` is a lightly-trimmed version of the verified text (no new
// facts added); `fullDescription` stays faithful to the source wording.
// ---------------------------------------------------------------------------

type SpecRow = { label: string; value: string }

// Placeholder product photography: one distinct, license-free Unsplash photo
// per product, each visually checked to be on-theme (refineries, rigs,
// pumpjacks, etc.). Mirrors what's set in the live database. The client replaces
// these per-product from the admin (upload a file or paste a link) — no redeploy.
const stock = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`

type ProductSeed = {
  slug: string
  name: string
  shortDescription: string
  fullDescription: string
  specs: SpecRow[]
  iconName: string
  imageUrl: string
  sortOrder: number
}

type IndustrySeed = {
  slug: string
  name: string
  description: string
  iconName: string
  sortOrder: number
}

const products: ProductSeed[] = [
  {
    // Slug matches the live DB (the admin re-derives it from the name as
    // "high-speed-diesel-hsd"), so a re-seed updates the existing row rather
    // than creating a duplicate.
    slug: 'high-speed-diesel-hsd',
    name: 'High-Speed Diesel (HSD)',
    shortDescription:
      'Premium diesel fuel for heavy transport, power generation, and industrial machinery.',
    fullDescription:
      'Premium transportation and industrial fuel used in heavy vehicles, generators, agricultural machinery, and construction equipment.',
    specs: [
      { label: 'Density', value: '820–845 kg/m³ at 15°C' },
      { label: 'Minimum cetane index', value: '45' },
      { label: 'Flash point', value: 'At least 66°C' },
    ],
    iconName: 'local_gas_station',
    imageUrl: stock('1602056820935-316884c035f8'), // refinery at night
    sortOrder: 1,
  },
  {
    slug: 'motor-gasoline',
    name: 'Motor Gasoline (MS / Petrol)',
    shortDescription:
      'Unleaded fuel for spark-ignition engines in passenger and light commercial vehicles.',
    fullDescription:
      'Refined product for spark-ignition engines in passenger vehicles, motorcycles, and light commercial transport. Unleaded.',
    specs: [
      { label: 'Density', value: '720–775 kg/m³ at 15°C' },
      { label: 'Formulation', value: 'Unleaded, for fuel economy and reduced emissions' },
    ],
    iconName: 'directions_car',
    imageUrl: stock('1535732820275-9ffd998cac22'), // sports car under overpass
    sortOrder: 2,
  },
  {
    slug: 'lpg',
    name: 'Liquefied Petroleum Gas (LPG)',
    shortDescription:
      'Clean-burning propane/butane fuel for domestic, commercial, industrial, and automotive use.',
    fullDescription:
      'Clean-burning fuel composed primarily of propane and butane. Used in domestic, commercial, industrial, and automotive applications.',
    specs: [
      { label: 'Storage', value: 'Stored and transported under pressure in liquid form' },
      { label: 'Safety', value: 'Odorant added for leak detection' },
      { label: 'Quality', value: 'Low sulphur content, high energy performance' },
    ],
    iconName: 'propane_tank',
    imageUrl: stock('1611581372056-30cf28a7bd2e'), // gas power plant / turbine
    sortOrder: 3,
  },
  {
    slug: 'furnace-oil',
    name: 'Furnace Oil (FO)',
    shortDescription:
      'Heavy industrial fuel for boilers, furnaces, manufacturing, and power generation.',
    fullDescription:
      'Heavy petroleum fuel for industrial boilers, furnaces, manufacturing facilities, and power generation plants.',
    specs: [
      { label: 'Density', value: '950–990 kg/m³' },
      { label: 'Flash point', value: 'Above 66°C' },
      { label: 'Grades', value: 'Available in various grades for specific industrial requirements' },
    ],
    iconName: 'local_fire_department',
    imageUrl: stock('1611273426858-450d8e3c9fce'), // industrial port, ship + smoke
    sortOrder: 4,
  },
  {
    slug: 'light-diesel-oil',
    name: 'Light Diesel Oil (LDO)',
    shortDescription:
      'Versatile industrial fuel for burners, boilers, and power generation equipment.',
    fullDescription:
      'Versatile industrial fuel for burners, boilers, and power generation equipment.',
    specs: [
      { label: 'Density', value: '850–900 kg/m³' },
      { label: 'Flash point', value: 'Above 66°C' },
    ],
    iconName: 'oil_barrel',
    imageUrl: stock('1516937941344-00b4e0337589'), // refinery, daytime
    sortOrder: 5,
  },
  {
    slug: 'jet-fuel',
    name: 'Jet Fuel (Jet A-1)',
    shortDescription:
      'Specialized aviation turbine fuel for commercial and military aircraft.',
    fullDescription:
      'Specialized aviation turbine fuel for commercial and military aircraft.',
    specs: [
      { label: 'Density', value: '775–840 kg/m³' },
      { label: 'Minimum flash point', value: '38°C' },
      { label: 'Freezing point', value: 'Not exceeding -47°C' },
    ],
    iconName: 'flight',
    imageUrl: stock('1646191673580-7160942ac198'), // offshore oil platform
    sortOrder: 6,
  },
  {
    slug: 'kerosene-oil',
    name: 'Kerosene Oil (SKO)',
    shortDescription:
      'Refined kerosene for heating, lighting, cooking, and selected industrial uses.',
    fullDescription:
      'Refined product for heating, lighting, cooking, and selected industrial applications.',
    specs: [
      { label: 'Density', value: '780–830 kg/m³' },
      { label: 'Flash point', value: 'Above 38°C' },
    ],
    iconName: 'lightbulb',
    imageUrl: stock('1516199423456-1f1e91b06f25'), // pumpjack at red sunset
    sortOrder: 7,
  },
  {
    slug: 'bitumen-asphalt',
    name: 'Bitumen / Asphalt',
    shortDescription:
      'Heavy petroleum derivative for road construction, paving, roofing, and waterproofing.',
    fullDescription:
      'Heavy petroleum derivative for road construction, paving, roofing, and waterproofing.',
    specs: [
      // VERIFIED penetration grades — NOT the Stitch "VG-10/VG-30" error.
      { label: 'Penetration grades', value: '40/50, 60/70, 80/100' },
      { label: 'Flash point', value: 'Generally exceeding 230°C' },
    ],
    iconName: 'add_road',
    imageUrl: stock('1504917595217-d4dc5ebe6122'), // welding sparks / heavy industry
    sortOrder: 8,
  },
  {
    slug: 'base-oils',
    name: 'Base Oils',
    shortDescription:
      'High-quality refined base stock used as raw material for lubricants and specialty oils.',
    fullDescription:
      'High-quality refined products serving as raw material for lubricants and specialty oils.',
    specs: [
      // No "Group I/II/III" claim — not present in the source PDF.
      { label: 'Viscosity', value: 'Various viscosity grades' },
      { label: 'Flash point', value: 'Exceeding 200°C' },
      { label: 'Quality', value: 'Low sulphur content, excellent thermal stability' },
      { label: 'Applications', value: 'Automotive, industrial, marine, and energy sectors' },
    ],
    iconName: 'water_drop',
    imageUrl: stock('1624771002998-4aadfd43e7c4'), // pumpjack in green field
    sortOrder: 9,
  },
  {
    slug: 'lubricants-greases',
    name: 'Lubricants & Greases',
    shortDescription:
      'Engineered lubricants and greases that minimize friction, reduce wear, and protect equipment.',
    fullDescription:
      'Engineered products to minimize friction, reduce wear, and protect equipment.',
    specs: [
      { label: 'Range', value: 'Wide range of viscosity grades and formulations' },
      { label: 'Performance', value: 'High flash points, strong oxidation resistance, advanced additive packages' },
    ],
    iconName: 'build',
    imageUrl: stock('1565043666747-69f6646db940'), // row of cars at dealership
    sortOrder: 10,
  },
  {
    slug: 'naphtha',
    name: 'Naphtha',
    shortDescription:
      'Light hydrocarbon used as petrochemical feedstock, solvent, and fuel-blending component.',
    fullDescription:
      'Light hydrocarbon product used as petrochemical feedstock, solvent, and fuel-blending component.',
    specs: [
      { label: 'Density', value: '650–750 kg/m³' },
      { label: 'Volatility', value: 'Low flash point (volatile)' },
      { label: 'Applications', value: 'Petrochemicals, plastics, fertilizers, industrial chemicals' },
    ],
    iconName: 'science',
    imageUrl: stock('1473341304170-971dccb5ac1e'), // power transmission lines at sunset
    sortOrder: 11,
  },
  {
    slug: 'mineral-turpentine-oil',
    name: 'Mineral Turpentine Oil (MTO)',
    shortDescription:
      'Petroleum-derived solvent for paints, coatings, printing, rubber, adhesives, and chemicals.',
    fullDescription:
      'Petroleum-derived solvent for paint, coatings, printing, rubber, adhesive, and chemical industries. Clear, colorless liquid with characteristic hydrocarbon odor.',
    specs: [
      { label: 'Density', value: '770–800 kg/m³ at 15°C' },
      { label: 'Flash point', value: 'Between 38°C and 60°C, depending on grade/composition' },
      { label: 'Properties', value: 'Excellent solvency, controlled evaporation, low residue formation' },
    ],
    iconName: 'format_color_fill',
    imageUrl: stock('1487875961445-47a00398c267'), // wind turbines
    sortOrder: 12,
  },
]

const industries: IndustrySeed[] = [
  {
    slug: 'transportation-logistics',
    name: 'Transportation & Logistics',
    description:
      'Fuel supply for trucking fleets, freight operators, logistics companies, public transport operators, and fleet management businesses.',
    iconName: 'local_shipping',
    sortOrder: 1,
  },
  {
    slug: 'oil-gas',
    name: 'Oil & Gas',
    description:
      'Supply of petroleum products, fuels, lubricants, and specialty products to upstream, midstream, and downstream energy sector participants.',
    iconName: 'oil_barrel',
    sortOrder: 2,
  },
  {
    slug: 'power-generation',
    name: 'Power Generation',
    description:
      'Fuel solutions for independent power producers (IPPs), captive power plants, standby generators, and industrial power generation facilities.',
    iconName: 'bolt',
    sortOrder: 3,
  },
  {
    slug: 'manufacturing-industrial-processing',
    name: 'Manufacturing & Industrial Processing',
    description:
      'Reliable supply of diesel, furnace oil, lubricants, and specialty petroleum products to manufacturing plants and industrial operations.',
    iconName: 'precision_manufacturing',
    sortOrder: 4,
  },
  {
    slug: 'cement-industry',
    name: 'Cement Industry',
    description:
      'Energy and fuel solutions for cement manufacturing plants, clinker production facilities, and associated logistics operations.',
    iconName: 'foundation',
    sortOrder: 5,
  },
  {
    slug: 'steel-metal-processing',
    name: 'Steel & Metal Processing',
    description:
      'Supply of fuels and industrial lubricants for steel mills, foundries, metal fabrication plants, and engineering industries.',
    iconName: 'hardware',
    sortOrder: 6,
  },
  {
    slug: 'textile-industry',
    name: 'Textile Industry',
    description:
      'Fuel and energy solutions for textile mills, spinning units, weaving facilities, dyeing operations, and garment manufacturers.',
    iconName: 'checkroom',
    sortOrder: 7,
  },
  {
    slug: 'chemical-petrochemical-industry',
    name: 'Chemical & Petrochemical Industry',
    description:
      'Supply of solvents, naphtha, fuels, and specialty petroleum products for the chemical and petrochemical processing sector.',
    iconName: 'science',
    sortOrder: 8,
  },
  {
    slug: 'glass-industry',
    name: 'Glass Industry',
    description:
      'Fuel solutions for glass manufacturing plants, processing facilities, and related industrial operations.',
    iconName: 'window',
    sortOrder: 9,
  },
  {
    slug: 'ceramics-tiles-industry',
    name: 'Ceramics & Tiles Industry',
    description:
      'Reliable fuel supply for kilns, furnaces, and manufacturing processes within the ceramics and tile production sector.',
    iconName: 'grid_view',
    sortOrder: 10,
  },
  {
    slug: 'food-beverage-industry',
    name: 'Food & Beverage Industry',
    description:
      'Energy solutions for food processing plants, beverage manufacturers, cold storage facilities, and distribution networks.',
    iconName: 'restaurant',
    sortOrder: 11,
  },
  {
    slug: 'agriculture-agribusiness',
    name: 'Agriculture & Agribusiness',
    description:
      'Fuel support for agricultural machinery, irrigation systems, farm operations, fertilizer production, and agro-processing facilities.',
    iconName: 'agriculture',
    sortOrder: 12,
  },
  {
    slug: 'mining-minerals',
    name: 'Mining & Minerals',
    description:
      'Fuel and lubricant supply for mining equipment, mineral extraction operations, and quarrying activities.',
    iconName: 'terrain',
    sortOrder: 13,
  },
  {
    slug: 'construction-infrastructure',
    name: 'Construction & Infrastructure',
    description:
      'Fuel support for heavy machinery, earthmoving equipment, road construction projects, infrastructure development, and contractor operations.',
    iconName: 'engineering',
    sortOrder: 14,
  },
  {
    slug: 'commercial-retail-sector',
    name: 'Commercial & Retail Sector',
    description:
      'Energy supply solutions for commercial enterprises, retail fuel stations, shopping centers, and business facilities.',
    iconName: 'storefront',
    sortOrder: 15,
  },
]

async function main() {
  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: { ...p, specs: p.specs as unknown as Prisma.InputJsonValue },
      create: { ...p, specs: p.specs as unknown as Prisma.InputJsonValue },
    })
  }

  for (const i of industries) {
    await prisma.industry.upsert({
      where: { slug: i.slug },
      update: i,
      create: i,
    })
  }

  console.log(
    `Seeded ${products.length} products and ${industries.length} industries.`,
  )
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
