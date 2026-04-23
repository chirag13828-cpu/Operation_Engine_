import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Search } from 'lucide-react';

const SEARCH_H = 52;   // approx height of the search bar section
const MAX_LIST = 200;  // maximum height of the options list
const MIN_LIST = 80;   // minimum usable height

const CustomSelect = ({ placeholder, options = [], value, onChange, className = '', disabled = false }) => {
  const [isOpen,    setIsOpen]    = useState(false);
  const [search,    setSearch]    = useState('');
  const [panelCfg,  setPanelCfg]  = useState(null);

  const triggerRef = useRef(null);
  const panelRef   = useRef(null);
  const searchRef  = useRef(null);

  const selected = options.find(o => o.value === value) || null;
  const filtered  = options.filter(o =>
    o.label.toLowerCase().includes(search.toLowerCase())
  );

  /* ── Close on outside click ──────────────────────────────────────────── */
  useEffect(() => {
    const handler = (e) => {
      if (
        triggerRef.current && !triggerRef.current.contains(e.target) &&
        panelRef.current   && !panelRef.current.contains(e.target)
      ) {
        setIsOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* ── Auto-focus search on open ───────────────────────────────────────── */
  useEffect(() => {
    if (isOpen && searchRef.current) searchRef.current.focus();
  }, [isOpen]);

  /* ── Compute panel position ───────────────────────────────────────────── */
  const computeConfig = () => {
    if (!triggerRef.current) return null;
    const r = triggerRef.current.getBoundingClientRect();
    // Use scrollY=0 since our root layout is overflow:hidden (no page scroll).
    const docTop  = r.bottom + (window.scrollY ?? 0);
    const docLeft = r.left   + (window.scrollX ?? 0);

    const vh            = window.innerHeight;
    const spaceBelow    = vh - r.bottom - 8;
    const spaceAbove    = r.top - 8;
    const listHBelow    = Math.max(MIN_LIST, Math.min(MAX_LIST, spaceBelow - SEARCH_H));
    const listHAbove    = Math.max(MIN_LIST, Math.min(MAX_LIST, spaceAbove - SEARCH_H));

    if (spaceBelow >= SEARCH_H + MIN_LIST) {
      // Open downward
      return {
        top:    docTop + 4,
        left:   docLeft,
        width:  r.width,
        listH:  listHBelow,
        openUp: false,
      };
    } else {
      // Open upward — position bottom of panel just above trigger
      const panelH = SEARCH_H + listHAbove;
      return {
        top:    r.top + (window.scrollY ?? 0) - panelH - 4,
        left:   docLeft,
        width:  r.width,
        listH:  listHAbove,
        openUp: true,
      };
    }
  };

  /* ── Open / toggle ───────────────────────────────────────────────────── */
  const handleOpen = () => {
    if (disabled) return;
    if (!isOpen) {
      setPanelCfg(computeConfig());
      setIsOpen(true);
    } else {
      setIsOpen(false);
      setSearch('');
    }
  };

  /* ── Reposition on scroll / resize while open ────────────────────────── */
  useEffect(() => {
    if (!isOpen) return;
    const update = () => setPanelCfg(computeConfig());
    window.addEventListener('resize',  update);
    window.addEventListener('scroll',  update, true);
    return () => {
      window.removeEventListener('resize',  update);
      window.removeEventListener('scroll',  update, true);
    };
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSelect = (option) => {
    if (onChange) onChange(option.value);
    setIsOpen(false);
    setSearch('');
  };

  /* ── Portal content ──────────────────────────────────────────────────── */
  const portal = panelCfg && ReactDOM.createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={panelRef}
          key="cs-panel"
          initial={{ opacity: 0, scaleY: 0.95, transformOrigin: panelCfg.openUp ? 'bottom' : 'top' }}
          animate={{ opacity: 1, scaleY: 1    }}
          exit={{    opacity: 0, scaleY: 0.95 }}
          transition={{ duration: 0.14, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            top:      panelCfg.top,
            left:     panelCfg.left,
            width:    panelCfg.width,
            zIndex:   99999,
          }}
          className="bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden"
        >
          {/* Search */}
          <div className="px-3 pt-2.5 pb-2 border-b border-gray-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5">
              <Search size={13} className="text-gray-400 flex-shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                className="flex-1 bg-transparent text-xs text-gray-700 placeholder:text-gray-400 outline-none min-w-0"
              />
            </div>
          </div>

          {/* Options */}
          <ul
            className="py-1 overflow-y-auto overflow-x-hidden"
            style={{ maxHeight: panelCfg.listH }}
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-xs text-gray-400 italic">No results found</li>
            ) : (
              filtered.map(option => {
                const isSel = selected?.value === option.value;
                return (
                  <li
                    key={option.value}
                    onClick={() => handleSelect(option)}
                    className={`flex items-center justify-between px-3 py-[7px] text-sm cursor-pointer transition-colors duration-100
                      ${isSel
                        ? 'bg-[#366358]/10 text-[#366358] font-semibold'
                        : 'text-gray-700 hover:bg-gray-50'
                      }`}
                  >
                    <span>{option.label}</span>
                    {isSel && <Check size={13} className="text-[#366358] flex-shrink-0" />}
                  </li>
                );
              })
            )}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );

  /* ── Trigger ─────────────────────────────────────────────────────────── */
  return (
    <div className={`relative w-full ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        disabled={disabled}
        className={`w-full px-4 py-2 rounded-lg border text-sm flex items-center justify-between gap-2 transition-all duration-150
          ${disabled ? 'bg-gray-50/50 cursor-not-allowed text-gray-400' : 'bg-white'}
          ${!disabled && isOpen
            ? 'border-[#366358] ring-1 ring-[#366358]'
            : !disabled ? 'border-gray-200 hover:border-gray-300' : 'border-gray-200'
          }
          ${(!disabled && selected) ? 'text-gray-800' : 'text-gray-400'}
        `}
        style={{ minHeight: '38px' }}
      >
        <span className="truncate">{selected ? selected.label : placeholder}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="flex-shrink-0 text-gray-400"
        >
          <ChevronDown size={14} />
        </motion.span>
      </button>

      {portal}
    </div>
  );
};

export default CustomSelect;
