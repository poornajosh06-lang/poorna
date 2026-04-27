/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="h-screen w-full grid grid-cols-[280px_1fr_280px] grid-rows-[auto_1fr_120px] border-4 border-[#1a1a1a] box-border bg-[#050505]">
      {/* Header */}
      <header className="col-span-3 border-b-2 border-[#39ff14] px-8 py-4 flex justify-between items-center bg-[rgba(57,255,20,0.05)]">
        <div className="neon-text-green text-xl font-bold">CYBER-PULSE v1.0</div>
        <div className="flex gap-10">
          <div className="neon-text-pink">STATUS: <span className="text-2xl text-white drop-shadow-none">ONLINE</span></div>
        </div>
      </header>

      {/* Left Sidebar */}
      <aside className="border-r border-[#333] p-5 bg-[#080808]">
        <div className="text-[10px] text-[#666] uppercase mb-[5px]">Up Next</div>
        <div className="p-2.5 border-b border-[#222] cursor-pointer text-sm text-[#39ff14] bg-[rgba(57,255,20,0.1)] mb-2">
          <div className="font-bold">Cyberpunk City Drive</div>
          <div className="text-xs opacity-60">AI Audio [Playing]</div>
        </div>
        <div className="p-2.5 border-b border-[#222] cursor-pointer text-sm mb-2">
          <div className="font-bold">Neon Lights</div>
          <div className="text-xs opacity-60">AI Audio</div>
        </div>
        <div className="p-2.5 border-b border-[#222] cursor-pointer text-sm">
          <div className="font-bold">Synthwave Sunset</div>
          <div className="text-xs opacity-60">AI Audio</div>
        </div>
      </aside>

      {/* Main Game Window */}
      <main className="relative flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#111_0%,#050505_100%)] overflow-hidden">
        <SnakeGame />
      </main>

      {/* Right Sidebar */}
      <aside className="border-l border-[#333] p-5 bg-[#080808]">
        <div className="bg-[#111] border border-[#333] p-4 mb-4 rounded-sm">
          <div className="text-[10px] text-[#666] uppercase mb-[5px]">Game Status</div>
          <div className="text-2xl neon-text-green font-bold">ACTIVE</div>
        </div>
        <div className="bg-[#111] border border-[#333] p-4 mb-4 rounded-sm">
          <div className="text-[10px] text-[#666] uppercase mb-[5px]">Audio Bitrate</div>
          <div className="text-2xl neon-text-blue font-bold">320 KBPS</div>
        </div>
      </aside>

      {/* Footer / Music Player */}
      <footer className="col-span-3 border-t-2 border-[#00f3ff] bg-[#0a0a0a] flex items-center px-[30px]">
        <MusicPlayer />
      </footer>
    </div>
  );
}
