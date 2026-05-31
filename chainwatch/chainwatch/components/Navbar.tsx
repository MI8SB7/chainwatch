'use client';

export default function Navbar() {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      borderBottom: '1px solid rgba(99,120,255,0.1)',
      background: 'rgba(8,11,20,0.85)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          {/* ChainWatch Heading */}
          <div style={{ 
            fontSize: 24, 
            fontWeight: 900, 
            letterSpacing: '-0.03em',
            userSelect: 'none',
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
          }}>
            <span style={{ color: '#ffffff' }}>Chain</span>
            <span style={{ color: '#38bdf8' }}>Watch</span>
          </div>

          {/* Live indicator */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 14px',
            borderRadius: 20,
            background: 'rgba(16, 217, 138, 0.1)',
            border: '1px solid rgba(16,217,138,0.2)',
          }}>
            <div style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#10d98a',
              animation: 'pulseGlow 2s ease-in-out infinite',
            }} />
            <span style={{ color: '#10d98a', fontSize: 12, fontWeight: 600 }}>Live</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
