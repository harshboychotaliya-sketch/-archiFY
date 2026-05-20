import { LayoutVariation } from '../lib/gemini';

export interface RedbrickProject {
  id: string;
  title: string;
  author: string;
  imageUrl: string;
  description: string;
  category: string;
  year: string;
  location: string;
  dimensions: { length: number; width: number };
  layout: LayoutVariation;
}

// Specialized Layout Templates for the Registry
const DETAILED_RESIDENTIAL: LayoutVariation = {
  id: 'tpl-livspace',
  name: 'Premium 3BHK Masterplan',
  totalArea: 2120, // 40 x 53
  rooms: [
    { name: 'Bed Room 1', x: 0, y: 0, width: 12, height: 14.5, type: 'Bedroom' },
    { name: 'Bed Room 2', x: 28, y: 0, width: 12, height: 14.5, type: 'Bedroom' },
    { name: 'Open', x: 12.5, y: 0, width: 15, height: 4.5, type: 'Garden' },
    { name: 'Toilet 1', x: 12.5, y: 5.5, width: 7, height: 6, type: 'Washroom' },
    { name: 'Toilet 2', x: 20.5, y: 5.5, width: 7, height: 6, type: 'Washroom' },
    { name: 'Lobby', x: 12, y: 14.5, width: 16.25, height: 16.25, type: 'Hall' },
    { name: 'Kitchen', x: 1, y: 16, width: 10, height: 10, type: 'Kitchen' },
    { name: 'Stairs', x: 1, y: 27, width: 10, height: 8, type: 'Passage' },
    { name: 'Passage', x: 1, y: 27, width: 10, height: 2, type: 'Passage' },
    { name: 'Den', x: 33, y: 16, width: 7, height: 5.5, type: 'Office' },
    { name: 'Open/Utility', x: 33, y: 22.5, width: 7, height: 4.5, type: 'Garden' },
    { name: 'Toilet 3', x: 33, y: 28, width: 7, height: 5.5, type: 'Washroom' },
    { name: 'Drg. Room', x: 12, y: 34, width: 15, height: 12, type: 'Hall' },
    { name: 'Guest Room', x: 28, y: 34, width: 12, height: 12, type: 'Bedroom' },
    { name: 'Pooja', x: 0, y: 33, width: 10, height: 5, type: 'Pooja Room' },
    { name: 'Porch/Parking', x: 1, y: 38, width: 10, height: 14, type: 'Parking' },
    { name: 'Open Terrace', x: 12, y: 47, width: 28, height: 6, type: 'Garden' }
  ],
  furniture: [
    { name: 'Wardrobe', x: 0.5, y: 0.5, width: 11, height: 1.5, rotation: 0 },
    { name: 'Wardrobe', x: 28.5, y: 0.5, width: 11, height: 1.5, rotation: 0 },
    { name: 'King Bed', x: 2, y: 4, width: 6, height: 7, rotation: 0 },
    { name: 'King Bed', x: 30, y: 4, width: 6, height: 7, rotation: 0 },
    { name: 'Dining Table', x: 17, y: 20, width: 6, height: 4, rotation: 90 },
    { name: 'Sofa Set', x: 14, y: 38, width: 11, height: 4, rotation: 0 },
    { name: 'SUV Car', x: 2, y: 40, width: 7, height: 11, rotation: 0 },
    { name: 'Kitchen Counter', x: 1.5, y: 16.5, width: 9, height: 2, rotation: 0 },
    { name: 'WC', x: 15, y: 8, width: 2, height: 2, rotation: 0 },
    { name: 'WC', x: 23, y: 8, width: 2, height: 2, rotation: 0 },
    { name: 'Wardrobe', x: 28.5, y: 34.5, width: 11, height: 1.5, rotation: 0 }
  ],
  segments: [
    { x1: 0, y1: 0, x2: 40, y2: 0, type: 'Wall' },
    { x1: 40, y1: 0, x2: 40, y2: 53, type: 'Wall' },
    { x1: 40, y1: 53, x2: 0, y2: 53, type: 'Wall' },
    { x1: 0, y1: 53, x2: 0, y2: 0, type: 'Wall' },
    // Interior Walls - Vertical
    { x1: 12, y1: 0, x2: 12, y2: 14.5, type: 'Wall' },
    { x1: 28, y1: 0, x2: 28, y2: 14.5, type: 'Wall' },
    { x1: 12, y1: 14.5, x2: 12, y2: 30.75, type: 'Wall' },
    { x1: 28.25, y1: 14.5, x2: 28.25, y2: 30.75, type: 'Wall' },
    { x1: 11, y1: 16, x2: 11, y2: 38, type: 'Wall' },
    { x1: 33, y1: 16, x2: 33, y2: 34, type: 'Wall' },
    { x1: 12, y1: 34, x2: 12, y2: 46, type: 'Wall' },
    { x1: 27, y1: 34, x2: 27, y2: 46, type: 'Wall' },
    { x1: 40, y1: 34, x2: 40, y2: 46, type: 'Wall' },
    // Interior Walls - Horizontal
    { x1: 0, y1: 14.5, x2: 12, y2: 14.5, type: 'Wall' },
    { x1: 28, y1: 14.5, x2: 40, y2: 14.5, type: 'Wall' },
    { x1: 0, y1: 16, x2: 11, y2: 16, type: 'Wall' },
    { x1: 33, y1: 16, x2: 40, y2: 16, type: 'Wall' },
    { x1: 12.5, y1: 11.5, x2: 27.5, y2: 11.5, type: 'Wall' },
    { x1: 12, y1: 34, x2: 40, y2: 34, type: 'Wall' },
    { x1: 12, y1: 46, x2: 40, y2: 46, type: 'Wall' },
    { x1: 0, y1: 33, x2: 11, y2: 33, type: 'Wall' },
    { x1: 0, y1: 38, x2: 11, y2: 38, type: 'Wall' },
    // Doors
    { x1: 12, y1: 12, x2: 12, y2: 14.5, type: 'Door' }, // Room 1 Door
    { x1: 28, y1: 12, x2: 28, y2: 14.5, type: 'Door' }, // Room 2 Door
    { x1: 11, y1: 21, x2: 11, y2: 24, type: 'Door' }, // Kitchen Door
    { x1: 33, y1: 18, x2: 33, y2: 20, type: 'Door' }, // Den Door
    { x1: 28, y1: 40, x2: 28, y2: 43, type: 'Door' }, // Guest Room Door
    { x1: 12, y1: 36, x2: 12, y2: 39, type: 'Door' }, // Drg Room Door
    { x1: 12.5, y1: 8, x2: 15, y2: 8, type: 'Door' }, // Toilet 1 Door
    { x1: 27.5, y1: 8, x2: 25, y2: 8, type: 'Door' }, // Toilet 2 Door
    // Windows
    { x1: 5, y1: 0, x2: 8, y2: 0, type: 'Window' },
    { x1: 32, y1: 0, x2: 35, y2: 0, type: 'Window' },
    { x1: 40, y1: 5, x2: 40, y2: 10, type: 'Window' },
    { x1: 40, y1: 38, x2: 40, y2: 42, type: 'Window' },
    { x1: 0, y1: 18, x2: 0, y2: 22, type: 'Window' },
    // Columns
    { x1: 0, y1: 0, x2: 1, y2: 1, type: 'Column' },
    { x1: 12, y1: 0, x2: 13, y2: 1, type: 'Column' },
    { x1: 28, y1: 0, x2: 29, y2: 1, type: 'Column' },
    { x1: 39, y1: 0, x2: 40, y2: 1, type: 'Column' },
    { x1: 0, y1: 14.5, x2: 1, y2: 15.5, type: 'Column' },
    { x1: 12, y1: 14.5, x2: 13, y2: 15.5, type: 'Column' },
    { x1: 27, y1: 14.5, x2: 28, y2: 15.5, type: 'Column' },
    { x1: 39, y1: 14.5, x2: 40, y2: 15.5, type: 'Column' },
    { x1: 0, y1: 33, x2: 1, y2: 34, type: 'Column' },
    { x1: 12, y1: 34, x2: 13, y2: 35, type: 'Column' },
    { x1: 27, y1: 34, x2: 28, y2: 35, type: 'Column' },
    { x1: 39, y1: 34, x2: 40, y2: 35, type: 'Column' },
    { x1: 0, y1: 52, x2: 1, y2: 53, type: 'Column' },
    { x1: 12, y1: 52, x2: 13, y2: 53, type: 'Column' },
    { x1: 27, y1: 52, x2: 28, y2: 53, type: 'Column' },
    { x1: 39, y1: 52, x2: 40, y2: 53, type: 'Column' }
  ],
  interiorDetails: { 
    flooring: 'Vitrified Tiles with Italian finish', 
    popDesign: 'L-Box cove lighting', 
    lighting: 'Ambient Warm 3000K', 
    visualPrompt: 'Premium residential interior layout based on professional standards' 
  },
  materials: []
};

