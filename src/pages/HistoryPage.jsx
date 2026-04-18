import React, { useState, useMemo } from 'react';
import { useMoodContext } from '../context/MoodContext';
import { Search, Tag, Info, AlertTriangle } from 'lucide-react';

const MOOD_COLOR_MAP = { 1: '#f87171', 2: '#fbbf24', 3: '#94a3b8', 4: '#34d399', 5: '#facc15' };

export default function HistoryPage() {
  const { entries, settings } = useMoodContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Sync unlock state with current settings
  React.useEffect(() => {
    if (!settings.securityPin) {
      setIsUnlocked(true);
    }
  }, [settings.securityPin]);

  const handleUnlock = () => {
    const pin = window.prompt("Enter your PIN to view history:");
    if (pin === settings.securityPin) {
      setIsUnlocked(true);
    } else {
      alert("Incorrect PIN.");
    }
  };

  const allTags = useMemo(() => {
    const tags = new Set(['All']);
    entries.forEach(e => (e.tags || []).forEach(t => tags.add(t)));
    return Array.from(tags);
  }, [entries]);

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      const matchesSearch = entry.text?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            entry.aiAnalysis?.emotion?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag = selectedTag === 'All' || entry.tags?.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [entries, searchQuery, selectedTag]);

  if (!isUnlocked) {
    return (
      <div className="animate-fade-in" style={{ 
        maxWidth: '420px', margin: '4rem auto', textAlign: 'center', 
        padding: '3rem 2rem'
      }}>
        <div className="card" style={{ padding: '3rem 2rem' }}>
          <AlertTriangle size={32} color="var(--text-muted)" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ marginBottom: '0.75rem', fontSize: '1.4rem' }}>Journal is locked</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6, fontSize: '0.9rem' }}>
            Your journal is protected with a PIN. Enter it to continue.
          </p>
          <button className="btn-primary" onClick={handleUnlock} style={{ width: '100%' }}>
            Unlock
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '850px', margin: '0 auto', width: '100%' }}>
      <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.6rem' }}>Journal history</h2>
        
        {/* Search and Filters */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search entries..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', paddingLeft: '36px' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '4px' }}>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                style={{
                  background: selectedTag === tag ? 'var(--accent)' : 'var(--surface-color)',
                  border: '1px solid var(--surface-border)',
                  color: selectedTag === tag ? 'white' : 'var(--text-muted)',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: '0.2s'
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {filteredEntries.map((entry) => (
          <div key={entry.id} className="card animate-fade-in" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '8px', height: '8px', borderRadius: '50%', 
                  background: MOOD_COLOR_MAP[entry.mood] || 'var(--text-muted)'
                }} />
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                    {new Date(entry.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    <span style={{ marginLeft: '8px', color: 'var(--text-muted)', fontWeight: 400 }}>
                      {new Date(entry.timestamp).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ background: 'var(--accent-light)', padding: '3px 10px', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 500 }}>
                {entry.aiAnalysis?.emotion || 'Logged'}
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
              {entry.text}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {entry.tags?.map(tag => (
                <span key={tag} style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-color)', padding: '2px 8px', borderRadius: '4px' }}>
                  <Tag size={10} /> {tag}
                </span>
              ))}
            </div>

            {entry.aiAnalysis?.thinkingTrap && (
              <div style={{ background: 'rgba(248, 113, 113, 0.08)', border: '1px solid rgba(248, 113, 113, 0.15)', borderRadius: '8px', padding: '10px', display: 'flex', gap: '10px' }}>
                <AlertTriangle size={16} color="#f87171" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 500, color: '#f87171', marginBottom: '3px' }}>
                    Thinking pattern: {entry.aiAnalysis.thinkingTrap}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    {entry.aiAnalysis.trapExplanation}
                  </div>
                </div>
              </div>
            )}

            <div style={{ background: 'var(--bg-color)', padding: '10px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Info size={13} color="var(--accent)" />
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--accent)' }}>Insight</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {entry.aiAnalysis?.response?.body}
              </div>
            </div>
          </div>
        ))}

        {filteredEntries.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            <Search size={36} style={{ opacity: 0.2, marginBottom: '1rem' }} />
            <p>No entries found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
