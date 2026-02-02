import { DiseaseResult } from '@/types/disease';

export const diseaseDatabase: Record<string, DiseaseResult> = {
  blister_blight: {
    id: 'blister_blight',
    name: 'Blister Blight',
    scientificName: 'Exobasidium vexans',
    confidence: 0.92,
    severity: 'high',
    description: 'A serious fungal disease causing white, blister-like spots on young leaves that turn brown and necrotic.',
    symptoms: [
      'Small, pale yellow translucent spots on young leaves',
      'White velvet-like blisters on underside',
      'Leaves become curled and distorted',
      'Brown necrotic patches in advanced stages',
    ],
    causes: [
      'High humidity (above 80%)',
      'Cool temperatures (15-20°C)',
      'Heavy shade and poor air circulation',
      'Continuous wet weather',
    ],
    treatment: {
      immediate: [
        'Remove and destroy infected leaves immediately',
        'Improve air circulation by selective pruning',
        'Apply copper-based fungicide within 24 hours',
        'Avoid overhead irrigation',
      ],
      preventive: [
        'Regular pruning to improve air flow',
        'Apply preventive fungicide before monsoon',
        'Maintain proper shade management',
        'Monitor fields during cool, humid weather',
      ],
      products: [
        {
          name: 'Copper Oxychloride (Blitox)',
          type: 'chemical',
          dosage: '3g per litre of water',
          cost: 'low',
        },
        {
          name: 'Hexaconazole (Contaf)',
          type: 'chemical',
          dosage: '1ml per litre of water',
          cost: 'medium',
        },
        {
          name: 'Neem Oil Spray',
          type: 'organic',
          dosage: '5ml per litre of water',
          cost: 'low',
        },
      ],
      timing: 'Apply early morning or late evening. Repeat every 7-10 days during monsoon.',
    },
  },
  red_rust: {
    id: 'red_rust',
    name: 'Red Rust',
    scientificName: 'Cephaleuros parasiticus',
    confidence: 0.88,
    severity: 'medium',
    description: 'An algal disease causing reddish-brown, rust-like patches on mature leaves, reducing photosynthesis.',
    symptoms: [
      'Orange to reddish-brown velvety patches on leaves',
      'Patches appear raised and rough',
      'Affected leaves turn yellow and drop prematurely',
      'Commonly found on older, shaded leaves',
    ],
    causes: [
      'Poor drainage and waterlogging',
      'Dense shade and high humidity',
      'Lack of proper nutrition (especially potassium)',
      'Old, neglected tea bushes',
    ],
    treatment: {
      immediate: [
        'Prune affected branches and burn',
        'Apply potassium fertilizer to boost immunity',
        'Spray copper fungicide on affected areas',
        'Improve drainage in the field',
      ],
      preventive: [
        'Maintain balanced fertilization program',
        'Regular pruning for better light penetration',
        'Avoid waterlogging in fields',
        'Apply copper spray before monsoon',
      ],
      products: [
        {
          name: 'Copper Hydroxide',
          type: 'chemical',
          dosage: '2g per litre of water',
          cost: 'low',
        },
        {
          name: 'Potassium Sulphate (SOP)',
          type: 'chemical',
          dosage: '50g per bush as soil application',
          cost: 'medium',
        },
        {
          name: 'Bordeaux Mixture',
          type: 'chemical',
          dosage: '1% solution spray',
          cost: 'low',
        },
      ],
      timing: 'Best applied after pruning. Repeat fortnightly during wet season.',
    },
  },
  brown_blight: {
    id: 'brown_blight',
    name: 'Brown Blight',
    scientificName: 'Colletotrichum camelliae',
    confidence: 0.85,
    severity: 'medium',
    description: 'A fungal disease causing brown spots with concentric rings on leaves, leading to defoliation.',
    symptoms: [
      'Small brown spots with dark margins on leaves',
      'Spots enlarge with concentric rings pattern',
      'Leaves turn completely brown in severe cases',
      'Premature leaf fall affecting yield',
    ],
    causes: [
      'Mechanical damage to leaves',
      'High rainfall and humidity',
      'Poor plant nutrition',
      'Stressed plants due to drought or pest damage',
    ],
    treatment: {
      immediate: [
        'Remove severely infected leaves and branches',
        'Apply systemic fungicide spray immediately',
        'Provide foliar nutrition spray',
        'Avoid plucking from infected areas',
      ],
      preventive: [
        'Careful plucking to avoid leaf damage',
        'Balanced NPK fertilization',
        'Regular field sanitation',
        'Preventive spray after heavy rains',
      ],
      products: [
        {
          name: 'Carbendazim (Bavistin)',
          type: 'chemical',
          dosage: '1g per litre of water',
          cost: 'low',
        },
        {
          name: 'Mancozeb (Dithane)',
          type: 'chemical',
          dosage: '2.5g per litre of water',
          cost: 'low',
        },
        {
          name: 'Trichoderma viride',
          type: 'biological',
          dosage: '5g per litre of water',
          cost: 'medium',
        },
      ],
      timing: 'Apply immediately after detecting symptoms. Follow up every 7 days for 3 applications.',
    },
  },
  healthy: {
    id: 'healthy',
    name: 'Healthy Leaf',
    scientificName: 'Camellia sinensis',
    confidence: 0.95,
    severity: 'low',
    description: 'The leaf appears healthy with no visible signs of disease. Continue regular maintenance practices.',
    symptoms: [
      'Uniform green coloration',
      'No spots, blisters or discoloration',
      'Leaves are firm and properly shaped',
      'Good leaf texture and shine',
    ],
    causes: [],
    treatment: {
      immediate: [
        'No immediate action required',
        'Continue regular monitoring',
        'Maintain current management practices',
      ],
      preventive: [
        'Regular balanced fertilization',
        'Proper shade management',
        'Timely pruning and plucking',
        'Monitor for early signs of pests/diseases',
      ],
      products: [
        {
          name: 'NPK Fertilizer (10:26:26)',
          type: 'chemical',
          dosage: '30-40g per bush monthly',
          cost: 'medium',
        },
        {
          name: 'Neem Cake',
          type: 'organic',
          dosage: '100g per bush every 3 months',
          cost: 'low',
        },
      ],
      timing: 'Apply fertilizers during active growth period. Avoid during heavy rains.',
    },
  },
};

export const getRandomDisease = (): DiseaseResult => {
  const diseases = Object.values(diseaseDatabase);
  return diseases[Math.floor(Math.random() * diseases.length)];
};