const TEMPLATES: Record<string, LayoutVariation> = {
  'Residential': DETAILED_RESIDENTIAL,
  'Technical': {
    id: 'tpl-office', name: 'Precision Hub', totalArea: 4000,
    rooms: [
      { name: 'Main Hall', x: 0, y: 0, width: 50, height: 30, type: 'Office' },
      { name: 'Server Rm', x: 52, y: 0, width: 15, height: 15, type: 'Office' }
    ],
    furniture: [], segments: [], interiorDetails: { flooring: 'Anti-static Tile', popDesign: 'Industrial', lighting: 'Cool White', visualPrompt: 'Modern office' },
    materials: []
  }
};

const CATEGORIES = ['Home', 'Villa', 'Apartment', 'Corporate Office', 'Factory', 'Hospital', 'School', 'Gym', 'Garden', 'City Layout'];
const LOCATIONS = ['Mumbai, India', 'New York, USA', 'London, UK', 'Tokyo, Japan', 'Dubai, UAE', 'Berlin, Germany', 'Sydney, Australia', 'Singapore', 'Kyoto, Japan'];
const AUTHORS = ['Redbricks Prime', 'Global Arch AI', 'Urban Logic v4', 'Modular Systems', 'HealthArch', 'EcoDesign Group', 'Industrial Logic'];

