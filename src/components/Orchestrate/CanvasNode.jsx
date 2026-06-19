import React, { useState, useRef } from 'react';
import { Fingerprint, Wifi, Clock, Zap, Database, User, X } from 'lucide-react';

const SLOTS = [
  { id: 'comms',   label: 'Comms',   color: '#C8FF00', Icon: Wifi },
  { id: 'time',    label: 'Time',    color: '#8B5CF6', Icon: Clock },
  { id: 'trigger', label: 'Trigger', color: '#F97316', Icon: Zap },
  { id: 'data',    label: 'Data',    color: '#3B82F6', Icon: Database },
  { id: 'human',   label: 'Human',   color: '#22C55E', Icon: User },
];

const CIRCUMFERENCE = 194.78;
const CARD_W = 260;
const TRAY_PAD = 10;
const SLOT_GAP = 6;
const SLOT_W = Math.floor((CARD_W - TRAY_PAD * 2 - SLOT_GAP * 4) / 5); // ≈44

const CanvasNode = ({ id, name, status, color, x, y, isSelected, onSelect, onDrag }) => {
  const themeColor = color || '#FF4D4D';
  const [isHolding, setIsHolding] = useState(false);
  const [animPhase, setAnimPhase] = useState(0); // 0=closed 1=door-frame 2=open
  const holdTimerRef = useRef(null);

  /* ── drag whole node ── */
  const handlePointerDown = (e) => {
    e.stopPropagation();
    onSelect(id);
    let lx = e.clientX, ly = e.clientY;
    const onMove = (ev) => { onDrag(id, ev.clientX - lx, ev.clientY - ly); lx = ev.clientX; ly = ev.clientY; };
    const onUp   = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  /* ── 3-second fingerprint hold ── */
  const handleFingerprintPointerDown = (e) => {
    e.stopPropagation();
    onSelect(id);
    setIsHolding(true);

    holdTimerRef.current = setTimeout(() => {
      setIsHolding(false);
      setAnimPhase(1);                              // Phase 1: door outline appears
      setTimeout(() => setAnimPhase(2), 550);       // Phase 2: tray opens
    }, 3000);

    const onUp = () => {
      clearTimeout(holdTimerRef.current);
      setIsHolding(false);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointerup', onUp);
  };

  const doorVisible = animPhase >= 1;
  const isOpen      = animPhase === 2;

  // Circuit SVG: slot centres inside the tray (relative to tray inner width)
  const sc = SLOTS.map((_, i) => TRAY_PAD + i * (SLOT_W + SLOT_GAP) + SLOT_W / 2);
  const svgW = CARD_W - TRAY_PAD * 2; // inner width of circuit SVG

  return (
    <div
      style={{ position: 'absolute', left: x, top: y, zIndex: isSelected ? 100 : 1,
               touchAction: 'none', cursor: 'grab', userSelect: 'none' }}
      onPointerDown={handlePointerDown}
    >
      {/* Selection ring */}
      <div style={{
        borderRadius: 30, padding: 4,
        border: isSelected ? `2.5px solid ${themeColor}` : '2.5px solid transparent',
        boxShadow: isSelected ? `0 0 0 3px ${themeColor}33` : 'none',
        transition: 'border-color 0.15s, box-shadow 0.15s',
      }}>

        {/* ═══ Card shell ═══ */}
        <div style={{
          width: CARD_W, borderRadius: 24,
          background: 'linear-gradient(145deg,#FAFBFC 0%,#F0F3F5 100%)',
          border: '1px solid rgba(255,255,255,0.9)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.07),inset 0 2px 4px rgba(255,255,255,1)',
          overflow: 'hidden',
        }}>

          {/* ── Top section (always identical) ── */}
          <div style={{ padding: '24px 24px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{
              color: themeColor, fontFamily: "'Orbitron',sans-serif",
              fontSize: 17, fontWeight: 700, textAlign: 'center',
              letterSpacing: '0.05em', margin: '0 0 24px 0',
            }}>
              {name.replace(/_/g, ' ')}
            </h3>

            {/* Fingerprint scanner */}
            <div
              onPointerDown={handleFingerprintPointerDown}
              style={{
                width: 72, height: 72, borderRadius: '50%', position: 'relative',
                background: '#EBEFF2', cursor: 'pointer', marginBottom: 10,
                boxShadow: 'inset 4px 4px 8px #d1d9e6,inset -4px -4px 8px #fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <svg viewBox="0 0 72 72" style={{ position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',transform:'rotate(-90deg)' }}>
                <circle cx="36" cy="36" r="31" fill="none" stroke="#DCE3EB" strokeWidth="4" />
                <circle cx="36" cy="36" r="31" fill="none" stroke={themeColor} strokeWidth="4" strokeLinecap="round"
                  style={{ strokeDasharray: CIRCUMFERENCE, strokeDashoffset: isHolding ? 0 : CIRCUMFERENCE,
                           transition: isHolding ? 'stroke-dashoffset 3s linear' : 'stroke-dashoffset 0.25s ease-out' }}
                />
              </svg>
              <div style={{
                width: 52, height: 52, borderRadius: '50%', background: '#fff', position: 'relative', zIndex: 1,
                boxShadow: '4px 4px 8px #d1d9e6,-4px -4px 8px #fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Fingerprint size={28} strokeWidth={2} style={{ color: themeColor }} />
              </div>
            </div>

            <span style={{ color: themeColor, fontFamily: "'Orbitron',sans-serif", fontSize: 11,
                           fontWeight: 700, letterSpacing: '0.15em', textTransform: 'capitalize',
                           marginBottom: 14, display: 'block' }}>
              {status}
            </span>

            {/* 5 dots — always grey */}
            <div style={{ display: 'flex', gap: 8 }}>
              {[...Array(5)].map((_, i) => (
                <div key={i} style={{
                  width: 8, height: 8, borderRadius: '50%', backgroundColor: '#DCE3EB',
                  boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.12)',
                }} />
              ))}
            </div>
          </div>

          {/* ── Phase 1: Door outline ──
               A framed rectangle appears below the dots, suggesting a door panel */}
          <div style={{
            overflow: 'hidden',
            maxHeight: doorVisible && !isOpen ? 52 : 0,
            opacity: doorVisible && !isOpen ? 1 : 0,
            transition: 'max-height 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease',
          }}>
            <div style={{
              margin: '0 22px 10px',
              height: 42,
              borderRadius: 10,
              border: `1.5px solid ${themeColor}35`,
              background: `linear-gradient(180deg,${themeColor}08 0%,${themeColor}04 100%)`,
              boxShadow: `inset 0 0 12px ${themeColor}10`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {/* Subtle inner detail to sell the "door" look */}
              <div style={{
                width: '60%', height: 2, borderRadius: 2,
                background: `linear-gradient(90deg,transparent,${themeColor}30,transparent)`,
              }} />
            </div>
          </div>

          {/* ── Phase 2: Tray slides open ── */}
          <div style={{
            maxHeight: isOpen ? 300 : 0,
            opacity: isOpen ? 1 : 0,
            overflow: 'hidden',
            transition: 'max-height 0.65s cubic-bezier(0.4,0,0.2,1), opacity 0.45s ease',
          }}>
            <div style={{
              background: 'linear-gradient(180deg,#E0E4EB 0%,#D4D9E2 100%)',
              borderTop: '1.5px solid rgba(255,255,255,0.5)',
              padding: `8px ${TRAY_PAD}px 14px`,
            }}>

              {/* Circuit board SVG */}
              <svg width={svgW} height={46} viewBox={`0 0 ${svgW} 46`}
                style={{ display: 'block', margin: '0 auto 8px' }}>

                {/* Horizontal bus */}
                <line x1={sc[0]} y1="26" x2={sc[4]} y2="26" stroke="#B0B8C8" strokeWidth="1.5" />

                {SLOTS.map((_, i) => {
                  const cx = sc[i] - TRAY_PAD; // adjust relative to SVG origin
                  return (
                    <g key={i}>
                      {/* Connector pad (rectangular block at top) */}
                      <rect
                        x={cx - 6} y={0} width={12} height={18}
                        rx={2} ry={2}
                        fill="#C4CAD6" stroke="#B0B6C4" strokeWidth={0.5}
                      />
                      {/* Inner sheen on pad */}
                      <rect x={cx - 4} y={1.5} width={5} height={15} rx={1} fill="rgba(255,255,255,0.25)" />
                      {/* Vertical trace: pad → bus */}
                      <line x1={cx} y1={18} x2={cx} y2={26} stroke="#B0B8C8" strokeWidth="1.5" />
                      {/* Vertical trace: bus → bottom */}
                      <line x1={cx} y1={26} x2={cx} y2={42} stroke="#B0B8C8" strokeWidth="1.5" />
                      {/* Small dot at bus junction */}
                      <circle cx={cx} cy={26} r={2.5} fill="#A8B0BF" />
                    </g>
                  );
                })}
              </svg>

              {/* 5 Plugin slots */}
              <div style={{ display: 'flex', gap: SLOT_GAP, justifyContent: 'center', alignItems: 'flex-start' }}>
                {SLOTS.map((slot, i) => (
                  <div
                    key={slot.id}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', width: SLOT_W,
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? 'translateY(0)' : 'translateY(18px)',
                      transition: `opacity 0.4s ease ${0.12 + i * 0.07}s, transform 0.4s ease ${0.12 + i * 0.07}s`,
                    }}
                  >
                    {/* X close button */}
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%', cursor: 'pointer',
                      background: 'linear-gradient(135deg,#E8ECF2,#D4D9E2)',
                      boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.13),0 1px 2px rgba(255,255,255,0.7)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4,
                    }}>
                      <X size={10} strokeWidth={2.5} color="#8A949F" />
                    </div>

                    {/* Slot card */}
                    <div style={{
                      width: SLOT_W, borderRadius: '8px 8px 5px 5px', overflow: 'hidden',
                      background: 'linear-gradient(180deg,#FFFFFF 0%,#F4F6FA 15%)',
                      border: '1px solid #DDE2EA',
                      boxShadow: '0 3px 10px rgba(0,0,0,0.13),inset 0 1px 2px rgba(255,255,255,0.9)',
                    }}>
                      {/* Icon row */}
                      <div style={{
                        height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'linear-gradient(180deg,#fff 0%,#f8fafc 100%)',
                        borderBottom: '1px solid #EAEDF2',
                      }}>
                        <slot.Icon size={14} color={slot.color} strokeWidth={2.5} />
                      </div>

                      {/* Colour bar */}
                      <div style={{
                        width: '100%', height: 86,
                        background: `linear-gradient(180deg, ${slot.color} 0%, ${slot.color}E0 60%, ${slot.color}99 100%)`,
                        boxShadow: `inset 0 4px 8px rgba(255,255,255,0.20), 0 0 18px ${slot.color}77`,
                      }} />

                      {/* Metallic plug */}
                      <div style={{
                        width: '100%', height: 13,
                        background: 'linear-gradient(180deg,#BFC8D2 0%,#8E9AA6 50%,#6C7880 100%)',
                        boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.25)',
                      }} />
                    </div>

                    {/* Label */}
                    <span style={{
                      marginTop: 5, fontSize: 8, fontWeight: 700, color: '#4A5568',
                      letterSpacing: '0.04em', fontFamily: "'Orbitron',sans-serif", textAlign: 'center',
                    }}>
                      {slot.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CanvasNode;
