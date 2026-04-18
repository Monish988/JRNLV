import React from 'react';
import { useMoodContext } from '../context/MoodContext';
import { Loader } from 'lucide-react';

export default function JournalEntry() {
  const { currentDraft, setCurrentDraft, submitEntry, isAnalyzing } = useMoodContext();

  return (
    <div className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <h3 style={{ fontSize: '0.95rem', fontWeight: 600, fontFamily: 'var(--font-primary)' }}>Your entry</h3>
      
      <div style={{ position: 'relative' }}>
        <textarea
          value={currentDraft.text}
          onChange={(e) => setCurrentDraft(prev => ({ ...prev, text: e.target.value }))}
          placeholder="Write about your day..."
          rows={3}
          style={{ width: '100%', resize: 'none', paddingRight: '40px' }}
          disabled={isAnalyzing}
        />
        <div style={{
          position: 'absolute',
          bottom: '14px',
          right: '14px',
          color: 'var(--accent)',
          cursor: 'pointer'
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" x2="12" y1="19" y2="22"/>
          </svg>
        </div>
      </div>
      
      <button 
        className="btn-primary" 
        onClick={submitEntry} 
        disabled={isAnalyzing || (!currentDraft.mood && !currentDraft.text)} 
        style={{ width: '100%', gap: '8px', opacity: isAnalyzing ? 0.6 : 1 }}
      >
        {isAnalyzing ? (
          <>
            <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} />
            Analyzing...
          </>
        ) : (
          'Save and analyze'
        )}
      </button>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