// Generate 1300+ Blueprints
const generateRedbrickData = (): RedbrickProject[] => {
  const data: RedbrickProject[] = [];
  const images = [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158',
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00',
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d',
    'https://images.unsplash.com/photo-1574360523441-615637f8a7c2',
    'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6',
    'https://images.unsplash.com/photo-1536376074432-8f2a588538c5'
  ];

  for (let i = 1; i <= 1350; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    const location = LOCATIONS[i % LOCATIONS.length];
    const author = AUTHORS[i % AUTHORS.length];
    const isTechnical = ['Corporate Office', 'Factory', 'Hospital', 'Gym'].includes(category);
    const template = isTechnical ? TEMPLATES['Technical'] : TEMPLATES['Residential'];
    
    data.push({
      id: `rb-${i}`,
      title: `${category} Layout v${1.0 + (i/100).toFixed(1)}`,
      author: author,
      imageUrl: `${images[i % images.length]}?q=80&w=1000&auto=format&fit=crop`,
      description: `A technical ${category.toLowerCase()} blueprint series optimized for ${location}. Features high-performance space utilization and Redbrick standard compliance.`,
      category: category,
      year: (2022 + (i % 5)).toString(),
      location: location,
      dimensions: { length: 60 + (i % 200), width: 40 + (i % 150) },
      layout: { 
        ...template, 
        id: `layout-${i}`, 
        name: `${category} Blueprint ${i}`,
        totalArea: (60 + (i % 200)) * (40 + (i % 150))
      }
    });
  }
  return data;
};

const REDBRICK_REGISTRY = generateRedbrickData();

export async function fetchRedbrickProjects(): Promise<RedbrickProject[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(REDBRICK_REGISTRY), 400);
  });
}
