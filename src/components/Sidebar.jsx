import React from 'react';
import {
  LayoutGrid,
  Ticket,
  GitBranch,
  Settings,
  LogOut
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItemVariants = {
  hover: { scale: 1.05 },
  tap: { scale: 0.95 },
};

const navTransition = { duration: 0.15, ease: 'easeOut' };

const Sidebar = () => {
  const location = useLocation();
  const activePath = location.pathname;

  const navItems = [
    { icon: LayoutGrid, path: '/dashboard', label: 'Dashboard' },
    { icon: Ticket, path: '/tickets', label: 'Tickets' },
    { icon: GitBranch, path: '/orchestrate', label: 'Orchestrate' },
    { icon: Settings, path: '/settings', label: 'Settings' },
  ];

  return (
    <aside className="w-[82px] h-screen border-r border-gray-200 bg-white flex flex-col items-center py-6 flex-shrink-0 z-20 relative">
      {/* Logo */}
      <div className="mb-10">
        <div className="text-[#0066FF] font-black text-3xl select-none" style={{ fontFamily: 'system-ui' }}>X</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col items-center w-full">
        {navItems.map((item) => {
          const isActive = activePath === item.path || (item.path === '/settings' && activePath === '/');
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className="relative w-full flex flex-col items-center justify-center group h-16"
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active-bar"
                  className="absolute left-0 w-1 bg-primary-500 rounded-r-sm h-8"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}

              <motion.div
                className={`flex flex-col items-center justify-center rounded-lg w-[64px] h-[54px] ${
                  isActive
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-400 group-hover:text-gray-600 group-hover:bg-gray-50'
                }`}
                variants={navItemVariants}
                whileHover="hover"
                whileTap="tap"
                transition={navTransition}
              >
                <Icon size={22} strokeWidth={2.5} />
                <span className="text-[11px] mt-1 font-semibold leading-none">{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Logout — pinned exactly 6px from bottom */}
      <motion.button
        className="absolute bottom-[6px] flex flex-col items-center justify-center rounded-lg w-[64px] h-[54px] text-red-400 hover:text-red-500 hover:bg-red-50"
        variants={navItemVariants}
        whileHover="hover"
        whileTap="tap"
        transition={navTransition}
      >
        <LogOut size={22} strokeWidth={2.5} />
        <span className="text-[11px] mt-1 font-semibold leading-none">Logout</span>
      </motion.button>
    </aside>
  );
};

export default Sidebar;
