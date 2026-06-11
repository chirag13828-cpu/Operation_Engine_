import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import StageList from '../components/StageList';
import CanvasNode from '../components/Orchestrate/CanvasNode';

const INITIAL_STAGES = [
  { id: 1, name: 'Initial_Handler', description: 'Handler description', status: 'Offline', color: '#FF4D4D' },
  { id: 2, name: 'Stage_Handler', description: 'handles stage one', status: 'Online', color: '#00E5FF' },
  { id: 3, name: 'Stage_Support', description: 'supports the handler', status: 'Online', color: '#00E5FF' },
  { id: 4, name: 'Stage_2', description: 'stage 2 helper', status: 'Online', color: '#00E5FF' },
  { id: 5, name: 'Stage_3', description: 'stage 3 helper', status: 'Online', color: '#00E5FF' },
];

const OrchestratePage = () => {
  const navigate = useNavigate();
  const [stagesInList, setStagesInList] = useState(INITIAL_STAGES);
  const [stagesOnCanvas, setStagesOnCanvas] = useState([]);
  const [draggingId, setDraggingId] = useState(null);
  
  // Pan and Zoom State
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [isSpacePressed, setIsSpacePressed] = useState(false);
  
  const canvasRef = useRef(null);

  // Global Key Handlers for Space-panning
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        setIsSpacePressed(true);
        if (e.target === document.body) e.preventDefault();
      }
    };
    const handleKeyUp = (e) => {
      if (e.code === 'Space') setIsSpacePressed(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Optimized Zoom/Pan (Figma-like) via native non-passive listener
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleNativeWheel = (e) => {
      // Don't intercept if scrolling inside a scrollable container (like the sidebar StageList)
      if (e.target.closest('.custom-scrollbar') || e.target.closest('.overflow-y-auto')) return;
      
      e.preventDefault();

      if (e.ctrlKey) {
        // Zoom (Handles Ctrl+Scroll and Touchpad Pinch)
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const delta = -e.deltaY;
        const factor = Math.pow(1.1, delta / 100);

        setZoom(prevZoom => {
          const nextZoom = Math.min(Math.max(prevZoom * factor, 0.1), 5);
          const zoomRatio = nextZoom / prevZoom;

          setOffset(prevOffset => ({
            x: mouseX - (mouseX - prevOffset.x) * zoomRatio,
            y: mouseY - (mouseY - prevOffset.y) * zoomRatio
          }));
          return nextZoom;
        });
      } else {
        // Pan (Handles Touchpad Scroll/Two-finger swipe)
        setOffset(prev => ({
          x: prev.x - e.deltaX,
          y: prev.y - e.deltaY
        }));
      }
    };

    canvas.addEventListener('wheel', handleNativeWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleNativeWheel);
  }, []);

  const handleMouseDown = (e) => {
    if (e.button === 1 || (e.button === 0 && (e.altKey || isSpacePressed))) {
      setIsPanning(true);
      e.preventDefault();
    }
  };

  const handleMouseMove = (e) => {
    if (isPanning) {
      setOffset(prev => ({
        x: prev.x + e.movementX,
        y: prev.y + e.movementY
      }));
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleDragStart = (stage) => {
    if (stage) setDraggingId(stage.id);
  };

  const handleDragEnd = (e, info, stage) => {
    setDraggingId(null);
    
    if (canvasRef.current && stage) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = info.point.x;
      const y = info.point.y;

      if (x > rect.left && x < rect.right && y > rect.top && y < rect.bottom) {
        // Precise drop point calculation (centering the 200x200 node)
        const relativeX = (x - rect.left - offset.x) / zoom;
        const relativeY = (y - rect.top - offset.y) / zoom;

        setStagesOnCanvas(prev => [...prev, { 
          ...stage, 
          status: 'Offline',
          color: '#FF4D4D',
          x: relativeX - 100, 
          y: relativeY - 100 
        }]);
        setStagesInList(prev => prev.filter(s => s.id !== stage.id));
      }
    }
  };

  const updateNodePosition = (id, info) => {
    setStagesOnCanvas(prev => prev.map(node => 
      node.id === id ? { ...node, x: node.x + info.offset.x / zoom, y: node.y + info.offset.y / zoom } : node
    ));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } },
  };

  return (
    <div 
      className="flex h-screen bg-[#FBFAF9] overflow-hidden select-none" 
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <Sidebar />
      
      <main 
        className={`flex-1 relative overflow-hidden flex ${isPanning || isSpacePressed ? 'cursor-grabbing' : 'cursor-default'}`} 
        ref={canvasRef}
      >
        {/* Clean Background (No dots) */}
        <div className="absolute inset-0 bg-[#FBFAF9] pointer-events-none" />

        {/* Zoomable & Pannable Node Layer */}
        <motion.div 
          className="absolute inset-0 origin-top-left pointer-events-none"
          animate={{ x: offset.x, y: offset.y, scale: zoom }}
          transition={{ type: 'spring', stiffness: 400, damping: 40 }}
        >
          {/* Dropped Nodes */}
          {stagesOnCanvas.map((node) => (
            <div key={node.id} className="pointer-events-auto">
              <CanvasNode 
                {...node}
                onDrag={(id, info) => updateNodePosition(id, info)}
              />
            </div>
          ))}
        </motion.div>

        {/* UI Overlay */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          onWheel={(e) => e.stopPropagation()}
          className={`relative p-6 flex flex-col h-full pointer-events-none w-full ${draggingId ? 'z-[2000]' : 'z-30'}`}
        >
          <motion.div variants={itemVariants} className="pointer-events-auto">
            <div className="bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 p-8 w-[360px] h-[132px] flex flex-col justify-center">
              <button 
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-900 hover:text-gray-600 transition-colors mb-1 -ml-1"
              >
                <ChevronLeft size={32} strokeWidth={2.5} />
                <h1 className="text-[32px] font-bold tracking-tight text-[#366358]">Orchestrate</h1>
              </button>
              <p className="text-[#94A3B8] text-[14px] leading-snug ml-1">
                Drag and drop states to create your own custom user journeys
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="pointer-events-auto">
            <StageList 
              stages={stagesInList}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              draggingId={draggingId}
            />
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default OrchestratePage;
