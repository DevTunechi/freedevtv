import React from 'react';
import { Download, AlertTriangle, ShieldCheck, PlayCircle } from 'lucide-react';

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10 lg:py-20 max-w-4xl mx-auto">
      
      {/* Brand Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 border-2 border-neon-green rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(57,255,20,0.5)]">
          <PlayCircle className="text-neon-green" size={24} fill="currentColor" fillOpacity={0.2} />
        </div>
        <h1 className="text-2xl font-black tracking-tighter">FREE DEV TV</h1>
      </div>

      {/* Hero Section */}
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-5xl font-black mb-4 leading-tight">
          The Optimized, <span className="text-neon-green">Lag-Free</span> Player <br/>
          for GitHub&apos;s 12,303+ Channels
        </h2>
        <p className="text-neon-green text-[10px] lg:text-xs font-mono uppercase tracking-[0.3em] font-bold">
          This is a Free Development Project. We built the player, you watch for free.
        </p>
      </div>

      {/* Comparisons Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-6">
        <div className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center">
          <AlertTriangle className="text-orange-500 mb-3" size={40} />
          <h3 className="font-bold text-sm uppercase mb-2">The VLC Issue:</h3>
          <p className="text-xs text-gray-400 leading-relaxed">Lag, crashes, and no organization when handling massive playlists.</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center border-neon-green/20">
          <ShieldCheck className="text-neon-green mb-3" size={40} />
          <h3 className="font-bold text-sm uppercase mb-2">Our Solution:</h3>
          <p className="text-xs text-gray-400 leading-relaxed">Smooth ExoPlayer, instant categorization (Country/Genre), and optimized performance.</p>
        </div>
      </div>

      {/* Transparency Statement */}
      <div className="w-full neon-border rounded-xl p-4 bg-black/40 mb-8">
        <h4 className="text-neon-green text-[10px] font-black text-center tracking-widest uppercase mb-2">Transparency Statement</h4>
        <p className="text-[11px] text-center text-gray-300 leading-relaxed px-4">
          We do not host or sell the streams. This app connects directly to the public GitHub IPTV link, providing a premium viewing experience. Free Dev TV is always free to use.
        </p>
      </div>

     {/* Main Download Button */}
<div className="w-full flex flex-col items-center gap-2 mb-12">
  <a 
    href="https://drive.google.com/uc?export=download&id=19HoJRjc0WlqO3KJl714Ov0UAbIyoNL06" 
    download="FreeDevTV_v1.apk"
    target="_self" 
    className="w-full bg-neon-green text-black font-black py-5 rounded-full flex items-center justify-center gap-3 text-lg shadow-[0_0_25px_rgba(57,255,20,0.6)] hover:scale-[1.02] transition-transform text-center cursor-pointer"
  >
    <Download size={24} strokeWidth={3} />
    DOWNLOAD APK V1.0 (ANDROID)
  </a>
  <p className="text-[10px] text-gray-500 font-mono">
    Size: ~172MB | <span className="text-neon-green">Direct Download</span>
  </p>
</div>

      {/* Support Section */}
      <div className="w-full glass-panel rounded-3xl p-8 relative overflow-hidden">
        <h3 className="text-lg font-black mb-1">PROJECT SUPPORT</h3>
        <p className="text-xs text-gray-400 mb-6 uppercase tracking-wider">Supports are welcomed to keep optimization ongoing.</p>
        
        <div className="space-y-3 font-mono text-xs border-t border-white/10 pt-6">
          <div className="flex justify-between"><span className="text-gray-500">Bank:</span><span className="text-neon-green font-bold">GT Bank</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Account:</span><span className="text-neon-green font-bold">0014969888</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Name:</span><span className="text-neon-green font-bold uppercase">Olatunji Martins Oluwadare</span></div>
        </div>
        
        <p className="mt-8 text-[9px] text-gray-600 text-center italic">
          Your donations help with app maintenance and future updates. Thank you!
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-[9px] text-gray-700 uppercase tracking-[0.4em] text-center">
        © 2024 Free Dev TV Project | Developed with passion | Community supported.
      </footer>
    </main>
  );
}