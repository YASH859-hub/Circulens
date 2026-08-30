export type WasteType = 
  | 'Rice Husk'
  | 'Sawdust'
  | 'Textile Dye Sludge'
  | 'Whey'
  | 'Food Processing Residue'
  | 'Agricultural Biomass'
  | 'Other';

export interface WasteProfile {
  id: string;
  type: WasteType;
  quantity: number; // kg/week
  location: string;
  currentDisposal: string;
  equipment: string[];
  characteristics?: {
    moisture?: string;
    ph?: string;
    composition?: string;
    contamination?: string;
  };
}

export interface Pathway {
  id: string;
  title: string;
  feasibility: number; // 0-100
  technicalFeasibility: string;
  economicPotential: string;
  environmentalBenefit: string;
  processingComplexity: string;
  evidenceConfidence: string;
  confidenceScore: number;
  assumptions: string[];
  whyReason: string;
  whyNotReason?: string;
  status: 'Recommended' | 'Possible' | 'Not Recommended';
}

export interface BusinessMatch {
  id: string;
  name: string;
  distance: number; // km
  materialCompatibility: number;
  quantityCompatibility: number;
  logistics: 'Low' | 'Moderate' | 'High';
  overallMatch: number;
  lat: number;
  lng: number;
}

export const DEMO_PROFILES: Record<string, WasteProfile> = {
  rice: {
    id: 'demo-rice',
    type: 'Rice Husk',
    quantity: 500,
    location: 'Pune Industrial Cluster',
    currentDisposal: 'Burning',
    equipment: ['Basic processing'],
    characteristics: {
      moisture: 'Low (approx 10%)',
      composition: 'High silica content'
    }
  },
  dye: {
    id: 'demo-dye',
    type: 'Textile Dye Sludge',
    quantity: 300,
    location: 'Tiruppur Cluster',
    currentDisposal: 'Landfill',
    equipment: ['None'],
    characteristics: {
      contamination: 'High heavy metals'
    }
  },
  whey: {
    id: 'demo-whey',
    type: 'Whey',
    quantity: 800,
    location: 'Anand Dairy Hub',
    currentDisposal: 'Third-party disposal',
    equipment: ['Heating'],
    characteristics: {
      ph: 'Acidic (4.5)'
    }
  },
  sawdust: {
    id: 'demo-sawdust',
    type: 'Sawdust',
    quantity: 700,
    location: 'Yamunanagar Timber Hub',
    currentDisposal: 'Burning',
    equipment: ['Grinding'],
  }
};

export const DEMO_PATHWAYS_RICE: Pathway[] = [
  {
    id: 'p1',
    title: 'Silica-Rich Material Recovery',
    feasibility: 86,
    technicalFeasibility: 'High',
    economicPotential: 'High',
    environmentalBenefit: 'Significant CO2 reduction vs virgin silica',
    processingComplexity: 'Moderate',
    evidenceConfidence: 'High',
    confidenceScore: 86,
    assumptions: [
      'Actual material composition may vary depending on rice variety.',
      'Moisture level must be strictly controlled before processing.',
      'Experimental validation required before full industrial deployment.'
    ],
    whyReason: 'Strong material compatibility due to high silica content in rice husk. Existing research evidence supports this extraction. Moderate processing requirements fit your current equipment profile.',
    status: 'Recommended'
  },
  {
    id: 'p2',
    title: 'Biochar Production',
    feasibility: 74,
    technicalFeasibility: 'Moderate',
    economicPotential: 'Medium',
    environmentalBenefit: 'Carbon sequestration and soil amendment',
    processingComplexity: 'Moderate',
    evidenceConfidence: 'High',
    confidenceScore: 74,
    assumptions: [
      'Requires investment in a pyrolysis unit.',
      'Local agricultural demand for biochar must be verified.'
    ],
    whyReason: 'A proven pathway for agricultural biomass, offering good environmental benefits, but lower economic yield compared to silica recovery.',
    status: 'Possible'
  },
  {
    id: 'p3',
    title: 'Direct Energy / Boiler Fuel Application',
    feasibility: 43,
    technicalFeasibility: 'Low (Sub-optimal use)',
    economicPotential: 'Low',
    environmentalBenefit: 'Low (Emissions concern)',
    processingComplexity: 'Low',
    evidenceConfidence: 'High',
    confidenceScore: 90,
    assumptions: [
      'Assumes direct combustion without emission controls.'
    ],
    whyReason: 'While technically possible, it destroys the high-value silica content and generates particulate emissions.',
    whyNotReason: 'Low estimated economic value. High environmental emissions. Destroys the valuable chemical structure (silica) that could be recovered for higher value.',
    status: 'Not Recommended'
  }
];

export const DEMO_MATCHES: BusinessMatch[] = [
  {
    id: 'm1',
    name: 'Demo Material Manufacturer C (Silica Extraction Unit)',
    distance: 12,
    materialCompatibility: 92,
    quantityCompatibility: 88,
    logistics: 'Low',
    overallMatch: 91,
    lat: 18.5204,
    lng: 73.8567
  },
  {
    id: 'm2',
    name: 'Demo Bioenergy Unit D',
    distance: 25,
    materialCompatibility: 75,
    quantityCompatibility: 95,
    logistics: 'Moderate',
    overallMatch: 82,
    lat: 18.5314,
    lng: 73.8456
  },
  {
    id: 'm3',
    name: 'Demo Biomass Processor B',
    distance: 8,
    materialCompatibility: 80,
    quantityCompatibility: 70,
    logistics: 'Low',
    overallMatch: 76,
    lat: 18.5100,
    lng: 73.8600
  }
];

export const KNOWLEDGE_BASE = [
  {
    source: 'Rice Husk',
    pathway: 'Silica-rich Material',
    evidence: 'High (Peer-reviewed)',
    processing: 'Thermal treatment & chemical leaching',
    applicability: 'Medium to Large scale',
    status: 'Validated Lab Scale'
  },
  {
    source: 'Rice Husk',
    pathway: 'Biochar',
    evidence: 'High (Industrial)',
    processing: 'Pyrolysis',
    applicability: 'Small to Large scale',
    status: 'Commercially Viable'
  },
  {
    source: 'Whey',
    pathway: 'Biogas',
    evidence: 'High (Industrial)',
    processing: 'Anaerobic Digestion',
    applicability: 'Medium scale',
    status: 'Commercially Viable'
  },
  {
    source: 'Sawdust',
    pathway: 'Particleboard',
    evidence: 'High (Industrial)',
    processing: 'Compression & Resins',
    applicability: 'Large scale',
    status: 'Commercially Viable'
  },
  {
    source: 'Dye Sludge',
    pathway: 'Construction Material Pathway',
    evidence: 'Moderate (Emerging)',
    processing: 'Encapsulation / Calcination',
    applicability: 'Specialized',
    status: 'Pilot Phase'
  }
];
