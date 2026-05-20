import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ExternalLink, Image as ImageIcon, MapPin, Calendar, User, LayoutGrid, List, ArrowRight, Home, Building2, Building, TreePine, Lightbulb, ChevronLeft, Factory, Hospital, School, Dumbbell, Map, Download, Save } from 'lucide-react';
import { fetchRedbrickProjects, RedbrickProject } from '../services/cityweftService';
import { cn } from '../lib/utils';
import FloorPlan2D from './FloorPlan2D';

interface GalleryProps {
  onSelectProject: (project: RedbrickProject) => void;
}

export default function Gallery({ onSelectProject }: GalleryProps) {
  const [projects, setProjects] = useState<RedbrickProject[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<RedbrickProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [displayMode, setDisplayMode] = useState<'photo' | 'blueprint'>('photo');
  const [selectedProject, setSelectedProject] = useState<RedbrickProject | null>(null);

  const handleDownloadBlueprint = (project: RedbrickProject) => {
    const blueprintData = {
      ...project,
      download_timestamp: new Date().toISOString(),
      standard: 'Redbrick Professional v4.5'
    };
    const blob = new Blob([JSON.stringify(blueprintData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.title.replace(/\s+/g, '_')}_Blueprint.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const categories = [
    { id: 'Home', name: 'Home', icon: Home, description: 'Family residences & cottages' },
    { id: 'Villa', name: 'Villa', icon: Home, description: 'Premium luxury residences' },
    { id: 'Apartment', name: 'Apartment', icon: Building, description: 'High-density living units' },
    { id: 'Corporate Office', name: 'Corporate Office', icon: Building2, description: 'Modern workspaces & HQs' },
    { id: 'Factory', name: 'Factory', icon: Factory, description: 'Industrial plants & logistics' },
    { id: 'Hospital', name: 'Hospital', icon: Hospital, description: 'Medical wings & clinics' },
    { id: 'School', name: 'School', icon: School, description: 'Educational campuses' },
    { id: 'Gym', name: 'Gym', icon: Dumbbell, description: 'Fitness & wellness centers' },
    { id: 'Garden', name: 'Garden', icon: TreePine, description: 'Public parks & landscapes' },
    { id: 'City Layout', name: 'City Layout', icon: Map, description: 'Urban masterplans' },
  ];

  useEffect(() => {
    const loadProjects = async () => {
      setLoading(true);
      const data = await fetchRedbrickProjects();
      setProjects(data);
      setLoading(false);
    };
    loadProjects();
  }, []);

  useEffect(() => {
    let result = projects;
    
    if (activeCategory) {
      result = result.filter(p => p.category === activeCategory);
    }
    
    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredProjects(result);
  }, [searchQuery, activeCategory, projects]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] space-y-6">
        <div className="w-16 h-16 border-8 border-gray-100 border-t-black rounded-full animate-spin shadow-inner" />
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 animate-pulse">Syncing Redbricks Network...</p>
      </div>
    );
  }

  // Initial stage: Choose Building Type
  if (!activeCategory) {
    return (
      <section className="space-y-16 py-10">
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-sm font-black uppercase tracking-[0.25em] text-gray-400 mb-2">Architectural Network v2.0</h2>
            <p className="text-6xl font-black tracking-tighter">What are you <span className="text-gray-300">building?</span></p>
          </motion.div>
          <p className="max-w-xl mx-auto text-gray-500 font-medium leading-relaxed">
            Select a specialized category to explore professional Redbrick blueprints and high-performance architectural layouts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              onClick={() => setActiveCategory(cat.id)}
              className="group cursor-pointer p-10 bg-white border border-gray-100 rounded-[56px] hover:border-black/10 hover:shadow-2xl transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-gray-50 rounded-bl-full -mr-12 -mt-12 group-hover:bg-black group-hover:rotate-12 group-hover:scale-110 transition-all duration-500" />
              
              <div className="relative space-y-8">
                <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center group-hover:bg-white group-hover:rotate-12 transition-all shadow-sm">
                  <cat.icon className="w-10 h-10 group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h3 className="text-3xl font-black tracking-tight mb-2 group-hover:translate-x-2 transition-transform">{cat.name}</h3>
                  <p className="text-sm text-gray-400 font-medium">{cat.description}</p>
                </div>
                <div className="pt-6 flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] text-black/20 group-hover:text-black transition-colors">
                  EXPLORE BLUEPRINTS <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <button 
            onClick={() => setActiveCategory(null)}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
          >
            <ChevronLeft className="w-3 h-3" /> Back to Categories
          </button>
          <div className="flex items-center gap-4">
            <h2 className="text-4xl font-black tracking-tight">{activeCategory} <span className="text-gray-300">Network</span></h2>
            <div className="px-3 py-1 bg-gray-100 rounded-full text-[9px] font-black text-gray-400 uppercase tracking-widest">
              {filteredProjects.length} Verified Blueprints
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text"
              placeholder="Search layout name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 pr-6 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all w-full md:w-64"
            />
          </div>
          <div className="flex p-1 bg-gray-50 rounded-2xl border border-gray-100">
            <button 
              onClick={() => setDisplayMode('photo')}
              className={cn("px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", displayMode === 'photo' ? "bg-white shadow-sm text-black" : "text-gray-400")}
            >
              Photo
            </button>
            <button 
              onClick={() => setDisplayMode('blueprint')}
              className={cn("px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", displayMode === 'blueprint' ? "bg-white shadow-sm text-black" : "text-gray-400")}
            >
              Blueprint
            </button>
          </div>
          <div className="flex p-1 bg-gray-50 rounded-2xl border border-gray-100">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn("p-2 rounded-xl transition-all", viewMode === 'grid' ? "bg-white shadow-sm text-black" : "text-gray-400")}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-2 rounded-xl transition-all", viewMode === 'list' ? "bg-white shadow-sm text-black" : "text-gray-400")}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
            <Search className="w-10 h-10" />
          </div>
          <p className="text-gray-400 font-medium">No {activeCategory} layouts found matching your search.</p>
          <button 
            onClick={() => { setSearchQuery(''); setActiveCategory(null); }}
            className="text-sm font-black underline decoration-2 underline-offset-4"
          >
            Show all categories
          </button>
        </div>
      ) : (
        <motion.div 
          layout
          className={cn(
            "grid gap-8",
            viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
          )}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className={cn(
                  "group cursor-pointer bg-white border border-gray-100 rounded-[32px] overflow-hidden hover:border-black/10 hover:shadow-2xl transition-all",
                  viewMode === 'list' ? "flex flex-col md:flex-row h-auto md:h-64" : ""
                )}
              >
                <div className={cn(
                  "relative overflow-hidden",
                  viewMode === 'list' ? "w-full md:w-1/3 h-64 md:h-full" : "h-64"
                )}>
                  {displayMode === 'photo' ? (
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-50 flex items-center justify-center p-4">
                      <div className="scale-[0.4] origin-center opacity-40 group-hover:opacity-100 transition-opacity">
                        <FloorPlan2D layout={project.layout} plotDimensions={project.dimensions} />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px] gap-4">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black shadow-xl hover:scale-110 transition-transform"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDownloadBlueprint(project); }}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black shadow-xl hover:scale-110 transition-transform"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-black text-white rounded-full text-[9px] font-mono tracking-widest shadow-lg">
                      {project.dimensions.width}ft x {project.dimensions.length}ft
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
                      <span className="text-[10px] font-mono text-gray-400">{project.year}</span>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                        <User className="w-3 h-3 text-gray-400" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{project.author}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-300">
                      <MapPin className="w-3 h-3" />
                      {project.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xl z-[100]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-10 bg-white z-[110] rounded-[48px] overflow-hidden flex flex-col md:flex-row shadow-2xl"
            >
              <div className={cn(
                "h-64 md:h-full relative bg-gray-50 flex items-center justify-center overflow-auto transition-all duration-700",
                displayMode === 'blueprint' ? "w-full md:w-[65%]" : "w-full md:w-1/2"
              )}>
                {displayMode === 'blueprint' ? (
                  <div className="p-8 w-full h-full flex items-center justify-center">
                    <FloorPlan2D 
                      layout={selectedProject.layout} 
                      plotDimensions={selectedProject.dimensions}
                    />
                  </div>
                ) : (
                  <img 
                    src={selectedProject.imageUrl} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-8 left-8 p-4 bg-black/10 hover:bg-black/20 backdrop-blur-md rounded-full text-black transition-all md:hidden"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </div>
              <div className={cn(
                "p-10 md:p-20 overflow-y-auto space-y-10 transition-all duration-700",
                displayMode === 'blueprint' ? "flex-1 md:max-w-[35%]" : "flex-1"
              )}>
                <div className="flex items-center justify-between">
                  <span className="px-4 py-1.5 bg-gray-100 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                    {selectedProject.category} Project
                  </span>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="p-4 hover:bg-gray-100 rounded-full transition-colors hidden md:block"
                  >
                    <ExternalLink className="w-6 h-6 rotate-45 text-gray-400" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <h2 className="text-5xl font-black tracking-tighter leading-none">{selectedProject.title}</h2>
                  <p className="text-xl text-gray-500 font-medium leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-10 border-t border-gray-100">
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Design By</span>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-400" />
                      </div>
                      <p className="font-bold">{selectedProject.author}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Location</span>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-gray-400" />
                      </div>
                      <p className="font-bold">{selectedProject.location}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Completion</span>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-gray-400" />
                      </div>
                      <p className="font-bold">{selectedProject.year}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Platform</span>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                      <p className="font-bold">Redbricks v4.5 Professional</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                      {displayMode === 'blueprint' ? 'Perspective Rendering' : 'Technical Layout Preview'}
                    </span>
                    <span className="text-[10px] bg-black text-white px-2 py-0.5 rounded font-mono">SPEC V2.0</span>
                  </div>
                  <div className="bg-gray-50 rounded-[32px] border border-gray-100 overflow-hidden">
                    {displayMode === 'blueprint' ? (
                      <img src={selectedProject.imageUrl} alt="Perspective" className="w-full h-64 object-cover" />
                    ) : (
                      <div className="p-8">
                        <FloorPlan2D 
                          layout={selectedProject.layout} 
                          plotDimensions={selectedProject.dimensions}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => {
                      onSelectProject(selectedProject);
                      setSelectedProject(null);
                    }}
                    className="flex-1 py-6 bg-black text-white rounded-3xl font-black text-sm hover:scale-[1.02] transition-transform shadow-2xl flex items-center justify-center gap-3"
                  >
                    <span>ADAPT BLUEPRINT</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleDownloadBlueprint(selectedProject)}
                    className="flex-1 py-6 bg-gray-100 text-black rounded-3xl font-black text-sm hover:scale-[1.02] transition-transform flex items-center justify-center gap-3"
                  >
                    <Download className="w-5 h-5" />
                    <span>DOWNLOAD JSON</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
