import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { motion, AnimatePresence } from 'motion/react';
import { Layout, Box } from 'lucide-react';
import { cn } from '../lib/utils';

interface Model3DProps {
  layout: any;
  plotDimensions: { length: number; width: number };
}

export default function Model3D({ layout, plotDimensions }: Model3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'external' | 'interior'>('external');

  useEffect(() => {
    if (!layout || !mountRef.current) return;

    const isInterior = viewMode === 'interior';

    // scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isInterior ? 0xf3f4f6 : 0xf9f9f7);

    // camera
    const camera = new THREE.PerspectiveCamera(45, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.set(20, 20, 20);

    // renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, logarithmicDepthBuffer: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);

    // controls
    const orbitControls = new OrbitControls(camera, renderer.domElement);
    orbitControls.enableDamping = true;
    orbitControls.dampingFactor = 0.05;

    // lights
    const ambientLight = new THREE.AmbientLight(0xffffff, isInterior ? 0.4 : 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(10, 20, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);

    if (isInterior) {
      const spotLight = new THREE.SpotLight(0xffffff, 1);
      spotLight.position.set(0, 15, 0);
      spotLight.angle = Math.PI / 4;
      scene.add(spotLight);
    }

    // floor mesh
    const floorGeo = new THREE.BoxGeometry(plotDimensions.width, 0.2, plotDimensions.length);
    let floorColor = 0xffffff;
    if (layout.interiorDetails?.flooring?.toLowerCase().includes('wood')) floorColor = 0xdeb887;
    if (layout.interiorDetails?.flooring?.toLowerCase().includes('marble')) floorColor = 0xf8f8f8;
    
    const floorMat = new THREE.MeshPhongMaterial({ color: floorColor, shininess: 30 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -0.1;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Grid helper
    const gridHelper = new THREE.GridHelper(Math.max(plotDimensions.width, plotDimensions.length) * 3, 20, 0xdddddd, 0xeeeeee);
    gridHelper.position.y = -0.15;
    scene.add(gridHelper);

    const getRoomColor3D = (type: string) => {
      const t = type?.toLowerCase() || '';
      if (t.includes('hall') || t.includes('living')) return 0xbae6fd; // Sky Blue
      if (t.includes('kitchen')) return 0xfecaca; // Light Red
      if (t.includes('bedroom')) return 0xdcfce7; // Mint Green
      if (t.includes('pooja') || t.includes('office') || t.includes('cabin')) return 0xfef3c7; // Amber/Gold
      if (t.includes('washroom') || t.includes('toilet') || t.includes('bath')) return 0xecfeff; // Cyan
      if (t.includes('senior') || t.includes('citizen')) return 0xfbbf24; // Yellow/Amber
      if (t.includes('gym') || t.includes('fitness')) return 0x818cf8; // Indigo
      if (t.includes('play')) return 0x4ade80; // Bright Green
      if (t.includes('garden') || t.includes('landscape') || t.includes('park') || t.includes('lawn')) return 0x22c55e; // Grass Green
      if (t.includes('pool') || t.includes('water') || t.includes('pond') || t.includes('lake')) return 0x0ea5e9; // Water Blue
      if (t.includes('road') || t.includes('path') || t.includes('walking') || t.includes('street')) return 0x374151; // Slate Gray
      if (t.includes('guard') || t.includes('security')) return 0x4b5563; // Dark Gray
      return 0xf3f4f6; // Default Gray
    };

    // Rooms & Walls
    layout.rooms?.forEach((room: any) => {
      const standardWallHeight = 2.8;
      const wallHeight = (isInterior) ? 0.5 : standardWallHeight;
      const posX = room.x + room.width / 2 - plotDimensions.width / 2;
      const posZ = room.y + room.height / 2 - plotDimensions.length / 2;

      const isWater = room.name?.toLowerCase().includes('pool') || room.name?.toLowerCase().includes('water') || room.name?.toLowerCase().includes('pond') || room.name?.toLowerCase().includes('lake');
      const isGarden = room.name?.toLowerCase().includes('garden') || room.name?.toLowerCase().includes('park') || room.name?.toLowerCase().includes('landscape') || room.name?.toLowerCase().includes('play');
      const isPath = room.name?.toLowerCase().includes('path') || room.name?.toLowerCase().includes('walking') || room.name?.toLowerCase().includes('road');
      
      const h = isWater || isGarden || isPath ? (isInterior ? 0.1 : 0.3) : wallHeight;
      const geometry = new THREE.BoxGeometry(room.width, h, room.height);
      const material = new THREE.MeshPhongMaterial({ 
        color: getRoomColor3D(room.type || room.name), 
        transparent: true, 
        opacity: isWater ? 0.7 : (isInterior ? 0.3 : 0.6),
        side: THREE.DoubleSide,
        shininess: isWater ? 100 : 30
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(posX, isWater || isGarden || isPath ? 0.05 : wallHeight / 2, posZ);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);

      // Room Edges (Outline)
      const edges = new THREE.EdgesGeometry(geometry);
      const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.15 }));
      line.position.copy(mesh.position);
      scene.add(line);

      // Labels
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = 512; canvas.height = 256;
        context.font = 'Bold 90px Inter, sans-serif';
        context.fillStyle = 'black';
        context.textAlign = 'center';
        context.fillText(room.name.toUpperCase(), 256, 110);
        
        context.font = 'Bold 45px Inter, sans-serif';
        context.fillStyle = 'rgba(0,0,0,0.6)';
        context.fillText(`${room.width}' x ${room.height}'`, 256, 180);

        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(spriteMaterial);
        const minDim = Math.min(room.width, room.height);
        const spriteScale = Math.max(3, minDim * 1.1);
        sprite.scale.set(spriteScale, spriteScale * 0.5, 1);
        sprite.position.set(posX, h + 0.8, posZ);
        scene.add(sprite);
      }
    });

    // Add Entrance Marker in 3D
    const entryGeo = new THREE.BoxGeometry(2, 0.1, 0.5);
    const entryMat = new THREE.MeshPhongMaterial({ color: 0x000000 });
    const entryMesh = new THREE.Mesh(entryGeo, entryMat);
    entryMesh.position.set(0, 0.05, plotDimensions.length / 2);
    scene.add(entryMesh);

    const entryLabelCanvas = document.createElement('canvas');
    const entryCtx = entryLabelCanvas.getContext('2d');
    if (entryCtx) {
      entryLabelCanvas.width = 512; entryLabelCanvas.height = 128;
      entryCtx.font = 'Bold 80px Inter, sans-serif';
      entryCtx.fillStyle = 'black';
      entryCtx.textAlign = 'center';
      entryCtx.fillText('MAIN ENTRANCE', 256, 100);
      const entryTex = new THREE.CanvasTexture(entryLabelCanvas);
      const entrySpriteMat = new THREE.SpriteMaterial({ map: entryTex, transparent: true });
      const entrySprite = new THREE.Sprite(entrySpriteMat);
      entrySprite.scale.set(5, 1.25, 1);
      entrySprite.position.set(0, 2, plotDimensions.length / 2 + 0.5);
      scene.add(entrySprite);
    }

    // Draw Furniture
    layout.furniture?.forEach((item: any) => {
      const isCloset = item.name?.toLowerCase().includes('closet') || item.name?.toLowerCase().includes('wardrobe');
      const furnHeight = isCloset ? 2.0 : 0.6; 
      const furnGeo = new THREE.BoxGeometry(item.width, furnHeight, item.height);
      const isSeating = item.name?.toLowerCase().includes('sofa') || item.name?.toLowerCase().includes('chair');
      const isBed = item.name?.toLowerCase().includes('bed');
      
      const furnMat = new THREE.MeshPhongMaterial({ 
        color: isSeating ? 0x4f46e5 : isBed ? 0x059669 : 0xd97706, // Indigo seating, Green bed, Wood others
        shininess: 20
      });
      const furnMesh = new THREE.Mesh(furnGeo, furnMat);
      
      const posX = item.x + item.width / 2 - plotDimensions.width / 2;
      const posZ = item.y + item.height / 2 - plotDimensions.length / 2;
      
      furnMesh.position.set(posX, furnHeight / 2, posZ);
      furnMesh.rotation.y = (item.rotation || 0) * (Math.PI / 180);
      furnMesh.castShadow = true;
      furnMesh.receiveShadow = true;
      scene.add(furnMesh);
    });

    const animate = () => {
      requestAnimationFrame(animate);
      orbitControls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [layout, plotDimensions, viewMode]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">3D Visualization</h3>
        <div className="flex items-center p-1 bg-gray-100/80 rounded-xl border border-black/5">
          <button
            onClick={() => setViewMode('external')}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all uppercase tracking-wider",
              viewMode === 'external' ? "bg-white text-indigo-600 shadow-sm" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <Box size={12} /> External
          </button>
          <button
            onClick={() => setViewMode('interior')}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all uppercase tracking-wider",
              viewMode === 'interior' ? "bg-white text-indigo-600 shadow-sm" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <Layout size={12} /> Interior
          </button>
        </div>
      </div>
      
      <div className="relative group">
        <div 
          ref={mountRef} 
          className="w-full h-[600px] bg-[#f0f0f0] rounded-3xl overflow-hidden shadow-inner cursor-move border border-black/5"
        />

        {/* Color Legend */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-black/5 shadow-xl pointer-events-none flex flex-col gap-2">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Color Legend</p>
          {[
            { label: 'Living/Hall', color: '#bae6fd' },
            { label: 'Bedroom', color: '#dcfce7' },
            { label: 'Kitchen', color: '#fecaca' },
            { label: 'Garden/Lawn', color: '#22c55e' },
            { label: 'Water Body', color: '#0ea5e9' },
            { label: 'Path/Road', color: '#374151' },
            { label: 'Gym/Senior', color: '#818cf8' },
            { label: 'Play Area', color: '#4ade80' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
              <span className="text-[9px] font-bold text-gray-700 uppercase tracking-tight">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-black/5 flex items-center gap-3 shadow-lg pointer-events-none">
          <div className="flex flex-col">
             <span className="text-[10px] font-black text-gray-800 tracking-tighter">ORBIT CONTROLS</span>
             <span className="text-[8px] text-gray-400 font-bold uppercase">Drag to Rotate • Scroll to Zoom</span>
          </div>
        </div>
      </div>
    </div>
  );
}

