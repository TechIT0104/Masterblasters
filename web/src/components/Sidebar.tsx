'use client';

import { motion } from 'framer-motion';

type ActiveView = 'chat' | 'judgment' | 'nyaykaksh';

interface SidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
}

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'chat' as ActiveView, icon: 'LC', label: 'Legal Chat', description: 'AI Assistant' },
    { id: 'judgment' as ActiveView, icon: 'JP', label: 'Judgment Predictor', description: 'Case Analysis' },
    { id: 'nyaykaksh' as ActiveView, icon: 'NK', label: 'NyayKaksh', description: 'Speech Translator' },
  ];

  return (
    <div className="w-80 bg-gradient-to-b from-gray-900 to-black border-r border-green-400/20 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-green-400/20">
        <h1 className="text-3xl font-bold text-white">
          Nyaya<span className="text-green-400">Setu</span>
        </h1>
        <p className="text-gray-400 text-sm mt-1">Legal Intelligence Platform</p>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-3 overflow-y-auto">
        {menuItems.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onViewChange(item.id)}
            className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
              activeView === item.id
                ? 'bg-gradient-to-r from-green-400/20 to-green-600/20 border-2 border-green-400'
                : 'bg-gray-800/40 border-2 border-transparent hover:border-green-400/40'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="text-2xl font-bold text-green-400 bg-green-400/10 rounded-lg px-3 py-2">{item.icon}</div>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-lg">{item.label}</h3>
                <p className="text-gray-400 text-sm mt-1">{item.description}</p>
              </div>
              {activeView === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="w-2 h-2 bg-green-400 rounded-full mt-2"
                />
              )}
            </div>
          </motion.button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-green-400/20">
        <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-4">
          <p className="text-gray-300 text-sm">
            <span className="text-green-400 font-semibold">Tip:</span> Upload case documents for more accurate analysis
          </p>
        </div>
      </div>
    </div>
  );
}
