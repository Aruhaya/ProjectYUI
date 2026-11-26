export default function ThemeAtmosphere({ theme }) {
  // 1. SAO AINCRAD: FLOATING CRYSTAL PARTICLES & HEX LATTICE
  if (theme === 'sao') {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Holographic Hex Lattice Shimmer */}
        <div className="absolute inset-0 sao-hex-grid opacity-30" />

        {/* Floating 3D Polygonal Crystal Particles */}
        <div className="absolute top-1/4 left-10 w-6 h-10 border border-blue-400/40 bg-blue-400/10 rotate-45 animate-crystal-float shadow-[0_0_15px_rgba(147,197,253,0.3)]" />
        <div className="absolute top-2/3 right-12 w-8 h-12 border border-blue-300/40 bg-blue-300/10 -rotate-12 animate-crystal-float shadow-[0_0_20px_rgba(147,197,253,0.25)]" style={{ animationDelay: '2.5s' }} />
        <div className="absolute bottom-20 left-1/3 w-5 h-8 border border-emerald-400/30 bg-emerald-400/10 rotate-30 animate-crystal-float shadow-[0_0_12px_rgba(134,239,172,0.2)]" style={{ animationDelay: '4s' }} />
      </div>
    );
  }

  // 2. NETRUNNER CYBERPUNK 2077: CRT SCANLINE BEAM & MATRIX DATA STREAM
  if (theme === 'cyberpunk') {
    return (
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {/* CRT Scanline Beam Sweeping Downward */}
        <div className="cyber-scanline-beam" />

        {/* Ambient Top Hex Data Stream */}
        <div className="absolute top-1 left-4 right-4 flex justify-between items-center text-[9px] font-mono text-[#fcee0a]/30 tracking-widest uppercase">
          <span>// 0xFA41: ICE_FIREWALL: SECURE</span>
          <span className="hidden sm:inline">// MILITECH_PARALINE_LINK: 100% THRUST</span>
          <span>// NET_TRAFFIC: 142 KB/s</span>
        </div>
      </div>
    );
  }

  // 3. PHANTOM PERSONA 5: COMIC STARS & HALFTONE SLASH ACCENTS
  if (theme === 'persona') {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Floating Dynamic Comic Stars */}
        <div className="absolute top-16 left-6 text-[#ffdd00] animate-star-pulse text-2xl select-none">
          ★
        </div>
        <div className="absolute top-1/2 right-8 text-[#e60012] animate-star-pulse text-xl select-none" style={{ animationDelay: '1.2s' }}>
          ★
        </div>
        <div className="absolute bottom-16 left-12 text-[#ffdd00] animate-star-pulse text-lg select-none" style={{ animationDelay: '2s' }}>
          ★
        </div>
      </div>
    );
  }

  // 4. CHALDEA ARCTIC OBSERVATORY: SPINNING ASTROLABE & FROST PARTICLES
  if (theme === 'chaldea') {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Top-Right Astronomical Observatory Ring */}
        <div className="absolute -top-16 -right-16 w-64 h-64 border-2 border-dashed border-[#1d4ed8]/20 rounded-full animate-chaldea-spin" />
        <div className="absolute -top-10 -right-10 w-52 h-52 border border-[#1d4ed8]/15 rounded-full" />

        {/* Falling Frost Particles */}
        <div className="absolute top-20 left-1/4 w-1.5 h-1.5 bg-[#1d4ed8]/40 rounded-full animate-frost" />
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-[#0284c7]/40 rounded-full animate-frost" style={{ animationDelay: '2s' }} />
        <div className="absolute top-2/3 left-1/5 w-1.5 h-1.5 bg-[#1d4ed8]/30 rounded-full animate-frost" style={{ animationDelay: '3.5s' }} />
      </div>
    );
  }

  // 5. VALLEY WINDSHIP CODEX: DRIFTING WIND BREEZES
  if (theme === 'valley') {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Drifting Horizontal Wind Breeze Trails */}
        <div className="absolute top-24 -left-20 w-80 h-1 bg-gradient-to-r from-transparent via-[#15803d]/25 to-transparent rounded-full animate-wind-gust" />
        <div className="absolute top-2/3 -left-20 w-96 h-1 bg-gradient-to-r from-transparent via-[#b45309]/20 to-transparent rounded-full animate-wind-gust" style={{ animationDelay: '5s' }} />
        <div className="absolute bottom-32 -left-20 w-72 h-1 bg-gradient-to-r from-transparent via-[#15803d]/20 to-transparent rounded-full animate-wind-gust" style={{ animationDelay: '8s' }} />
      </div>
    );
  }

  return null;
}
