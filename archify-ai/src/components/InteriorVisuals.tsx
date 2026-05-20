import React from 'react';
import { motion } from 'motion/react';
import { Camera, Sparkles, Image as ImageIcon, ExternalLink } from 'lucide-react';

interface InteriorVisualsProps {
  layout: any;
  buildingType: string;
  style: string;
}

const STYLE_MAPPING: Record<string, string> = {
  'Premium': '1600607687946-3b0d7428236f',
  'Aesthetic': '1600210492486-724fe5c67fb0',
  'Normal': '1600566753190-17f0baa2a6c3',
  'Vintage': '1600585154340-be6199f7d009'
};

export default function InteriorVisuals({ layout, buildingType, style }: InteriorVisualsProps) {
  if (!layout) return null;

  const photoId = STYLE_MAPPING[style] || STYLE_MAPPING['Normal'];
  const imageUrl = `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&q=80&w=1600`;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Interior Visualization</h3>
        <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-3 py-1 bg-black text-white rounded-full uppercase tracking-widest">
                AI Imagined
            </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative group rounded-[40px] overflow-hidden shadow-2xl border border-black/5 aspect-video bg-gray-100"
          >
            <img 
              src={imageUrl} 
              alt="Interior Visualization"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
               <p className="text-white text-sm font-medium italic">Representative visualization for {style} {buildingType}</p>
            </div>
            
            <div className="absolute top-6 right-6 p-4 glass-panel rounded-2xl flex items-center gap-3">
              <Camera className="w-5 h-5 text-black" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest">Main Camera</p>
                <p className="text-[9px] text-gray-500 font-mono">35MM • F1.8</p>
              </div>
            </div>
          </motion.div>
          
          <div className="flex items-start gap-4 p-6 bg-[#F9F9F7] rounded-3xl border border-black/5">
             <div className="p-3 bg-white rounded-2xl shadow-sm">
                <Sparkles className="w-5 h-5 text-gray-400" />
             </div>
             <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-widest">AI Artistic Prompt</h4>
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "{layout.interiorDetails?.visualPrompt}"
                </p>
             </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-2">Design Attributes</h4>
            <div className="space-y-3">
               {[
                 { label: 'Flooring Material', value: layout.interiorDetails?.flooring },
                 { label: 'Ceiling Style', value: layout.interiorDetails?.popDesign },
                 { label: 'Lighting Concept', value: layout.interiorDetails?.lighting },
                 { label: 'Theme Style', value: style }
               ].map((item, i) => (
                 <div key={i} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm flex items-center justify-between group hover:border-black/10 transition-colors">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.label}</span>
                    <span className="text-sm font-semibold">{item.value}</span>
                 </div>
               ))}
            </div>
          </div>

          <button className="w-full py-4 bg-black text-white rounded-3xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-gray-800 transition-all shadow-xl group">
             <ImageIcon className="w-5 h-5" />
             Regenerate Visual Variations
             <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
          </button>
          
          <p className="text-[10px] text-gray-400 text-center leading-relaxed">
            Visualizations are AI-generated conceptual representations. 
            Actual results may vary based on site conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
