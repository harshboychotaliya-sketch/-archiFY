import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Room {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
}

export interface Furniture {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export interface LayoutVariation {
  id: string;
  name: string;
  rooms: Room[];
  furniture: Furniture[];
  interiorDetails: {
    flooring: string;
    popDesign: string;
    lighting: string;
    visualPrompt: string;
  };
  totalArea: number;
  segments: { x1: number; y1: number; x2: number; y2: number; type: string }[];
  materials: { 
    item: string; 
    cost: number; 
    quantity?: string;
    unit?: string;
    description: string; 
    category: 'Civil' | 'Finishing' | 'Electrical' | 'Plumbing' | 'Labor' | 'Furniture' | 'Professional'
  }[];
}

export const generateLayouts = async (
  buildingType: string,
  subType: string,
  length: number,
  width: number,
  interiorStyle: string,
  count: number = 3
): Promise<LayoutVariation[]> => {
  const prompt = `Generate ${count} distinct architectural floor plan variations for a ${buildingType} (${subType}) on a plot of ${length}ft x ${width}ft in an Indian context.
  
  Mathematic & Geometric Requirements:
  - Total Plot Area: ${length * width} sq.ft.
  - Setbacks: Maintain at least 2ft-3ft setback from plot boundaries if possible for ventilation.
  - Coordinate System: (0,0) is top-left of plot. All rooms (x, y, width, height) MUST be inside [0, 0] to [${width}, ${length}]. Units are in FEET.
  - Structural Integrity: Ensure wall segments logically follow the room boundaries (inner and outer walls).
  - Naming Convention (Strict): Use "Bedroom", "Hall", "Kitchen", "Washroom", "Pooja Room", "Balcony", "Office", "Storage".
  - Furniture Types: Use "Bed", "Sofa", "Dining Table", "Study Desk", "Closet", "Kitchen Counter".
  - Realistic Scaling: Room sizes should be ergonomically sound in FEET for ${buildingType} (${subType}). (e.g. Master Bedroom should be roughly 10'x12' or larger).
  - Vastu Principles (Optional but preferred): Kitchen in South-East, Master Bedroom in South-West, Pooja Room in North-East.
  - Maintain realistic room ratios (usually 1:1.2 or 1:1.5).

  Requirements based on Building Type:
  - Home: Hall, Kitchen, Master Bedroom, Pooja Room, Washroom, Balcony.
  - Villa (Luxury/Whitehouse): Grand Entrance, Large Hall, Master Suite, Swimming Pool (Water Flow), Wrap-around Garden, Gazebo, Modern Columns.
  - Corporate Office: Open Workstations, Conference Room, Director's Cabin, Pantry, Reception, Server Room.
  - Apartment: Living Area, Compact Kitchen, Bedroom, Bathroom, Balcony (Optimized for multiple units).
  - Garden & Landscape: Walking Path, Central Water Body (Circular/Large), Gazebo, Children Play Area, Senior Citizen Seating, Open Gym, Guard House, Public Toilet/Washroom.
  - City Layout: Road Network, Residential Blocks, Commercial Parcels, Green Belts, Utility Hubs (Substation/Water Tank).
  - Hospital: Reception, OT (Operation Theater), General Ward, Pharmacy, Doctor's Cabin, Washroom.
  - School: Classrooms, Staff Room, Principal Office, Science Lab, Common Room, Washroom.
  - Factory: Shop floor, Warehouse area, Manager Office, Canteen, Utility, Washroom.
  - Grocery: Main Store area, Billing Counter, Storage, Office, Washroom.
  - Gym: Workout area, Cardio zone, Changing rooms, Reception, Washroom.

  Style: ${interiorStyle}.

  Include Interior Specifics:
  1. Furniture layout appropriate for the building type.
  2. Flooring details suitable for the use-case.
  3. POP ceiling design description.
  
  For each variation provide:
  1. A unique variation name.
  2. Rooms with coordinates and dimensions.
  3. Furniture items with relative coordinates, dimensions, and rotation (0-360).
  4. Wall segments.
  5. Detailed Bill of Quantities (BOQ): List detailed "ingredients" (materials/items) with their current approximate Indian market price (MRP).
     - Categories: 'Civil' (Cement, Sand, Bricks, Steel), 'Finishing' (Paint, Tiles, Woodwork), 'Electrical' (Wires, Switches, Lights), 'Plumbing' (Pipes, Taps, Tanks), 'Labor' (Contractor fees, Daily wages), 'Furniture' (Key pieces), 'Professional' (Architect/Design fees).
     - Provide quantity and unit (e.g., 500 Bags, 2000 sq.ft) for key items.
  
  Return ONLY a JSON array of objects.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            rooms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  x: { type: Type.NUMBER },
                  y: { type: Type.NUMBER },
                  width: { type: Type.NUMBER },
                  height: { type: Type.NUMBER },
                  type: { type: Type.STRING }
                },
                required: ["name", "x", "y", "width", "height", "type"]
              }
            },
            furniture: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  x: { type: Type.NUMBER },
                  y: { type: Type.NUMBER },
                  width: { type: Type.NUMBER },
                  height: { type: Type.NUMBER },
                  rotation: { type: Type.NUMBER }
                },
                required: ["name", "x", "y", "width", "height", "rotation"]
              }
            },
            interiorDetails: {
              type: Type.OBJECT,
              properties: {
                flooring: { type: Type.STRING },
                popDesign: { type: Type.STRING },
                lighting: { type: Type.STRING },
                visualPrompt: { type: Type.STRING, description: "A detailed descriptive prompt for an AI image generator to visualize this specific room variation's interior." }
              },
              required: ["flooring", "popDesign", "lighting", "visualPrompt"]
            },
            totalArea: { type: Type.NUMBER },
            segments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  x1: { type: Type.NUMBER },
                  y1: { type: Type.NUMBER },
                  x2: { type: Type.NUMBER },
                  y2: { type: Type.NUMBER },
                  type: { type: Type.STRING }
                },
                required: ["x1", "y1", "x2", "y2", "type"]
              }
            },
            materials: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  item: { type: Type.STRING },
                  cost: { type: Type.NUMBER },
                  quantity: { type: Type.STRING },
                  unit: { type: Type.STRING },
                  description: { type: Type.STRING },
                  category: { type: Type.STRING, enum: ["Civil", "Finishing", "Electrical", "Plumbing", "Labor", "Furniture", "Professional"] }
                },
                required: ["item", "cost", "description", "category"]
              }
            }
          },
          required: ["name", "rooms", "furniture", "interiorDetails", "totalArea", "segments", "materials"]
        }
      }
    }
  });

  try {
    const text = response.text;
    const parsed = JSON.parse(text || "[]");
    const variationsArray = Array.isArray(parsed) ? parsed : [parsed];
    return variationsArray.map((v: any, index: number) => ({
      ...v,
      id: v.id || `var-${index + 1}`
    }));
  } catch (err) {
    console.error("Gemini Response parsing failed", err);
    throw new Error("Failed to parse AI response. Please try generating again.");
  }
};
