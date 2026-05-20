import React, { useState } from 'react';
import { Home, Factory, Hospital, Dumbbell, ShoppingCart, Building2, Ruler, ChevronRight, Sparkles, Leaf, Map } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const BUILDING_TYPES = [
  { id: 'Home', icon: Home, subTypes: ['1BHK', '2BHK', '3BHK', 'Villa', 'Duplex', 'Penthouse'] },
  { id: 'Corporate Office', icon: Building2, subTypes: ['Startup Studio', 'Open Floor Office', 'Main Branch', 'Co-working Space'] },
  { id: 'Apartment', icon: Building2, subTypes: ['Studio Complex', 'Luxury Tower', 'Social Housing', 'Gated Community'] },
  { id: 'Villa', icon: Home, subTypes: ['Whitehouse Style', 'Victorian Villa', 'Modern Estate', 'Eco-Villa'] },
  { id: 'Garden & Landscape', icon: Leaf, subTypes: ['Zen Garden', 'Public Park', 'Rooftop Lounge', 'Vertical Forest'] },
  { id: 'City Layout', icon: Map, subTypes: ['Smart Block', 'Residential Sector', 'Industrial Zone', 'Commercial Hub'] },
  { id: 'Factory', icon: Factory, subTypes: ['Warehouse', 'Production Plant', 'Storage Unit'] },
  { id: 'Hospital', icon: Hospital, subTypes: ['Clinic', 'General Hospital', 'Dialysis Center'] },
  { id: 'School', icon: Building2, subTypes: ['Primary School', 'High School', 'Nursery'] },
  { id: 'Grocery Shop', icon: ShoppingCart, subTypes: ['Supermarket', 'Boutique Store', 'Kirana Store'] },
  { id: 'Gym', icon: Dumbbell, subTypes: ['CrossFit Box', 'Yoga Studio', 'Fitness Center'] },
];

const INTERIOR_STYLES = ['Normal', 'Premium', 'Aesthetic', 'Vintage'];

interface ProjectFormProps {
  onGenerate: (data: any) => void;
  loading: boolean;
}

export default function ProjectForm({ onGenerate, loading }: ProjectFormProps) {
  const [formData, setFormData] = useState({
    buildingType: 'Home',
    subType: '2BHK',
    length: 15,
    width: 20,
    interiorStyle: 'Premium',
    name: 'New Project',
    variationCount: 3
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto py-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Project Parameters</h2>
        <p className="text-gray-500">Define the core dimensions and type of your project.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Project Name</label>
          <input 
            type="text" 
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black/5 transition-all"
            placeholder="e.g. Dream Home"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Interior Style</label>
          <select 
            value={formData.interiorStyle}
            onChange={e => setFormData({ ...formData, interiorStyle: e.target.value })}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black/5 transition-all"
          >
            {INTERIOR_STYLES.map(style => (
              <option key={style} value={style}>{style}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Variations</label>
          <select 
            value={formData.variationCount}
            onChange={e => setFormData({ ...formData, variationCount: parseInt(e.target.value) })}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black/5 transition-all"
          >
            <option value={3}>3 Layouts</option>
            <option value={4}>4 Layouts</option>
            <option value={5}>5 Layouts</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Building Type</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {BUILDING_TYPES.map(type => (
            <button
              key={type.id}
              type="button"
              onClick={() => setFormData({ ...formData, buildingType: type.id, subType: type.subTypes[0] })}
              className={cn(
                "flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all duration-300",
                formData.buildingType === type.id 
                  ? "bg-black text-white border-black" 
                  : "bg-white text-gray-600 border-gray-100 hover:border-gray-300"
              )}
            >
              <type.icon className={cn("w-6 h-6", formData.buildingType === type.id ? "text-white" : "text-gray-400")} />
              <span className="text-xs font-bold uppercase tracking-wide">{type.id}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Specific Configuration</label>
        <div className="flex flex-wrap gap-2">
          {BUILDING_TYPES.find(t => t.id === formData.buildingType)?.subTypes.map(sub => (
            <button
              key={sub}
              type="button"
              onClick={() => setFormData({ ...formData, subType: sub })}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-medium border transition-all",
                formData.subType === sub
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-600 border-gray-100 hover:border-gray-200"
              )}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-white border border-gray-100 rounded-3xl">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <Ruler className="w-3 h-3" /> Length (ft)
            </label>
            <span className="font-mono text-sm font-bold">{formData.length}ft</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="100" 
            value={formData.length}
            onChange={e => setFormData({ ...formData, length: parseInt(e.target.value) })}
            className="w-full accent-black h-1 bg-gray-100 rounded-full appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <Ruler className="w-3 h-3" /> Width (ft)
            </label>
            <span className="font-mono text-sm font-bold">{formData.width}ft</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="100" 
            value={formData.width}
            onChange={e => setFormData({ ...formData, width: parseInt(e.target.value) })}
            className="w-full accent-black h-1 bg-gray-100 rounded-full appearance-none cursor-pointer"
          />
        </div>
      </div>

      <button
        disabled={loading}
        className="w-full bg-black text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Generate Layout with AI
            <ChevronRight className="w-5 h-5" />
          </>
        )}
      </button>
    </form>
  );
}
