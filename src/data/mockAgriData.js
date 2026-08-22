/**
 * AgriN — Regenerative Agricultural Intelligence Platform
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

// Mock Data for AgriN Regenerative Agricultural Intelligence Platform

export const BRICS_COUNTRIES = [
  { id: 'IN', name: 'India', flag: '🇮🇳', region: 'Punjab / Indo-Gangetic Plains', lat: 30.9010, lng: 75.8573, defaultCrop: 'Wheat & Rice' },
  { id: 'BR', name: 'Brazil', flag: '🇧🇷', region: 'Cerrado / Mato Grosso', lat: -12.6427, lng: -55.4243, defaultCrop: 'Soybean & Maize' },
  { id: 'RU', name: 'Russia', flag: '🇷🇺', region: 'Krasnodar / Black Soil Zone', lat: 45.0355, lng: 38.9753, defaultCrop: 'Winter Wheat & Sunflower' },
  { id: 'CN', name: 'China', flag: '🇨🇳', region: 'Heilongjiang / Northeast Plain', lat: 45.7500, lng: 126.6500, defaultCrop: 'Corn & Soybean' },
  { id: 'ZA', name: 'South Africa', flag: '🇿🇦', region: 'Free State / Highveld', lat: -28.4541, lng: 26.7968, defaultCrop: 'Maize & Sorghum' },
  { id: 'EG', name: 'Egypt', flag: '🇪🇬', region: 'Nile Delta / Beheira', lat: 31.0335, lng: 30.4654, defaultCrop: 'Cotton & Wheat' },
  { id: 'ET', name: 'Ethiopia', flag: '🇪🇹', region: 'Oromia / Rift Valley', lat: 7.5460, lng: 38.6521, defaultCrop: 'Teff & Coffee' },
  { id: 'IR', name: 'Iran', flag: '🇮🇷', region: 'Fars / Khuzestan', lat: 29.6103, lng: 52.5311, defaultCrop: 'Wheat & Pistachio' },
  { id: 'AE', name: 'UAE', flag: '🇦🇪', region: 'Al Ain Oasis & Arid Hydroponics', lat: 24.2075, lng: 55.7447, defaultCrop: 'Dates & Saline Forage' }
];

export const REGIONAL_FARM_LOCATIONS = [
  { id: 'farm-1', name: 'Indo-Gangetic Soil Zone #4', country: 'India', lat: 30.9010, lng: 75.8573, ndvi: 0.78, moisture: '34%', temp: '28°C', ph: 6.8, nitrogen: 'Optimal (145 kg/ha)' },
  { id: 'farm-2', name: 'Cerrado Carbon Sync Farm', country: 'Brazil', lat: -12.6427, lng: -55.4243, ndvi: 0.82, moisture: '41%', temp: '31°C', ph: 6.2, nitrogen: 'High (180 kg/ha)' },
  { id: 'farm-3', name: 'Kuban Steppe Organic Plot', country: 'Russia', lat: 45.0355, lng: 38.9753, ndvi: 0.69, moisture: '29%', temp: '22°C', ph: 7.1, nitrogen: 'Moderate (120 kg/ha)' },
  { id: 'farm-4', name: 'Songnen Regenerative Basin', country: 'China', lat: 45.7500, lng: 126.6500, ndvi: 0.75, moisture: '38%', temp: '24°C', ph: 6.5, nitrogen: 'Optimal (155 kg/ha)' },
  { id: 'farm-5', name: 'Free State Maize & Vetch Cluster', country: 'South Africa', lat: -28.4541, lng: 26.7968, ndvi: 0.63, moisture: '22%', temp: '26°C', ph: 6.0, nitrogen: 'Low (95 kg/ha)' }
];

export const LANGUAGES = [
  { code: 'EN', name: 'English', label: 'English' },
  { code: 'HI', name: 'Hindi', label: 'हिंदी' },
  { code: 'ZH', name: 'Mandarin', label: '中文' },
  { code: 'PT', name: 'Portuguese', label: 'Português' },
  { code: 'RU', name: 'Russian', label: 'Русский' },
  { code: 'ES', name: 'Spanish', label: 'Español' }
];

export const AI_ADVISORIES = {
  EN: [
    { id: 1, type: 'irrigation', title: 'Smart Moisture Advisory', severity: 'warning', text: 'Topsoil moisture at 28%. Delay irrigation by 24h as convective rain (18mm) is forecasted for tomorrow evening.' },
    { id: 2, type: 'soil', title: 'Bio-Fertilizer Recommendation', severity: 'success', text: 'Foliar spray of Rhizobium microbial inoculum recommended for legume cover crop. Avoid synthetic urea to protect mycorrhizal fungal network.' },
    { id: 3, type: 'pest', title: 'Pest Risk Warning: Fall Armyworm', severity: 'danger', text: 'Warm humidity in your sector increases pest risk. Deploy pheromone traps and apply Bacillus thuringiensis (Bt) spray.' }
  ],
  HI: [
    { id: 1, type: 'irrigation', title: 'स्मार्ट सिंचाई सलाह', severity: 'warning', text: 'मृदा नमी 28% पर है। कल शाम 18mm बारिश का अनुमान है, इसलिए सिंचाई 24 घंटे के लिए स्थगित करें।' },
    { id: 2, type: 'soil', title: 'जैविक उर्वरक सिफारिश', severity: 'success', text: 'दलहनी फसलों के लिए राइज़ोबियम जैव-उर्वरक का उपयोग करें। मिट्टी के मित्र जीवाणुओं को बचाने के लिए सिंथेटिक यूरिया से बचें।' },
    { id: 3, type: 'pest', title: 'कीट चेतावनी: फॉल आर्मीवर्म', severity: 'danger', text: 'उच्च आर्द्रता के कारण कीट प्रकोप का जोखिम है। फेरोमोन जाल लगाएं और बीटी (Bt) जैविक स्प्रे का उपयोग करें।' }
  ],
  ZH: [
    { id: 1, type: 'irrigation', title: '智能土壤水分建议', severity: 'warning', text: '表层土壤湿度为 28%。预计明天傍晚有 18 毫米阵雨，建议延迟灌溉 24 小时。' },
    { id: 2, type: 'soil', title: '生物有机肥推荐', severity: 'success', text: '建议对豆科绿肥作物喷施根瘤菌接种剂。避免过多使用合成尿素，保护菌根真菌网络。' },
    { id: 3, type: 'pest', title: '虫害预警：草地贪夜蛾', severity: 'danger', text: '本地区高温高湿增加虫害风险。建议部署性诱剂陷阱并喷洒苏云金芽孢杆菌（Bt）。' }
  ],
  PT: [
    { id: 1, type: 'irrigation', title: 'Alerta de Irrigação Inteligente', severity: 'warning', text: 'Umidade do solo em 28%. Adie a irrigação por 24h pois há previsão de chuva (18mm) para amanhã à noite.' },
    { id: 2, type: 'soil', title: 'Recomendação de Biofertilizante', severity: 'success', text: 'Aplicação foliar de inoculante Rhizobium recomendada para a cultura de cobertura. Evite uréia sintética para proteger micorrizas.' },
    { id: 3, type: 'pest', title: 'Alerta de Praga: Lagarta-do-Cartucho', severity: 'danger', text: 'Alta umidade eleva risco de pragas. Instale armadilhas de feromônio e aplique solução biológica de Bacillus thuringiensis (Bt).' }
  ],
  RU: [
    { id: 1, type: 'irrigation', title: 'Умный совет по поливу', severity: 'warning', text: 'Влажность почвы 28%. Отложите полив на 24 часа, так как завтра вечером ожидается дождь (18 мм).' },
    { id: 2, type: 'soil', title: 'Рекомендация по биоудобрениям', severity: 'success', text: 'Рекомендуется листовая обработка ризобиальным инокулянтом. Избегайте синтетической мочевины для сохранения микоризы.' },
    { id: 3, type: 'pest', title: 'Угроза вредителей: Совка', severity: 'danger', text: 'Повышенная влажность увеличивает риск развития вредителей. Установите феромонные ловушки и используйте препарат на основе Bt.' }
  ],
  ES: [
    { id: 1, type: 'irrigation', title: 'Recomendación de Riego Inteligente', severity: 'warning', text: 'Humedad superficial del suelo en 28%. Posponga el riego 24h dado que se pronostican lluvias (18mm) mañana por la tarde.' },
    { id: 2, type: 'soil', title: 'Recomendación de Biofertilizante', severity: 'success', text: 'Se recomienda pulverización foliar de inóculo Rhizobium para cultivo de cobertura. Evite la urea sintética para proteger los hongos micorrízicos.' },
    { id: 3, type: 'pest', title: 'Alerta de Plaga: Gusano Cogollero', severity: 'danger', text: 'La alta humedad aumenta el riesgo de plagas. Coloque trampas de feromonas y aplique preparado biológico de Bacillus thuringiensis (Bt).' }
  ]
};

export const CROP_DISEASE_SAMPLES = [
  {
    id: 'potato-blight',
    crop: 'Potato',
    diseaseName: 'Early Blight (Alternaria solani)',
    severity: 'High (Stage 2)',
    confidence: 96.4,
    imageUrl: '/assets/disease_potato.jpg',
    symptoms: 'Concentric target-board rings on leaves with chlorotic yellow halos. Accelerated defoliation under warm moist micro-climate.',
    organicTreatment: [
      'Apply Copper Octanoate bio-fungicide or Neem Leaf Extract (5% concentration) every 7 days.',
      'Incorporate Trichoderma harzianum bio-agent into soil root zone.',
      'Prune lower infected leaves and avoid overhead sprinkler irrigation to lower canopy humidity.'
    ],
    regenerativeImpact: 'Improves soil biological activity without leaving synthetic copper residues.'
  },
  {
    id: 'wheat-rust',
    crop: 'Wheat',
    diseaseName: 'Leaf Rust (Puccinia triticina)',
    severity: 'Moderate',
    confidence: 93.8,
    imageUrl: '/assets/disease_wheat.jpg',
    symptoms: 'Small, rounded, reddish-orange pustules scattered on upper leaf blades causing premature senescing and grain shrinkage.',
    organicTreatment: [
      'Spray bio-control agent Pseudomonas fluorescens @ 10g/L water.',
      'Apply sour buttermilk whey spray (10% concentration) as natural antifungal barrier.',
      'Adopt inter-cropping with mustard or chickpea to break spore dispersion.'
    ],
    regenerativeImpact: 'Enhances crop diversity and protects natural predator insect populations.'
  },
  {
    id: 'healthy-tomato',
    crop: 'Tomato',
    diseaseName: 'Healthy Crop (No Disease Detected)',
    severity: 'None',
    confidence: 99.1,
    imageUrl: '/assets/healthy_tomato.jpg',
    symptoms: 'Vibrant chlorophyll green foliage, robust leaf turgor, zero necrotic spots or fungal sporulation observed.',
    organicTreatment: [
      'Maintain current compost tea drench schedule.',
      'Continue mulching with straw/legume residue to preserve soil microbial moisture.'
    ],
    regenerativeImpact: 'Optimal photosynthesis and active soil carbon exudation.'
  }
];

export const REGENERATIVE_CROPS = [
  { id: 'clover', name: 'Crimson Clover (Cover Crop)', nFixation: '140 kg N/ha', carbonSeq: '2.4 t CO2e/ha/yr', waterEfficiency: 'High', idealSoilPh: '6.0 - 7.2' },
  { id: 'vetch', name: 'Hairy Vetch (Bio-Tillage)', nFixation: '165 kg N/ha', carbonSeq: '2.8 t CO2e/ha/yr', waterEfficiency: 'Very High', idealSoilPh: '5.5 - 7.0' },
  { id: 'chickpea', name: 'Desi Chickpea (Pulse)', nFixation: '85 kg N/ha', carbonSeq: '1.6 t CO2e/ha/yr', waterEfficiency: 'Extreme (Drought Tolerant)', idealSoilPh: '6.5 - 8.0' },
  { id: 'soybean', name: 'Non-GMO Bio Soy', nFixation: '110 kg N/ha', carbonSeq: '1.9 t CO2e/ha/yr', waterEfficiency: 'Moderate', idealSoilPh: '6.0 - 6.8' },
  { id: 'sorghum', name: 'Sweet Sorghum (Deep Root)', nFixation: '40 kg N/ha', carbonSeq: '3.2 t CO2e/ha/yr', waterEfficiency: 'Extreme', idealSoilPh: '5.5 - 8.2' }
];

export const BRICS_DATASETS = [
  { id: 'ds-1', title: 'BRICS Sentinel-2 Soil Moisture & NDVI Spectral Cubes', size: '4.2 TB', format: 'GeoTIFF / COG', updates: 'Daily', license: 'CC-BY-4.0 Digital Public Good' },
  { id: 'ds-2', title: 'Regenerative Agriculture Carbon Sequestration ML Weights', size: '820 MB', format: 'ONNX / PyTorch', updates: 'Monthly', license: 'Open BRICS AgriN Public Model' },
  { id: 'ds-3', title: 'BRICS Plant Disease Vision Classification Benchmark (500k Images)', size: '18.4 GB', format: 'HDF5 / TFRecord', updates: 'Quarterly', license: 'Open Scientific Data' },
  { id: 'ds-4', title: 'Global Arid & Semi-Arid Soil Microbiome Gene Catalog', size: '12.1 GB', format: 'FASTQ / JSON-LD', updates: 'Bi-annual', license: 'BRICS Genomics Consortium' }
];

export const BRICS_API_SPEC = {
  endpoint: 'https://api.agrin.brics.org/v1/advisory/regenerative',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-BRICS-AgriN-Node': 'IN-ND-NODE-04'
  },
  sampleRequest: {
    country_code: "IN",
    location: { latitude: 30.9010, longitude: 75.8573 },
    soil_profile: { ph: 6.8, organic_carbon_pct: 0.74, nitrogen_kg_ha: 145 },
    satellite_indices: { ndvi: 0.78, ndwi: 0.42, soil_moisture_index: 0.34 },
    requested_crop_rotation: ["Wheat", "Crimson Clover", "Rice"]
  },
  sampleResponse: {
    status: "SUCCESS",
    timestamp: "2026-08-22T19:30:00Z",
    agri_node: "BRICS-AgriN-IndoGangetic-Hub",
    regenerative_score: 92,
    projected_carbon_sequestration_tCO2e: 4.12,
    nitrogen_self_sufficiency_pct: 84.5,
    advisories: [
      "Incorporate Crimson Clover 3 weeks prior to Rice transplanting to fix 135 kg N/ha.",
      "Reduce synthetic N-fertilizer application by 40% with zero yield loss."
    ]
  }
};
