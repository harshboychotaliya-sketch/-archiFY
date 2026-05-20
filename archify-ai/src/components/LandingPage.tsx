import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Home, Layout, IndianRupee, Box, MousePointer2 } from 'lucide-react';
import LuxuryHouseHero from './LuxuryHouseHero';

interface LandingPageProps {
  onGetStarted: () => void;
  onViewGallery: () => void;
}

export default function LandingPage({ onGetStarted, onViewGallery }: LandingPageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <Layout className="w-5 h-5 text-white" />
          </div>
          <span className="font-black uppercase tracking-tighter text-xl text-black">Archify AI</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onViewGallery}
            className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
          >
            Gallery
          </button>
          <button 
            onClick={onGetStarted}
            className="px-6 py-2.5 bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform active:scale-95"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center space-y-12"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 border border-black/5 rounded-full">
             <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
             </span>
             <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">The Future of Indian Architecture</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.85] max-w-5xl mx-auto"
          >
            BEYOND <span className="text-gray-300">LIMITS</span>,<br />
            PURE <span className="italic">DESIGN</span>.
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed"
          >
            Revolutionizing how India builds. From residential havens to industrial giants, our AI generates production-ready blueprints in seconds.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onClick={onGetStarted}
              className="px-10 py-5 bg-black text-white rounded-[2rem] font-bold flex items-center gap-3 transition-all hover:pr-12 group"
            >
              Start Generating
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onViewGallery}
              className="px-10 py-5 bg-white border border-gray-100 text-black rounded-[2rem] font-bold flex items-center gap-3 transition-all hover:bg-gray-50"
            >
              View Cityweft Designs
            </button>
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-black flex items-center justify-center text-[10px] font-bold text-white">
                1k+
              </div>
            </div>
          </motion.div>

          {/* Luxury 3D House Scene */}
          <motion.div 
            variants={itemVariants}
            className="w-full h-[500px] mt-12 bg-gray-50 rounded-[4rem] relative overflow-hidden group"
          >
            <div className="absolute top-12 left-12 z-20 text-left">
               <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Interactive Preview</span>
               <h3 className="text-2xl font-bold tracking-tighter mt-2">V2.0 Architectural Shader</h3>
            </div>
            <LuxuryHouseHero />
            <div className="absolute bottom-12 right-12 z-20">
               <p className="text-[10px] font-mono text-gray-400 italic">DRAG TO EXPLORE MODEL</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-32"
        >
          {[
            { icon: Layout, title: "Indian Styles", desc: "Hall, Pooja Room, Master Bedroom layouts that follow Indian culture." },
            { icon: Box, title: "3D Visualization", desc: "Interactive 3D models with furniture and flooring textures." },
            { icon: IndianRupee, title: "Rupee Estimates", desc: "Real-time cost breakdowns in INR with category-wise tracking." },
            { icon: MousePointer2, title: "Interactive Canvas", desc: "Highly detailed 2D plans with clear space identification." }
          ].map((feature, i) => (
            <div key={i} className="p-8 bg-gray-50 rounded-[2.5rem] space-y-4 hover:bg-black group transition-colors duration-500">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-white/10 transition-colors">
                  <feature.icon className="w-6 h-6 text-black group-hover:text-white" />
               </div>
               <h3 className="font-bold text-lg group-hover:text-white">{feature.title}</h3>
               <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Architectural Showcase */}
        <section className="mt-48 space-y-12">
          <div className="text-left space-y-4">
             <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">Project Categories</h2>
             <p className="text-4xl font-bold tracking-tight">Specialized for every sector.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Smart Cities', img: '1449824913968-0d952015274d', category: 'Urban' },
              { title: 'Corporate HQ', img: '1497366216548-37526070297c', category: 'Office' },
              { title: 'Whitehouse Villa', img: '1600585154340-be6161a56a0c', category: 'Luxury' },
              { title: 'Vertical Gardens', img: '1582268611958-ebfd161ef9cf', category: 'Landscape' },
              { title: 'Smart Hospitals', img: '1512678131238-2a50a0ca20df', category: 'Health' },
              { title: 'Industrial Factories', img: '1581092160607-ee22621ddbb3', category: 'Industrial' },
              { title: 'Modern Schools', img: '1523050854058-8df90110c9f1', category: 'Education' },
              { title: 'Grocery Hubs', img: '1506484334406-cc6e589862f9', category: 'Retail' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group relative h-[400px] rounded-[3rem] overflow-hidden bg-gray-100 border border-black/5 flex flex-col justify-end p-8"
              >
                <img 
                  src={`https://images.unsplash.com/photo-${item.img}?auto=format&fit=crop&q=80&w=1000`} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  alt={item.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60" />
                <div className="relative z-10 space-y-2">
                   <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">{item.category}</span>
                   <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                   <button 
                      onClick={onViewGallery} 
                      className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/20 pb-1 opacity-0 group-hover:opacity-100 transition-all shadow-none h-auto bg-transparent border-t-0 border-x-0 rounded-none p-0"
                    >
                      Explore Gallery
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Visual Preview */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 relative rounded-[4rem] overflow-hidden aspect-[16/7] shadow-2xl border border-black/5"
        >
           <img 
            src="https://images.unsplash.com/photo-1600607687946-3b0d7428236f?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Interior Preview"
            referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-black/20" />
           <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end backdrop-blur-xl bg-white/10 p-8 rounded-[3rem] border border-white/20">
              <div className="text-white space-y-1">
                 <h4 className="text-2xl font-black italic tracking-tighter">PREMIUM INTERIORS</h4>
                 <p className="text-xs font-bold uppercase tracking-widest text-white/60">Fully Generated with AI Control</p>
              </div>
              <button 
                onClick={onGetStarted}
                className="bg-white text-black px-8 py-3 rounded-2xl font-bold text-sm"
              >
                Get Started
              </button>
           </div>
        </motion.div>
      </main>

      <footer className="py-20 px-6 border-t border-gray-100 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Layout className="w-5 h-5 text-white" />
            </div>
            <span className="font-black uppercase tracking-tighter text-xl">Archify AI</span>
            <span className="text-[10px] bg-black text-white px-2 py-0.5 rounded font-bold">2.0</span>
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">© 2026 Architectural Intelligence Engine</p>
          <div className="flex gap-6">
             {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
               <a key={social} href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">{social}</a>
             ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
