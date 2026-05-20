import { motion } from 'motion/react';
import { Download, ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { useRef, useState } from 'react';
import { cn } from '../lib/utils';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface FloorPlan2DProps {
  layout: any;
  plotDimensions: { length: number; width: number };
}

export default function FloorPlan2D({ layout, plotDimensions }: FloorPlan2DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!layout) return null;

  const getRoomColor = (type: string) => {
    const t = type?.toLowerCase() || '';
    if (t.includes('hall') || t.includes('living') || t.includes('reception')) return '#bae6fd'; // Sky Blue
    if (t.includes('kitchen') || t.includes('pantry') || t.includes('canteen')) return '#fecaca'; // Red
    if (t.includes('bedroom') || t.includes('ward')) return '#dcfce7'; // Mint Green
    if (t.includes('pooja') || t.includes('office') || t.includes('cabin')) return '#fef3c7'; // Amber
    if (t.includes('washroom') || t.includes('toilet') || t.includes('bath') || t.includes('wc')) return '#ecfeff'; // Cyan
    if (t.includes('parking') || t.includes('porch')) return '#f3f4f6'; // Gray
    if (t.includes('senior') || t.includes('citizen') || t.includes('seating')) return '#fbbf24'; // Amber Seating
    if (t.includes('gym')|| t.includes('fitness')) return '#818cf8'; // Indigo Gym
    if (t.includes('garden') || t.includes('landscape') || t.includes('park') || t.includes('lawn')) return '#22c55e'; // Grass Green
    if (t.includes('play area') || t.includes('kids')) return '#4ade80'; // Bright Green
    if (t.includes('pool') || t.includes('water') || t.includes('flow') || t.includes('pond') || t.includes('lake')) return '#0ea5e9'; // Water Blue
    if (t.includes('guard') || t.includes('security')) return '#4b5563'; // Dark Guard House
    if (t.includes('road') || t.includes('path') || t.includes('street') || t.includes('walking')) return '#374151'; // Dark Gray
    if (t.includes('workstation') || t.includes('desk')) return '#c7d2fe'; // Indigo Office
    return '#f3f4f6'; // Gray
  };

  const RoomIcon = ({ type, x, y, size }: { type: string, x: number, y: number, size: number }) => {
    const t = type?.toLowerCase() || '';
    let path = '';
    
    if (t.includes('bedroom')) { // Bed icon
      path = "M3 7v11 M21 7v11 M3 11h18 M7 11V7h4v4 M13 11V7h4v4";
    } else if (t.includes('hall') || t.includes('living')) { // Sofa icon
      path = "M3 10V18 M21 10V18 M3 14H21 M7 14V10c0-1 1-2 2-2h6c1 0 2 1 2 2v4";
    } else if (t.includes('pooja')) { // Lamp/Pooja icon
      path = "M12 2l3 7h-6l3-7 M12 9v12 M7 22h10 M12 12c-1.5 0-3 1.5-3 4s1.5 4 3 4 3-1.5 3-4-1.5-4-3-4z";
    } else if (t.includes('kitchen')) { // Utensils
      path = "M12 2v20 M18 5v10c0 1-1 2-2 2h-4 M6 5v6c0 1 1 2 2 2h4";
    } else if (t.includes('washroom') || t.includes('bath') || t.includes('wc')) { // Bath/Water/WC
      path = "M7 12c0-2-1-3-3-3h16c-2 0-3 1-3 3v4a2 2 0 01-2 2H9a2 2 0 01-2-2v-4z M12 6v6 M18 6v6";
    } else if (t.includes('stairs')) { // Stairs icon
      path = "M3 19h18 M6 19v-4h3M9 15v-4h3M12 11v-4h3M15 7v-4h3";
    } else if (t.includes('car') || t.includes('suv') || t.includes('parking')) { // Car icon
      path = "M7 10h10l1 3v5c0 .6-.4 1-1 1h-1c-.6 0-1-.4-1-1v-1H9v1c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1v-5l1-3zM7 13h10 M9 15.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z M15 15.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z M8 10l1-3h6l1 3";
    } else if (t.includes('pool') || t.includes('water') || t.includes('flow')) { // Water/Waves
      path = "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 17c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 7c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1";
    } else if (t.includes('balcony') || t.includes('utility') || t.includes('garden') || t.includes('landscape')) { // Tree/Plants
      path = "M12 2l3 9h9l-7 5 3 9-8-7-8 7 3-9-7-5h9z"; 
    } else if (t.includes('gym')) { // Dumbbell
      path = "M6.5 6.5h11M6.5 6.5v11M17.5 6.5v11M6.5 17.5h11 M3 9v6 M21 9v6";
    } else if (t.includes('senior') || t.includes('seating')) { // Person/Chair
      path = "M7 18V9a2 2 0 012-2h6a2 2 0 012 2v9 M12 6a2 2 0 100-4 2 2 0 000 4z";
    } else if (t.includes('guard')) { // Shield
      path = "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z";
    } else if (t.includes('walk') || t.includes('path')) { // Feet/Steps
      path = "M12 2v20 M12 2l4 4 M12 2l-4 4 M12 22l4-4 M12 22l-4-4";
    } else if (t.includes('play')) { // Slide/Swing
      path = "M4 22V10M20 22V10M4 10h16M7 10l5 12M17 10l-5 12";
    } else { // Generic Box
      path = "M3 3h18v18H3z";
    }

    return (
      <path 
        d={path} 
        transform={`translate(${x - size/2}, ${y - size/2}) scale(${size/24})`} 
        fill="none" 
        stroke="rgba(0,0,0,0.15)" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    );
  };

  const padding = 40;
  // Calculate scaling factor to fit in a reasonable box
  const currentViewWidth = isFullscreen ? 1200 : 700;
  const scale = (currentViewWidth - padding * 2) / Math.max(plotDimensions.length, plotDimensions.width);

  const downloadPDF = async () => {
    if (!containerRef.current) return;
    const canvas = await html2canvas(containerRef.current, { 
      scale: 2,
      useCORS: true,
      logging: false,
      onclone: (clonedDoc) => {
        // Strip out any elements or styles that might cause issues with html2canvas
        // specifically modern color functions if they are present in computed styles
      }
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: plotDimensions.width > plotDimensions.length ? 'landscape' : 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save('floorplan.pdf');
  };

  return (
    <div className={isFullscreen ? "fixed inset-0 z-[200] bg-white p-10 flex flex-col" : "space-y-4"}>
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">
            {isFullscreen ? "Full Scale Blueprint Registry" : "2D Floor Plan (Top View)"}
          </h3>
          <p className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-widest">
            Plot: {plotDimensions.width}ft x {plotDimensions.length}ft • {(plotDimensions.width * plotDimensions.length).toFixed(1)} sq.ft
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setZoom(prev => Math.max(0.5, prev - 0.2))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Zoom Out"
          ><ZoomOut className="w-4 h-4" /></button>
          <div className="text-[10px] font-mono font-bold w-10 text-center">{(zoom * 100).toFixed(0)}%</div>
          <button 
            onClick={() => setZoom(prev => Math.min(5, prev + 0.2))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Zoom In"
          ><ZoomIn className="w-4 h-4" /></button>
          
          <div className="h-4 w-px bg-gray-200 mx-2" />
          
          <button 
            onClick={() => setIsFullscreen(!isFullscreen)}
            className={cn(
              "p-2 rounded-lg transition-all",
              isFullscreen ? "bg-black text-white" : "hover:bg-gray-100"
            )}
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
          >
            <Maximize className="w-4 h-4" />
          </button>

          <div className="h-4 w-px bg-gray-200 mx-2" />
          
          <button 
            onClick={downloadPDF}
            className="flex items-center gap-2 px-3 py-1.5 bg-black text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-all shadow-lg"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download PDF</span>
          </button>
        </div>
      </div>

      <div 
        ref={containerRef}
        className={cn(
          "w-full bg-[#f8f8f8] rounded-3xl overflow-auto shadow-inner flex items-center justify-center architectural-grid relative",
          isFullscreen ? "flex-1 min-h-0" : "min-h-[500px]"
        )}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: zoom }}
          drag={zoom > 1}
          dragConstraints={containerRef}
          className="bg-white shadow-2xl p-1 relative cursor-grab active:cursor-grabbing"
          style={{
            width: plotDimensions.width * scale,
            height: plotDimensions.length * scale
          }}
        >
          <svg 
            viewBox={`0 0 ${plotDimensions.width} ${plotDimensions.length}`}
            className="w-full h-full"
          >
            {/* Grid for scaling references */}
            <defs>
              <pattern id="smallGrid" width="1" height="1" patternUnits="userSpaceOnUse">
                <path d="M 1 0 L 0 0 0 1" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="0.05"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#smallGrid)" />

            {/* Compass / North Indicator */}
            <g transform={`translate(${plotDimensions.width - 4}, 4)`} opacity="0.6">
              <circle r="2.5" fill="white" stroke="black" strokeWidth="0.1" />
              <path d="M0 -2 L0.5 0 L0 0.5 L-0.5 0 Z" fill="black" transform="scale(3)" />
              <text y="-2.5" textAnchor="middle" fontSize="1.2" fontWeight="black" fontStyle="italic">N</text>
            </g>

            {/* Plot Border */}
            <rect 
              x="0" y="0" width={plotDimensions.width} height={plotDimensions.length} 
              fill="none" stroke="black" strokeWidth="0.2" 
            />

            {/* Walls/Segments */}
            {layout.segments?.map((seg: any, i: number) => {
              const type = seg.type?.toLowerCase();
              if (type === 'door') {
                const dx = seg.x2 - seg.x1;
                const dy = seg.y2 - seg.y1;
                const r = Math.sqrt(dx * dx + dy * dy);
                return (
                  <g key={`seg-${i}`}>
                    <line x1={seg.x1} y1={seg.y1} x2={seg.x2} y2={seg.y2} stroke="#ccc" strokeWidth="0.05" strokeDasharray="0.2 0.2" />
                    <line 
                      x1={seg.x1} y1={seg.y1} 
                      x2={seg.x1 - dy} y2={seg.y1 + dx} 
                      stroke="#000" strokeWidth="0.12" 
                    />
                    <path 
                      d={`M ${seg.x1 - dy} ${seg.y1 + dx} A ${r} ${r} 0 0 0 ${seg.x2} ${seg.y2}`} 
                      fill="none" stroke="#666" strokeWidth="0.04" strokeDasharray="0.1 0.1"
                    />
                    <text 
                      x={(seg.x1 + seg.x2) / 2} y={(seg.y1 + seg.y2) / 2} 
                      fontSize="0.8" fontWeight="bold" fill="rgba(0,0,0,0.5)" textAnchor="middle" dy="-0.2"
                    >D</text>
                  </g>
                );
              }
              if (type === 'window') {
                const dx = seg.x2 - seg.x1;
                const dy = seg.y2 - seg.y1;
                const r = Math.sqrt(dx * dx + dy * dy);
                const nx = -dy / r * 0.15;
                const ny = dx / r * 0.15;
                return (
                  <g key={`seg-${i}`}>
                    <line x1={seg.x1 - nx} y1={seg.y1 - ny} x2={seg.x2 - nx} y2={seg.y2 - ny} stroke="#000" strokeWidth="0.1" />
                    <line x1={seg.x1 + nx} y1={seg.y1 + ny} x2={seg.x2 + nx} y2={seg.y2 + ny} stroke="#000" strokeWidth="0.1" />
                    <line x1={seg.x1} y1={seg.y1} x2={seg.x2} y2={seg.y2} stroke="#3b82f6" strokeWidth="0.04" />
                    <text 
                      x={(seg.x1 + seg.x2) / 2} y={(seg.y1 + seg.y2) / 2} 
                      fontSize="0.8" fontWeight="bold" fill="rgba(0,100,255,0.6)" textAnchor="middle" dy="-0.4"
                    >W</text>
                  </g>
                );
              }
              if (type === 'column') {
                return (
                  <rect 
                    key={`seg-${i}`}
                    x={seg.x1} y={seg.y1} width={seg.x2 - seg.x1} height={seg.y2 - seg.y1} 
                    fill="#22c55e" stroke="black" strokeWidth="0.05" 
                  />
                );
              }
              return (
                <line 
                  key={i}
                  x1={seg.x1} y1={seg.y1} x2={seg.x2} y2={seg.y2}
                  stroke={seg.type === 'outer' || seg.type === 'Wall' ? '#000' : '#666'}
                  strokeWidth={seg.type === 'outer' || seg.type === 'Wall' ? '0.4' : '0.2'}
                />
              );
            })}

            {/* Rooms */}
            {layout.rooms?.map((room: any, i: number) => {
              const area = (room.width * room.height).toFixed(1);
              const minDim = Math.min(room.width, room.height);
              const isSmallRoom = minDim < 2;
              
              // Dynamic font sizes with bounds
              const titleSize = Math.max(0.25, Math.min(minDim * 0.22, 0.6));
              const subSize = Math.max(0.15, Math.min(minDim * 0.12, 0.35));

              return (
                <g key={i}>
                  <motion.rect 
                    initial={{ fill: "rgba(0,0,0,0)" }}
                    animate={{ fill: getRoomColor(room.type || room.name) }}
                    x={room.x} y={room.y} width={room.width} height={room.height}
                    className="hover:opacity-80 transition-all cursor-help"
                    style={{ stroke: 'rgba(0,0,0,0.25)', strokeWidth: 0.04 }}
                  />
                  {/* Textured pattern for wet areas */}
                  {(room.name?.toLowerCase().includes('pool') || room.name?.toLowerCase().includes('water')) && (
                    <rect 
                      x={room.x} y={room.y} width={room.width} height={room.height} 
                      fill="url(#smallGrid)" opacity="0.3" className="pointer-events-none" 
                    />
                  )}
                  {(room.name?.toLowerCase().includes('garden') || room.name?.toLowerCase().includes('landscape')) && (
                    <circle cx={room.x + 0.5} cy={room.y + 0.5} r="0.1" fill="rgba(0,0,0,0.1)" />
                  )}
                  <RoomIcon 
                    type={room.type || room.name} 
                    x={room.x + room.width / 2} 
                    y={room.y + room.height / 2 - (isSmallRoom ? 0.3 : titleSize * 1.5)} 
                    size={Math.max(0.4, titleSize * 2.5)} 
                  />
                  <text 
                    x={room.x + room.width / 2} 
                    y={room.y + room.height / 2 - (isSmallRoom ? -0.1 : titleSize * 0.1)}
                    fontWeight="900"
                    textAnchor="middle"
                    className="pointer-events-none fill-black font-sans uppercase tracking-[0.02em]"
                    style={{ fontSize: titleSize }}
                  >
                    {room.name}
                  </text>
                  {!isSmallRoom && (
                    <text 
                       x={room.x + room.width / 2} 
                       y={room.y + room.height / 2 + (titleSize * 0.8)}
                       fontWeight="bold"
                       textAnchor="middle"
                       className="pointer-events-none fill-gray-600/80 font-mono"
                       style={{ fontSize: subSize }}
                    >
                      {room.width.toFixed(1)}' x {room.height.toFixed(1)}' • {area} sq.ft
                    </text>
                  )}
                  {isSmallRoom && (
                    <text 
                       x={room.x + room.width / 2} 
                       y={room.y + room.height / 2 + titleSize * 1.2}
                       fontWeight="bold"
                       textAnchor="middle"
                       className="pointer-events-none fill-gray-500 font-mono"
                       style={{ fontSize: subSize * 0.8 }}
                    >
                      {area} sq.ft
                    </text>
                  )}
                </g>
              );
            })}

            {/* Furniture */}
            {layout.furniture?.map((item: any, i: number) => {
              const fMinDim = Math.min(item.width, item.height);
              const fSize = Math.max(0.08, Math.min(fMinDim * 0.35, 0.2));
              
              return (
                <g key={`furn-${i}`} transform={`rotate(${item.rotation || 0}, ${item.x + item.width/2}, ${item.y + item.height/2})`}>
                  <rect 
                    x={item.x} y={item.y} width={item.width} height={item.height}
                    fill="rgba(255,255,255,0.6)"
                    stroke="rgba(0,0,0,0.2)"
                    strokeWidth="0.04"
                    rx="0.05"
                  />
                  {/* Bed detail */}
                  {item.name?.toLowerCase().includes('bed') && (
                    <g opacity="0.4">
                      <rect x={item.x + 0.1} y={item.y + 0.1} width={item.width - 0.2} height={item.height * 0.3} fill="none" stroke="black" strokeWidth="0.02" />
                      <line x1={item.x} y1={item.y + item.height * 0.35} x2={item.x + item.width} y2={item.y + item.height * 0.35} stroke="black" strokeWidth="0.02" strokeDasharray="0.1 0.1" />
                    </g>
                  )}
                  {/* Sofa detail */}
                  {item.name?.toLowerCase().includes('sofa') && (
                    <g opacity="0.3">
                       <rect x={item.x + 0.1} y={item.y + 0.1} width={item.width - 0.2} height={item.height - 0.2} fill="none" stroke="black" strokeWidth="0.02" rx="0.05" />
                       <line x1={item.x + item.width * 0.25} y1={item.y} x2={item.x + item.width * 0.25} y2={item.y + item.height} stroke="black" strokeWidth="0.02" />
                       <line x1={item.x + item.width * 0.75} y1={item.y} x2={item.x + item.width * 0.75} y2={item.y + item.height} stroke="black" strokeWidth="0.02" />
                    </g>
                  )}
                  {/* Table detail */}
                  {(item.name?.toLowerCase().includes('table') || item.name?.toLowerCase().includes('desk')) && (
                    <rect x={item.x + item.width*0.1} y={item.y + item.height*0.1} width={item.width*0.8} height={item.height*0.8} fill="none" stroke="black" strokeOpacity="0.1" strokeWidth="0.02" />
                  )}
                  <text 
                     x={item.x + item.width / 2} 
                     y={item.y + item.height / 2}
                     fontWeight="700"
                     textAnchor="middle"
                     dominantBaseline="middle"
                     className="fill-gray-500/60 pointer-events-none uppercase"
                     style={{ fontSize: fSize }}
                  >
                    {item.name}
                  </text>
                </g>
              );
            })}
            {/* Entrance Marker */}
            <g transform={`translate(${plotDimensions.width / 2 - 1.5}, ${plotDimensions.length - 0.2})`}>
              <rect width="3" height="0.6" fill="#374151" rx="0.1" />
              <text x="1.5" y="0.4" textAnchor="middle" fill="white" style={{ fontSize: '0.3px' }} className="font-extrabold uppercase tracking-widest pointer-events-none">Entrance</text>
              <path d="M1.5 -0.1 L1.5 -0.4 M1.3 -0.2 L1.5 -0.4 L1.7 -0.2" stroke="#374151" strokeWidth="0.1" fill="none" className="pointer-events-none" />
            </g>
          </svg>

          {/* Scale Legend */}
          <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur pb-1 pt-2 px-3 border border-black/10 rounded font-mono text-[10px]">
            <div className="flex items-center gap-2">
              <div className="w-10 h-0.5 bg-black" />
              <span>1 UNIT = 1 FOOT</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
