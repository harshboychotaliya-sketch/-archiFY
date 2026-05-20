import { IndianRupee, Info, TrendingUp, Package, Hammer, Download, Sparkles, Truck, Users, Ruler, Zap, Droplets, PenTool, Layout } from 'lucide-react';
import { motion } from 'motion/react';

interface CostEstimatorProps {
  layout: any;
}

export default function CostEstimator({ layout }: CostEstimatorProps) {
  if (!layout || !layout.materials) return null;

  const totalCost = layout.materials.reduce((acc: number, curr: any) => acc + curr.cost, 0);

  const categories = [
    { name: 'Civil', icon: Hammer, color: 'text-orange-500' },
    { name: 'Finishing', icon: PenTool, color: 'text-rose-500' },
    { name: 'Electrical', icon: Zap, color: 'text-yellow-500' },
    { name: 'Plumbing', icon: Droplets, color: 'text-blue-500' },
    { name: 'Labor', icon: Users, color: 'text-indigo-500' },
    { name: 'Furniture', icon: Layout, color: 'text-green-500' },
    { name: 'Professional', icon: Sparkles, color: 'text-purple-500' }
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Detailed Bill of Quantities (BOQ)</h3>
          <p className="text-2xl font-black tracking-tight text-gray-900">Live Cost Estimation <span className="text-gray-300 font-medium">/ Market Rates</span></p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[10px] font-black text-green-600 bg-green-50/50 px-4 py-2 rounded-xl border border-green-100 uppercase tracking-widest shadow-sm">
            <TrendingUp className="w-4 h-4" />
            Live MRP Sync
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-blue-600 bg-blue-50/50 px-4 py-2 rounded-xl border border-blue-100 uppercase tracking-widest shadow-sm">
            <Truck className="w-4 h-4" />
            Inclusive of Logistics
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 xl:col-span-8 space-y-10">
          {categories.map((cat, catIdx) => {
            const catMaterials = layout.materials.filter((m: any) => m.category === cat.name);
            if (catMaterials.length === 0) return null;
            
            const catTotal = catMaterials.reduce((a: number, b: any) => a + b.cost, 0);

            return (
              <motion.div 
                key={cat.name} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: catIdx * 0.1 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between px-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 bg-gray-50 rounded-xl ${cat.color}`}>
                      <cat.icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-gray-800">{cat.name} Works</h4>
                  </div>
                  <span className="text-xs font-black text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">₹{catTotal.toLocaleString('en-IN')}</span>
                </div>
                
                <div className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50/50 border-b border-gray-100">
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Ingredient / Detail</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Quantity</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Estimate (MRP)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {catMaterials.map((item: any, i: number) => (
                        <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                          <td className="px-8 py-5">
                            <div className="space-y-0.5">
                              <span className="text-sm font-bold text-gray-900 group-hover:text-black">{item.item}</span>
                              <p className="text-[10px] text-gray-400 font-medium leading-relaxed">{item.description}</p>
                            </div>
                          </td>
                          <td className="px-8 py-5 font-mono text-xs font-black text-gray-500 whitespace-nowrap">
                            {item.quantity ? `${item.quantity} ${item.unit || ''}` : '--'}
                          </td>
                          <td className="px-8 py-5 text-right whitespace-nowrap">
                            <span className="text-sm font-black text-gray-900">₹{item.cost.toLocaleString('en-IN')}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="lg:col-span-5 xl:col-span-4 space-y-10">
          <div className="sticky top-8 space-y-10">
            <div className="p-10 md:p-12 bg-black text-white rounded-[60px] space-y-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden">
              <div className="relative z-10 space-y-10 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-4 text-white/40">
                  <Ruler className="w-6 h-6" />
                  <span className="text-[12px] font-black uppercase tracking-[0.3em]">Grand Total Estimate</span>
                </div>
                
                <div className="space-y-4">
                  <div className="text-5xl lg:text-5xl xl:text-7xl font-black tracking-tighter tabular-nums leading-none flex flex-wrap items-baseline justify-center md:justify-start">
                    <span className="text-2xl font-medium text-white/30 mr-2">₹</span>
                    {totalCost.toLocaleString('en-IN')}
                  </div>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                    <span className="text-[11px] font-black text-white bg-white/10 py-1.5 px-4 rounded-full border border-white/10 uppercase tracking-widest">Market MRP Sync</span>
                    <span className="text-[11px] font-black text-white/60 bg-white/5 py-1.5 px-4 rounded-full border border-white/10 uppercase tracking-widest italic">10% Safety Buffer</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-10 border-t border-white/10">
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Unit Rate</span>
                    <p className="text-lg font-black whitespace-nowrap">₹{(totalCost / (layout.totalArea || 1)).toFixed(0)} <span className="text-[10px] text-white/30">/sq.ft</span></p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Est. Timeline</span>
                    <p className="text-lg font-black whitespace-nowrap">4-6 Months</p>
                  </div>
                </div>


                <div className="pt-4">
                  <button 
                    onClick={() => {
                      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(layout, null, 2));
                      const downloadAnchorNode = document.createElement('a');
                      downloadAnchorNode.setAttribute("href",     dataStr);
                      downloadAnchorNode.setAttribute("download", "boq_estimate.json");
                      document.body.appendChild(downloadAnchorNode);
                      downloadAnchorNode.click();
                      downloadAnchorNode.remove();
                    }}
                    className="w-full py-6 bg-white text-black rounded-[2rem] font-black text-base flex items-center justify-center gap-3 hover:scale-[1.05] active:scale-95 transition-all shadow-2xl hover:shadow-white/10 ring-offset-4 ring-offset-black hover:ring-2 ring-white/50"
                  >
                    <Download className="w-6 h-6" />
                    EXPORT COMPLETE BLUEPRINT
                  </button>
                </div>
              </div>
              <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px] animate-pulse" />
              <div className="absolute -top-32 -left-32 w-80 h-80 bg-rose-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="p-10 bg-gray-50/50 border border-black/5 rounded-[48px] space-y-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-2xl shadow-sm">
                    <Info className="w-5 h-5 text-gray-400" />
                  </div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 leading-tight">Construction<br/>Note</h4>
               </div>
               <p className="text-xs text-gray-600 leading-relaxed font-medium">
                 These rates are approximate for the 2026 market in India. Actual costs may vary by up to <span className="text-black font-black">±12%</span> based on material brands and site locations. 
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

