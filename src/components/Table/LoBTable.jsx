import { motion, AnimatePresence } from 'framer-motion';

const LogoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="11" fill="white" stroke="#366358" strokeWidth="1.5" />
    <path d="M16 8.5C16 8.5 15.2 7 13.2 7C11.2 7 10 8.2 10 9.8C10 11.4 11.2 12.2 12.4 12.6C13.6 13 14 13.8 14 14.6C14 15.4 12.8 16.2 11.2 16.2C9.2 16.2 8.4 14.2 8.4 14.2" stroke="#366358" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const LoBTable = ({ data = [], onViewClick }) => {
  const columns = ['LoB Name', 'Business', 'Email', 'Phone', 'Location', 'Logo', 'Action'];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.22, ease: 'easeOut' } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.15 } }
  };

  return (
    <motion.div
      className="bg-white border border-gray-200 rounded-lg overflow-hidden mt-2"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <div className="flex flex-col">
        {/* Header Row */}
        <div className="grid grid-cols-[1.5fr_1fr_1.7fr_1fr_1fr_0.8fr_0.8fr] bg-gray-50 h-8 font-semibold">
          {columns.map((col) => {
            const isCentered = col === 'Logo' || col === 'Action';
            return (
              <div
                key={col}
                className={`px-3 border-r border-b border-gray-100 text-[#1A1A1A] text-[12px] uppercase tracking-[0.04em] flex items-center ${isCentered ? 'justify-center' : ''}`}
              >
                {col}
              </div>
            );
          })}
        </div>

        {/* Rows */}
        {data.map((row, idx) => (
          <motion.div
            key={row.id || idx}
            variants={item}
            whileHover={{
              backgroundColor: 'rgba(54, 99, 88, 0.05)',
              transition: { duration: 0.15, ease: 'easeOut' }
            }}
            className="grid grid-cols-[1.5fr_1fr_1.7fr_1fr_1fr_0.8fr_0.8fr] group h-9"
          >
            <div className="px-3 border-r border-b border-gray-100 text-[#1A1A1A] font-medium text-[13px] truncate flex items-center">
              {row.name}
            </div>
            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center">
              {row.business}
            </div>
            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center max-w-[240px]">
              <span className="truncate">{row.email}</span>
            </div>
            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] flex items-center">
              {row.phone}
            </div>
            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] flex items-center">
              {row.location}
            </div>
            <div className="px-3 border-r border-b border-gray-100 flex items-center justify-center">
              <div className="scale-90">
                <LogoIcon />
              </div>
            </div>
            <div className="px-3 border-b border-gray-100 flex items-center justify-center">
              <motion.button
                className="h-7 px-2.5 rounded-md border border-gray-200 text-[#1A1A1A] font-medium text-[12px] hover:bg-gray-100 transition-colors duration-150 shadow-sm bg-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onViewClick) onViewClick(row);
                }}
              >
                View
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default LoBTable;
