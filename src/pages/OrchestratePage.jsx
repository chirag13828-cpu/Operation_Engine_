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
  const [isPanning, setIsPanning] = useState(false);
  const [isSpacePressed, setIsSpacePressed] = useState(false);
  const [selectedStageId, setSelectedStageId] = useState(null);

  const transformRef = useRef({ zoom: 1, x: 0, y: 0 });
  const panLayerRef = useRef(null);
  const rafRef = useRef(null);
  const canvasRef = useRef(null);
  const isPanningRef = useRef(false);

  // Space key for panning
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === 'Space' && !e.repeat && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        setIsSpacePressed(true);
        e.preventDefault();
      }
    };
    const onKeyUp = (e) => {
      if (e.code === 'Space') setIsSpacePressed(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Wheel zoom/pan
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e) => {
      if (e.target.closest('.ui-panel')) return;
      e.preventDefault();
      const { zoom, x, y } = transformRef.current;
      if (e.ctrlKey || e.metaKey) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const factor = Math.pow(1.1, -e.deltaY / 100);
        const nextZoom = Math.min(Math.max(zoom * factor, 0.05), 4);
        const ratio = nextZoom / zoom;
        transformRef.current = { zoom: nextZoom, x: mx - (mx - x) * ratio, y: my - (my - y) * ratio };
      } else {
        const dx = e.shiftKey && e.deltaX === 0 ? e.deltaY : e.deltaX;
        const dy = e.shiftKey && e.deltaX === 0 ? 0 : e.deltaY;
        transformRef.current = { zoom, x: x - dx, y: y - dy };
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (panLayerRef.current) {
          const { zoom: z, x: px, y: py } = transformRef.current;
          panLayerRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${z})`;
        }
      });
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, []);

  // Canvas pointer events for panning (only on bare canvas, not on nodes or UI)
  const onCanvasPointerDown = (e) => {
    // Only pan if clicking directly on the canvas or panLayer background (not on a node or ui-panel)
    if (e.target.closest('.canvas-node') || e.target.closest('.ui-panel')) return;

    if (e.button === 1 || (e.button === 0 && (e.altKey || isSpacePressed))) {
      isPanningRef.current = true;
      setIsPanning(true);
      canvasRef.current.setPointerCapture(e.pointerId);
    } else if (e.button === 0) {
      // Click on empty canvas = deselect
      setSelectedStageId(null);
    }
  };

  const onCanvasPointerMove = (e) => {
    if (!isPanningRef.current) return;
    const { zoom, x, y } = transformRef.current;
    transformRef.current = { zoom, x: x + e.movementX, y: y + e.movementY };
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (panLayerRef.current) {
        const { zoom: z, x: px, y: py } = transformRef.current;
        panLayerRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${z})`;
      }
    });
  };

  const onCanvasPointerUp = (e) => {
    if (isPanningRef.current) {
      isPanningRef.current = false;
      setIsPanning(false);
      try { canvasRef.current.releasePointerCapture(e.pointerId); } catch (_) {}
    }
  };

  const handleDragStart = (stage) => {
    if (stage) setDraggingId(stage.id);
  };

  const handleDragEnd = (e, info, stage) => {
    setDraggingId(null);
    if (!canvasRef.current || !stage) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const px = info.point.x;
    const py = info.point.y;
    if (px > rect.left && px < rect.right && py > rect.top && py < rect.bottom) {
      const { zoom, x: panX, y: panY } = transformRef.current;
      const relX = (px - rect.left - panX) / zoom;
      const relY = (py - rect.top - panY) / zoom;
      setStagesOnCanvas(prev => [...prev, {
        ...stage,
        status: 'Offline',
        color: '#FF4D4D',
        x: relX - 110,
        y: relY - 110,
      }]);
      setStagesInList(prev => prev.filter(s => s.id !== stage.id));
    }
  };

  const updateNodePosition = (id, deltaX, deltaY) => {
    const { zoom } = transformRef.current;
    setStagesOnCanvas(prev =>
      prev.map(n => n.id === id ? { ...n, x: n.x + deltaX / zoom, y: n.y + deltaY / zoom } : n)
    );
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#FBFAF9', overflow: 'hidden', userSelect: 'none' }}>
      <Sidebar />

      {/* Main canvas area */}
      <main
        ref={canvasRef}
        style={{
          flex: 1,
          position: 'relative',
          overflow: 'hidden',
          cursor: isPanning ? 'grabbing' : isSpacePressed ? 'grab' : 'default',
        }}
        onPointerDown={onCanvasPointerDown}
        onPointerMove={onCanvasPointerMove}
        onPointerUp={onCanvasPointerUp}
        onPointerCancel={onCanvasPointerUp}
      >
        {/* Background */}
        <div style={{ position: 'absolute', inset: 0, background: '#FBFAF9', pointerEvents: 'none' }} />

        {/* Pan/zoom layer — nodes live here */}
        <div
          ref={panLayerRef}
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: 'top left',
            transform: 'translate3d(0px, 0px, 0) scale(1)',
          }}
        >
          {stagesOnCanvas.map((node) => (
            <CanvasNode
              key={node.id}
              {...node}
              isSelected={selectedStageId === node.id}
              onSelect={setSelectedStageId}
              onDrag={updateNodePosition}
            />
          ))}
        </div>

        {/* UI panels — positioned absolutely on the left, NOT full-width overlays */}
        <div
          className="ui-panel"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
            zIndex: 30,
            pointerEvents: 'none', // panel container passes through
          }}
        >
          {/* Header card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            style={{ pointerEvents: 'auto' }}
          >
            <div style={{
              background: '#fff',
              borderRadius: 16,
              boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
              border: '1px solid #F1F5F9',
              padding: '32px',
              width: 360,
              marginBottom: 16,
            }}>
              <button
                onClick={() => navigate(-1)}
                style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                <ChevronLeft size={32} strokeWidth={2.5} />
                <h1 style={{ fontSize: 32, fontWeight: 700, color: '#366358', margin: 0 }}>Orchestrate</h1>
              </button>
              <p style={{ color: '#94A3B8', fontSize: 14, margin: 0, marginLeft: 4 }}>
                Drag and drop states to create your own custom user journeys
              </p>
            </div>
          </motion.div>

          {/* Stage list card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
            style={{ pointerEvents: 'auto' }}
          >
            <StageList
              stages={stagesInList}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              draggingId={draggingId}
            />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default OrchestratePage;
