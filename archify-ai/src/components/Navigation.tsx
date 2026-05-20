import { Layout, User as UserIcon, Image as ImageIcon, Home } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavigationProps {
  currentView: 'home' | 'gallery';
  onViewChange: (view: 'home' | 'gallery') => void;
}

export default function Navigation({ currentView, onViewChange }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel h-16 px-6 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onViewChange('home')}>
          <div className="p-2 bg-black rounded-lg">
            <Layout className="text-white w-5 h-5" />
          </div>
          <span className="font-bold tracking-tight text-xl">Archify AI</span>
        </div>

        <div className="hidden md:flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => onViewChange('home')}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
              currentView === 'home' ? "bg-white text-black shadow-sm" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <Home className="w-3.5 h-3.5" />
            Architect
          </button>
          <button 
            onClick={() => onViewChange('gallery')}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
              currentView === 'gallery' ? "bg-white text-black shadow-sm" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Cityweft Gallery
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-xs font-semibold">Guest Designer</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">Public Access</span>
          </div>
          <div className="p-2 bg-gray-100 rounded-full">
            <UserIcon className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>
    </nav>
  );
}
