export default function DashboardSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header card */}
      <div className="glass-card" style={{ padding: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="skeleton" style={{ width: 80, height: 20 }} />
            <div className="skeleton" style={{ width: 320, height: 32 }} />
            <div className="skeleton" style={{ width: 140, height: 16 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <div className="skeleton" style={{ width: 120, height: 40 }} />
            <div className="skeleton" style={{ width: 80, height: 20 }} />
          </div>
        </div>
        <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          {[1,2,3,4].map(i => (
            <div key={i} style={{ padding: 16, borderRadius: 12, background: 'rgba(99,120,255,0.05)' }}>
              <div className="skeleton" style={{ width: 70, height: 13, marginBottom: 10 }} />
              <div className="skeleton" style={{ width: 110, height: 24 }} />
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 24 }}>
        {/* Tokens */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div className="skeleton" style={{ width: 100, height: 20, marginBottom: 20 }} />
          {[1,2,3,4,5].map(i => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(99,120,255,0.06)' }}>
              <div className="skeleton" style={{ width: 36, height: 36, borderRadius: '50%' }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ width: 60, height: 14, marginBottom: 6 }} />
                <div className="skeleton" style={{ width: 90, height: 12 }} />
              </div>
              <div className="skeleton" style={{ width: 70, height: 16 }} />
            </div>
          ))}
        </div>

        {/* Transactions */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div className="skeleton" style={{ width: 140, height: 20, marginBottom: 20 }} />
          {[1,2,3,4,5].map(i => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(99,120,255,0.06)' }}>
              <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 10 }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ width: 120, height: 14, marginBottom: 6 }} />
                <div className="skeleton" style={{ width: 80, height: 12 }} />
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="skeleton" style={{ width: 60, height: 14, marginBottom: 6 }} />
                <div className="skeleton" style={{ width: 50, height: 12 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
