export interface CustomerIntelligenceData {
  region: string
  sNo: number
  companyName: string
  endUserType: string
  headquartersAddress: string
  yearsOfExistence: number
  serviceArea: string
  name: string
  decisionRole: string
  emailId: string
  website: string
  telephone: string
  typeOfProductRequired: string
  primaryUseCase: string
  estimatedAnnualVolume: number
  replacementCycle: string
  existingBrandsUsed: string
  certifications: string
  qualityPreference: string
  priceSensitivity: string
  sustainabilityPreference: string
  demandScore: number
  fitScore: number
  leadPotential: string
}

const regions = ["Northeast", "Midwest", "South", "West"]

const endUserTypes = [
  "Municipal Water Utilities",
  "Private Water Utilities",
  "Public Works Departments",
  "Civil & Water Infrastructure Contractors",
  "Industrial Facilities",
  "Commercial Plumbing Contractors",
  "Distributors & Waterworks Wholesalers"
]

const productTypes = [
  "Pipe Repair & Connection Products",
  "Restraint Couplings",
  "Corporation Stops",
  "Curb Valves & Boxes",
  "Valve Solutions",
  "Hydrants & Flow Control",
  "Leak Detection & Condition Assessment"
]

const primaryUseCases = [
  "Water Main Repairs",
  "Wastewater / Sewer Pipe Repairs",
  "Valve Replacement / Leak Repair",
  "Hydrant Repairs / Flow Control",
  "Clamps / Couplings / Fittings",
  "Leak Detection / Monitoring",
  "Emergency / Planned Rehabilitation"
]

const qualityPreferences = [
  "High Durability / Long Life",
  "Brand Specific / Trusted Manufacturers",
  "Cost-Effective / Budget-Friendly",
  "Premium / High-End Products",
  "Standard / Mid-Range Quality"
]

const priceSensitivities = [
  "High (Budget-Conscious)",
  "Medium (Balanced)",
  "Low (Premium Focus)",
  "Very High (Cost-Driven)",
  "Moderate (Quality-First)"
]

const leadPotentials = ["Hot", "Warm", "Cold"]

const decisionRoles = [
  "Procurement Manager",
  "Utility Supervisor",
  "Maintenance Head",
  "Engineering Manager",
  "Operations Director",
  "Infrastructure Manager",
  "Project Manager"
]

const existingBrands = [
  "Mueller",
  "Smith-Blair",
  "Romac",
  "Dresser",
  "Ford Meter Box",
  "American Flow Control",
  "Mueller Systems",
  "Echologics",
  "JCM Industries",
  "Krausz"
]

const replacementCycles = [
  "Low (1-2 years)",
  "Medium (3-5 years)",
  "High (5+ years)"
]

const certifications = [
  "NSF/ANSI 61 (Drinking Water)",
  "AWWA C111/A21.11",
  "UL / FM Approved",
  "ISO 9001:2015",
  "ANSI/NSF 372 (Lead-Free)"
]

const sustainabilityPreferences = [
  "High (Green / Sustainable Preferred)",
  "Medium (Consideration for Eco-Friendly)",
  "Low (Standard Products Acceptable)",
  "Very High (Only Eco-Certified)",
  "Moderate (Some Environmental Concern)"
]

const companyNames = [
  "Michels Corporation",
  "Aegion Corporation",
  "Murphy Pipeline Contractors",
  "Insituform Technologies",
  "KCI Infrastructure Services",
  "Layne Inliner",
  "Spiniello Companies",
  "Northwest Pipe Company",
  "SAK Construction",
  "Miller Pipeline",
  "Midwest Mole",
  "Precision Pipeline",
  "Advanced Drainage Systems",
  "Sundt Construction",
  "Kiewit Infrastructure",
  "Granite Construction",
  "Zachry Group",
  "MasTec Utility Services",
  "Primoris Services",
  "Quanta Services"
]

const firstNames = ["John", "Sarah", "Michael", "Emily", "David", "Jessica", "Robert", "Amanda", "James", "Lisa", "William", "Ashley", "Richard", "Michelle", "Joseph", "Kimberly", "Thomas", "Amy", "Ahmed", "Patel", "Maria", "Carlos", "Priya", "Chen"]

const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Patel", "Singh", "Wang", "Chen"]

const citiesByRegion: Record<string, string[]> = {
  "Northeast": ["New York, NY", "Philadelphia, PA", "Boston, MA", "Newark, NJ", "Hartford, CT", "Portland, ME"],
  "Midwest": ["Chicago, IL", "Columbus, OH", "Detroit, MI", "Milwaukee, WI", "Minneapolis, MN", "Indianapolis, IN"],
  "South": ["Houston, TX", "Miami, FL", "Atlanta, GA", "Charlotte, NC", "Richmond, VA", "Nashville, TN"],
  "West": ["Los Angeles, CA", "Seattle, WA", "Portland, OR", "Denver, CO", "Phoenix, AZ", "Las Vegas, NV"]
}

