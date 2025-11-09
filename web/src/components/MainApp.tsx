'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import ChatAssistant from './ChatAssistant';
import JudgmentPredictor from './JudgmentPredictor';
import NyayKaksh from './NyayKaksh';

interface MainAppProps {
  isVisible: boolean;
}

type ActiveView = 'chat' | 'judgment' | 'nyaykaksh';

export default function MainApp({ isVisible }: MainAppProps) {
  const [activeView, setActiveView] = useState<ActiveView>('chat');

  if (!isVisible) return null;

  return (
    <div className="flex h-screen bg-black font-poppins">
      {/* Sidebar */}
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        {activeView === 'chat' && <ChatAssistant />}
        {activeView === 'judgment' && <JudgmentPredictor />}
        {activeView === 'nyaykaksh' && <NyayKaksh />}
      </div>
    </div>
  );
}
