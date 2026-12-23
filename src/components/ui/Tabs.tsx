import { motion } from 'framer-motion';

export interface TabOption {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: TabOption[];
  activeTab: string;
  onChange: (id: string) => void;
  layoutId?: string;
  className?: string;
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  layoutId = 'active-tab-pill',
  className = '',
}: TabsProps) {
  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-[#0A0805]/78 p-1.5 border border-[#F5C451]/22 ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] ${
              isActive ? 'text-[#0B0907] font-semibold' : 'text-silver-300 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D99B26] via-[#EAB308] to-[#F5D076] shadow-[0_4px_16px_rgba(217,155,38,0.45)]"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