function seededRandom(seed: number): () => number {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

function randomElement<T>(arr: T[], random: () => number): T {
  return arr[Math.floor(random() * arr.length)]
}

function randomInt(min: number, max: number, random: () => number): number {
  return Math.floor(random() * (max - min + 1)) + min
}

function generateEmail(firstName: string, lastName: string, companyName: string): string {
  const domain = companyName.toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 15) + '.com'
  const formats = [
    `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`,
    `${firstName.toLowerCase()}${lastName.toLowerCase()}@${domain}`,
    `${firstName[0].toLowerCase()}${lastName.toLowerCase()}@${domain}`,
    `${firstName.toLowerCase()}@${domain}`
  ]
  return formats[Math.floor(Math.random() * formats.length)]
}

function generatePhone(random: () => number): string {
  const areaCode = randomInt(200, 999, random)
  const prefix = randomInt(100, 999, random)
  const lineNum = randomInt(1000, 9999, random)
  return `+1-${areaCode}-${prefix}-${lineNum}`
}

function generateWebsite(companyName: string): string {
  const domain = companyName.toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 20) + '.com'
  return `https://www.${domain}`
}

function generateAddress(region: string, city: string, random: () => number): string {
  const streetNumbers = randomInt(100, 9999, random)
  const streetNames = ["Main St", "Commerce Blvd", "Industrial Ave", "Business Park", "Trade Center", "Commercial Dr", "Enterprise Way", "Corporate Blvd"]
  const street = randomElement(streetNames, random)
  return `${streetNumbers} ${street}, ${city}, ${region}`
}

// Remove these functions - we'll generate numbers directly

export function generateCustomerIntelligenceData(): CustomerIntelligenceData[] {
  const data: CustomerIntelligenceData[] = []

  const totalRecords = 150

  for (let i = 0; i < totalRecords; i++) {
    const seed = i * 1000 + 12345
    const random = seededRandom(seed)

    const region = randomElement(regions, random)
    const city = randomElement(citiesByRegion[region], random)
    const companyName = randomElement(companyNames, random)
    const endUserType = randomElement(endUserTypes, random)
    const firstName = randomElement(firstNames, random)
    const lastName = randomElement(lastNames, random)
    const name = `${firstName} ${lastName}`
    const decisionRole = randomElement(decisionRoles, random)
    const emailId = generateEmail(firstName, lastName, companyName)
    const website = generateWebsite(companyName)
    const telephone = generatePhone(random)
    const address = generateAddress(region, city, random)
    const yearsOfExistence = randomInt(5, 50, random)

    const population = randomInt(100, 900, random)
    const serviceArea = `${population}k population`

    const typeOfProductRequired = randomElement(productTypes, random)
    const primaryUseCase = randomElement(primaryUseCases, random)
    const estimatedAnnualVolume = randomInt(1000, 9000, random) + 1000
    const replacementCycle = randomElement(replacementCycles, random)

    // Select 1-3 brands
    const numBrands = randomInt(1, 3, random)
    const selectedBrands: string[] = []
    for (let j = 0; j < numBrands; j++) {
      const brand = randomElement(existingBrands, random)
      if (!selectedBrands.includes(brand)) {
        selectedBrands.push(brand)
      }
    }
    const existingBrandsUsed = selectedBrands.join(", ")

    const certification = randomElement(certifications, random)
    const qualityPreference = randomElement(qualityPreferences, random)
    const priceSensitivity = randomElement(priceSensitivities, random)
    const sustainabilityPreference = randomElement(sustainabilityPreferences, random)
    const demandScore = randomInt(1, 5, random)
    const fitScore = randomInt(1, 5, random)

    // Generate lead potential based on scores and volume
    let leadPotential = "Cold"
    const avgScore = (demandScore + fitScore) / 2
    if (avgScore >= 4 && estimatedAnnualVolume > 5000) {
      leadPotential = "Hot"
    } else if (avgScore >= 3 && estimatedAnnualVolume > 3000) {
      leadPotential = "Warm"
    }

    data.push({
      region,
      sNo: i + 1,
      companyName,
      endUserType,
      headquartersAddress: address,
      yearsOfExistence,
      serviceArea,
      name,
      decisionRole,
      emailId,
      website,
      telephone,
      typeOfProductRequired,
      primaryUseCase,
      estimatedAnnualVolume,
      replacementCycle,
      existingBrandsUsed,
      certifications: certification,
      qualityPreference,
      priceSensitivity,
      sustainabilityPreference,
      demandScore,
      fitScore,
      leadPotential
    })
  }

  return data
}

let dataCache: CustomerIntelligenceData[] | null = null

export function getCustomerIntelligenceData(): CustomerIntelligenceData[] {
  if (!dataCache) {
    try {
      dataCache = generateCustomerIntelligenceData()
    } catch (error) {
      console.error('Error generating customer intelligence data:', error)
      dataCache = []
    }
  }
  return dataCache
}

export function clearCustomerIntelligenceCache(): void {
  dataCache = null
}


