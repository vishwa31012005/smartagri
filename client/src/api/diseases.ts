import api from './api';
import { Disease } from '@/types/disease';

// Description: Get all diseases information
// Endpoint: GET /api/diseases
// Request: {}
// Response: { diseases: Disease[] }
export const getDiseases = async (): Promise<{ diseases: Disease[] }> => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        diseases: [
          {
            id: 'bacterial_leaf_blight',
            name: 'Bacterial Leaf Blight',
            scientificName: 'Xanthomonas oryzae',
            description: 'A bacterial disease causing water-soaked lesions that turn yellow-white. Most common during warm, humid conditions.',
            symptoms: [
              'Water-soaked lesions on leaf tips and edges',
              'Yellow to white dried leaves',
              'Bacterial ooze visible in morning',
              'Wilting of young leaves'
            ],
            causes: [
              'Warm and humid weather conditions',
              'Excessive nitrogen fertilization',
              'Poor field drainage',
              'Infected seeds or plant debris'
            ],
            treatment: [
              'Remove and destroy infected plants immediately',
              'Apply copper-based bactericide (e.g., Kocide 3000)',
              'Improve field drainage to reduce moisture',
              'Apply balanced NPK fertilizer to strengthen plants',
              'Spray streptomycin sulfate (500 ppm) every 7 days'
            ],
            prevention: [
              'Use resistant rice varieties',
              'Avoid excessive nitrogen fertilizer',
              'Maintain proper plant spacing',
              'Clean tools between uses',
              'Use disease-free seeds'
            ],
            recoveryTime: '2-3 weeks with consistent treatment',
            severity: 'Severe',
            imageUrl: '/images/diseases/bacterial_leaf_blight.jpg'
          },
          {
            id: 'brown_spot',
            name: 'Brown Spot',
            scientificName: 'Bipolaris oryzae',
            description: 'A fungal disease characterized by circular brown spots with gray centers on leaves and grains.',
            symptoms: [
              'Circular brown spots with gray centers',
              'Spots appear on leaves, leaf sheaths, and grains',
              'Numerous spots can cause leaf withering',
              'Reduced grain quality'
            ],
            causes: [
              'Nutrient deficiency in soil',
              'High humidity and temperature',
              'Poor soil conditions',
              'Drought stress'
            ],
            treatment: [
              'Apply fungicides like Mancozeb or Carbendazim',
              'Improve soil fertility with organic matter',
              'Ensure adequate potassium fertilization',
              'Remove infected plant debris',
              'Apply foliar sprays of micronutrients'
            ],
            prevention: [
              'Use certified disease-free seeds',
              'Maintain balanced soil nutrition',
              'Ensure proper water management',
              'Practice crop rotation',
              'Apply silicon fertilizers'
            ],
            recoveryTime: '3-4 weeks',
            severity: 'Moderate',
            imageUrl: '/images/diseases/brown_spot.jpg'
          },
          {
            id: 'leaf_blast',
            name: 'Leaf Blast',
            scientificName: 'Pyricularia oryzae',
            description: 'A serious fungal disease causing diamond-shaped lesions with gray centers and brown margins.',
            symptoms: [
              'Diamond-shaped lesions with gray centers',
              'Brown margins around lesions',
              'Lesions can merge causing leaf death',
              'Affects leaves at all growth stages'
            ],
            causes: [
              'High humidity and moderate temperatures',
              'Excessive nitrogen application',
              'Dense plant population',
              'Prolonged leaf wetness'
            ],
            treatment: [
              'Apply Tricyclazole or Isoprothiolane fungicides',
              'Reduce nitrogen fertilizer application',
              'Improve air circulation in field',
              'Remove severely infected plants',
              'Apply systemic fungicides preventively'
            ],
            prevention: [
              'Use blast-resistant varieties',
              'Avoid excessive nitrogen',
              'Maintain proper plant spacing',
              'Drain fields periodically',
              'Apply silicon amendments'
            ],
            recoveryTime: '2-3 weeks',
            severity: 'Severe',
            imageUrl: '/images/diseases/leaf_blast.jpg'
          },
          {
            id: 'leaf_scald',
            name: 'Leaf Scald',
            scientificName: 'Microdochium oryzae',
            description: 'A fungal disease causing large irregular brown blotches with wavy borders on leaves.',
            symptoms: [
              'Large irregular brown blotches',
              'Wavy borders on lesions',
              'Lesions start from leaf tips',
              'Affected areas have zonate patterns'
            ],
            causes: [
              'Cool temperatures and high humidity',
              'Shaded conditions',
              'Poor air circulation',
              'Excessive plant density'
            ],
            treatment: [
              'Apply Propiconazole or Azoxystrobin',
              'Improve field drainage',
              'Reduce plant density',
              'Remove infected leaves',
              'Apply balanced fertilizers'
            ],
            prevention: [
              'Use resistant varieties',
              'Maintain proper spacing',
              'Ensure good air circulation',
              'Avoid over-irrigation',
              'Practice field sanitation'
            ],
            recoveryTime: '3-4 weeks',
            severity: 'Moderate',
            imageUrl: '/images/diseases/leaf_scald.jpg'
          },
          {
            id: 'narrow_brown_spot',
            name: 'Narrow Brown Spot',
            scientificName: 'Cercospora oryzae',
            description: 'A fungal disease producing narrow brown lesions parallel to leaf veins.',
            symptoms: [
              'Narrow brown lesions parallel to veins',
              'Lesions are linear and elongated',
              'Reddish-brown color',
              'Can affect leaf sheaths'
            ],
            causes: [
              'Nutrient imbalance',
              'High humidity',
              'Poor soil conditions',
              'Stress conditions'
            ],
            treatment: [
              'Apply Mancozeb or Copper oxychloride',
              'Improve soil fertility',
              'Apply potassium fertilizers',
              'Remove infected debris',
              'Ensure proper nutrition'
            ],
            prevention: [
              'Maintain balanced nutrition',
              'Use healthy seeds',
              'Practice crop rotation',
              'Improve soil health',
              'Monitor nutrient levels'
            ],
            recoveryTime: '2-3 weeks',
            severity: 'Mild',
            imageUrl: '/images/diseases/narrow_brown_spot.jpg'
          },
          {
            id: 'neck_blast',
            name: 'Neck Blast',
            scientificName: 'Pyricularia oryzae',
            description: 'A severe form of blast affecting the panicle neck, causing complete grain loss.',
            symptoms: [
              'Dark brown to black lesions on neck',
              'Panicle falls over or breaks',
              'Grains remain unfilled',
              'Complete yield loss in affected panicles'
            ],
            causes: [
              'Same pathogen as leaf blast',
              'High humidity during flowering',
              'Excessive nitrogen',
              'Susceptible growth stage'
            ],
            treatment: [
              'Apply Tricyclazole at booting stage',
              'Use systemic fungicides',
              'Remove infected panicles',
              'Reduce nitrogen application',
              'Improve field drainage'
            ],
            prevention: [
              'Use resistant varieties',
              'Apply preventive fungicides',
              'Balanced fertilization',
              'Proper water management',
              'Monitor during critical stages'
            ],
            recoveryTime: 'Cannot recover - prevent future infections',
            severity: 'Severe',
            imageUrl: '/images/diseases/neck_blast.jpg'
          },
          {
            id: 'rice_hispa',
            name: 'Rice Hispa',
            scientificName: 'Dicladispa armigera',
            description: 'An insect pest causing white streaks on leaves by scraping the upper surface.',
            symptoms: [
              'White parallel streaks on leaves',
              'Leaves appear papery',
              'Grubs mine between leaf surfaces',
              'Reduced photosynthesis'
            ],
            causes: [
              'Insect infestation',
              'Dense plant population',
              'Presence of weeds',
              'Favorable weather conditions'
            ],
            treatment: [
              'Apply Chlorpyrifos or Cartap hydrochloride',
              'Remove and destroy affected leaves',
              'Use light traps to catch adults',
              'Apply neem-based insecticides',
              'Drain field to expose larvae'
            ],
            prevention: [
              'Maintain proper spacing',
              'Remove weeds regularly',
              'Use resistant varieties',
              'Avoid over-fertilization',
              'Monitor regularly for early detection'
            ],
            recoveryTime: '1-2 weeks after treatment',
            severity: 'Moderate',
            imageUrl: '/images/diseases/rice_hispa.jpg'
          },
          {
            id: 'sheath_blight',
            name: 'Sheath Blight',
            scientificName: 'Rhizoctonia solani',
            description: 'A fungal disease causing oval or irregular greenish-gray lesions on leaf sheaths.',
            symptoms: [
              'Oval greenish-gray lesions on sheaths',
              'Lesions have brown margins',
              'Can spread to leaves and panicles',
              'White fungal growth visible'
            ],
            causes: [
              'High humidity and temperature',
              'Dense plant canopy',
              'Excessive nitrogen',
              'Poor air circulation'
            ],
            treatment: [
              'Apply Validamycin or Hexaconazole',
              'Reduce nitrogen application',
              'Improve air circulation',
              'Drain water periodically',
              'Remove lower infected leaves'
            ],
            prevention: [
              'Use moderate nitrogen levels',
              'Maintain proper spacing',
              'Ensure good drainage',
              'Practice crop rotation',
              'Use silicon amendments'
            ],
            recoveryTime: '3-4 weeks',
            severity: 'Moderate',
            imageUrl: '/images/diseases/sheath_blight.jpg'
          },
          {
            id: 'tungro',
            name: 'Tungro',
            scientificName: 'Rice tungro bacilliform virus',
            description: 'A viral disease transmitted by leafhoppers causing yellow-orange discoloration.',
            symptoms: [
              'Yellow to orange leaf discoloration',
              'Stunted plant growth',
              'Reduced tillering',
              'Delayed flowering or no flowering'
            ],
            causes: [
              'Transmitted by green leafhoppers',
              'Infected plant material',
              'High leafhopper population',
              'Continuous rice cropping'
            ],
            treatment: [
              'Remove and destroy infected plants',
              'Control leafhopper vectors with insecticides',
              'Apply Imidacloprid or Thiamethoxam',
              'No cure - focus on prevention',
              'Isolate infected areas'
            ],
            prevention: [
              'Use resistant varieties',
              'Control leafhopper population',
              'Avoid continuous cropping',
              'Use virus-free seeds',
              'Synchronize planting dates'
            ],
            recoveryTime: 'No recovery - remove infected plants',
            severity: 'Severe',
            imageUrl: '/images/diseases/tungro.jpg'
          },
          {
            id: 'healthy',
            name: 'Healthy Leaf',
            scientificName: 'N/A',
            description: 'A healthy rice leaf showing normal green color and no signs of disease or pest damage.',
            symptoms: [
              'Uniform green color',
              'No spots or lesions',
              'Normal leaf structure',
              'Vigorous growth'
            ],
            causes: [
              'Proper nutrition',
              'Good water management',
              'Disease-free environment',
              'Optimal growing conditions'
            ],
            treatment: [
              'Continue current management practices',
              'Maintain balanced fertilization',
              'Monitor regularly for any changes',
              'Ensure proper irrigation',
              'Practice preventive measures'
            ],
            prevention: [
              'Use quality seeds',
              'Maintain soil health',
              'Practice integrated pest management',
              'Ensure proper spacing',
              'Regular field monitoring'
            ],
            recoveryTime: 'N/A - Already healthy',
            severity: 'Mild',
            imageUrl: '/images/diseases/healthy.jpg'
          }
        ]
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/diseases');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get disease by ID
// Endpoint: GET /api/diseases/:id
// Request: { id: string }
// Response: { disease: Disease }
export const getDiseaseById = async (id: string): Promise<{ disease: Disease }> => {
  // Mocking the response
  const allDiseases = await getDiseases();
  const disease = allDiseases.diseases.find(d => d.id === id);
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (disease) {
        resolve({ disease });
      } else {
        reject(new Error('Disease not found'));
      }
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/diseases/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};