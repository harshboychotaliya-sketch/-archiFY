import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, History, List, X, Trash2, ArrowRight } from 'lucide-react';
import { db } from './lib/firebase';
import { collection, addDoc, query, where, getDocs, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import Navigation from './components/Navigation';
import ProjectForm from './components/ProjectForm';
import FloorPlan2D from './components/FloorPlan2D';
import Model3D from './components/Model3D';
import CostEstimator from './components/CostEstimator';
import InteriorVisuals from './components/InteriorVisuals';
import LandingPage from './components/LandingPage';
import Gallery from './components/Gallery';
import { generateLayouts } from './lib/gemini';
import { cn } from './lib/utils';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: 'guest-user',
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function App() {
  const [showApp, setShowApp] = useState(false);
  const [view, setView] = useState<'home' | 'gallery'>('home');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'2d' | '3d' | 'cost' | 'visuals'>('2d');
  const [currentProject, setCurrentProject] = useState<any>(null);
  const [selectedVariationIndex, setSelectedVariationIndex] = useState(0);
  const [history, setHistory] = useState<any[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    loadHistory('guest-user');
  }, []);

  const loadHistory = async (uid: string) => {
    const path = 'projects';
    try {
      const q = query(
        collection(db, path), 
        where('userId', '==', uid)
      );
      const snapshot = await getDocs(q);
      const docs = snapshot.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .sort((a: any, b: any) => {
          const timeA = a.createdAt?.seconds || 0;
          const timeB = b.createdAt?.seconds || 0;
          return timeB - timeA;
        });
      setHistory(docs);
    } catch (e) {
      console.error('Error loading history:', e);
    }
  };

  const handleGenerate = async (formData: any) => {
    setLoading(true);
    try {
      const variations = await generateLayouts(
        formData.buildingType,
        formData.subType,
        formData.length,
        formData.width,
        formData.interiorStyle,
        formData.variationCount
      );

      const project = {
        ...formData,
        userId: 'guest-user',
        variations: variations,
        createdAt: serverTimestamp(),
      };

      const path = 'projects';
      try {
        const docRef = await addDoc(collection(db, path), project);
        setCurrentProject({ id: docRef.id, ...project });
        loadHistory('guest-user');
      } catch (e) {
        handleFirestoreError(e, OperationType.CREATE, path);
      }
      
      setSelectedVariationIndex(0);
      
      // Scroll to visualizer
      setTimeout(() => {
        const el = document.getElementById('visualizer-section');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error("Generation failed", error);
      alert("Failed to generate layout. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!id) return;
    const path = `projects/${id}`;
    try {
      await deleteDoc(doc(db, 'projects', id));
      loadHistory('guest-user');
      if (currentProject?.id === id) setCurrentProject(null);
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, path);
    }
  };

  if (!showApp) {
    return <LandingPage onGetStarted={() => setShowApp(true)} onViewGallery={() => {
      setShowApp(true);
      setView('gallery');
    }} />;
  }

  const handleSelectGalleryProject = (proj: any) => {
    setCurrentProject({
      name: proj.title,
      buildingType: proj.category,
      subType: 'Redbrick Professional',
      length: proj.dimensions.length,
      width: proj.dimensions.width,
      interiorStyle: 'Premium Architectural',
      variationCount: 1,
      variations: [proj.layout],
      userId: 'guest-user',
      createdAt: serverTimestamp()
    });
    setSelectedVariationIndex(0);
    setView('home');
    
    // Scroll to visualization area
    setTimeout(() => {
      document.getElementById('2d-plan-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      <Navigation currentView={view} onViewChange={setView} />
      
      <main className="max-w-7xl mx-auto px-6 pt-24 space-y-20">
        {view === 'gallery' ? (
          <Gallery onSelectProject={handleSelectGalleryProject} />
        ) : (
          <>
            {/* Hero Section */}
            <header className="flex flex-col items-center text-center space-y-6 pt-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-3 py-1 bg-black text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            <Sparkles className="w-3 h-3" />
            Empowering Modern Architecture
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-bold tracking-tight text-balance max-w-4xl"
          >
            Design Your <span className="italic serif font-light text-gray-400">Future Space</span> with AI
          </motion.h1>
          <button 
            onClick={() => setShowApp(false)}
            className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
          >
            &larr; Back to Landing
          </button>
        </header>

        {/* Input & Visualizer Grid */}
        <section className="grid grid-cols-1 gap-12 lg:gap-20 pb-20">
          <div className="glass-panel rounded-[40px] p-8 md:p-12">
            <ProjectForm onGenerate={handleGenerate} loading={loading} />
          </div>

          <AnimatePresence>
            {currentProject && (
              <motion.div 
                id="visualizer-section"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-12 pt-10 border-t border-gray-100"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-4">
                     <div className="flex items-center gap-3">
                        <span className="p-2 bg-gray-100 rounded-xl text-xs font-bold uppercase tracking-widest">{currentProject.buildingType}</span>
                        <h2 className="text-4xl font-bold tracking-tight">{currentProject.name}</h2>
                     </div>
                     <p className="text-gray-400 flex items-center gap-2 text-sm font-medium">
                        <ArrowRight className="w-4 h-4" /> {currentProject.length}ft x {currentProject.width}ft Plot &bull; {currentProject.interiorStyle} Style
                     </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {currentProject.variations?.map((v: any, idx: number) => (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariationIndex(idx)}
                          className={cn(
                            "px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap border",
                            selectedVariationIndex === idx 
                              ? "bg-black text-white border-black" 
                              : "bg-white text-gray-500 border-gray-100 hover:border-gray-200"
                          )}
                        >
                          {v.name || `Var ${idx + 1}`}
                        </button>
                      ))}
                    </div>

                    <div className="flex p-1 bg-gray-100 rounded-2xl">
                      <button 
                        onClick={() => setActiveTab('2d')}
                        className={cn("px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all", activeTab === '2d' ? "bg-white shadow-sm" : "text-gray-400 hover:text-gray-600")}
                      >2D View</button>
                      <button 
                        onClick={() => setActiveTab('3d')}
                        className={cn("px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all", activeTab === '3d' ? "bg-white shadow-sm" : "text-gray-400 hover:text-gray-600")}
                      >3D Model</button>
                      <button 
                        onClick={() => setActiveTab('cost')}
                        className={cn("px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all", activeTab === 'cost' ? "bg-white shadow-sm" : "text-gray-400 hover:text-gray-600")}
                      >Cost Estimate</button>
                      <button 
                        onClick={() => setActiveTab('visuals')}
                        className={cn("px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all", activeTab === 'visuals' ? "bg-white shadow-sm" : "text-gray-400 hover:text-gray-600")}
                      >Interior Design</button>
                    </div>
                  </div>
                </div>

                <div className="min-h-[600px]">
                  {activeTab === '2d' && (
                    <FloorPlan2D 
                      layout={currentProject.variations[selectedVariationIndex]} 
                      plotDimensions={{length: currentProject.length, width: currentProject.width}} 
                    />
                  )}
                  {activeTab === '3d' && (
                    <Model3D 
                      layout={currentProject.variations[selectedVariationIndex]} 
                      plotDimensions={{length: currentProject.length, width: currentProject.width}} 
                    />
                  )}
                  {activeTab === 'cost' && (
                    <CostEstimator 
                      layout={currentProject.variations[selectedVariationIndex]} 
                    />
                  )}
                  {activeTab === 'visuals' && (
                    <InteriorVisuals 
                      layout={currentProject.variations[selectedVariationIndex]} 
                      buildingType={currentProject.buildingType}
                      style={currentProject.interiorStyle}
                    />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
          </>
        )}
      </main>

      {/* History Drawer Toggle */}
      <button 
        onClick={() => setShowHistory(true)}
        className="fixed bottom-8 right-8 z-40 p-4 bg-black text-white rounded-full shadow-2xl hover:scale-110 transition-all flex items-center gap-2 group"
      >
        <History className="w-5 h-5" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold text-xs uppercase tracking-widest">
          Recent Projects
        </span>
      </button>

      {/* History Drawer */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <List className="w-5 h-5" />
                  <h3 className="font-bold text-xl">Project Library</h3>
                </div>
                <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {history.length > 0 ? (
                  history.map((proj) => (
                    <div 
                      key={proj.id} 
                      onClick={() => {
                        setCurrentProject(proj);
                        setShowHistory(false);
                        setTimeout(() => document.getElementById('visualizer-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
                      }}
                      className="group p-5 border border-gray-100 rounded-3xl hover:border-black cursor-pointer transition-all space-y-3"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-sm">{proj.name}</h4>
                          <p className="text-[10px] text-gray-400 uppercase tracking-widest">{proj.buildingType} &bull; {proj.subType}</p>
                        </div>
                        <button 
                          onClick={(e) => deleteProject(proj.id, e)}
                          className="opacity-0 group-hover:opacity-100 p-2 text-gray-300 hover:text-red-500 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                        <span className="text-[10px] font-mono text-gray-500">{proj.length}x{proj.width}ft</span>
                        <span className="text-xs font-bold">₹{proj.variations?.[0]?.materials?.reduce((acc: number, curr: any) => acc + (curr.cost || 0), 0).toLocaleString('en-IN') || 0}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-40 flex flex-col items-center justify-center text-gray-400 space-y-2 italic">
                    <p className="text-sm">No saved projects yet.</p>
                    <p className="text-[10px] uppercase tracking-widest">Start by generating a layout</p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
