import React from 'react';
import { useMoodContext } from '../context/MoodContext';
import { Loader } from 'lucide-react';

export default function SuggestionCard() {
  const { 
    aiResponse, setAiResponse, isAnalyzing, lastSubmittedText, 
    pendingDistortion, view, setView 
  } = useMoodContext();

  const handleAction = () => {
    if (!aiResponse) return;

    // 1. Navigation Logic
    if (aiResponse.type === 'nav') {
      // In some cases, we might want to navigate based on labels
      if (aiResponse.actionLabel?.toLowerCase().includes('insight')) {
        setView('insights');
      } else if (aiResponse.actionLabel?.toLowerCase().includes('journal')) {
        setView('journal');
      } else if (aiResponse.actionLabel?.toLowerCase().includes('history')) {
        setView('history');
      }
    }

    // Special case for 'Plan Ahead' - if not in journal, go there, otherwise it's just a reset
    if (aiResponse.actionLabel === 'Plan Ahead' && view !== 'journal') {
      setView('journal');
    }

    // 2. Clear the feedback after action
    setAiResponse(null);
  };

  if (isAnalyzing) {
    return (
      <div className="card animate-fade-in" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <Loader size={28} color="var(--accent)" style={{ animation: 'spin 1s linear infinite' }} />
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Reading your entry...</p>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (pendingDistortion) {
    return (
      <div className="card animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid rgba(248, 113, 113, 0.15)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <h3 style={{ fontSize: '1rem', color: '#f87171', margin: 0, fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Thinking pattern noticed</h3>
        </div>

        <p style={{ fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
          It looks like there might be a <strong style={{ color: '#f87171' }}>{pendingDistortion.trap}</strong> pattern here.
        </p>
        
        <div style={{ background: 'var(--bg-color)', padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-muted)', border: '1px solid var(--surface-border)' }}>
          {pendingDistortion.explanation}
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Does this sound right?</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button 
            className="btn-primary" 
            onClick={() => submitEntry(true)} 
            style={{ width: '100%', fontSize: '0.85rem' }}
          >
            Yes, help me reframe
          </button>
          <button 
            className="btn-secondary" 
            onClick={() => submitEntry(true)}
            style={{ width: '100%', fontSize: '0.85rem' }}
          >
            No, just save it
          </button>
        </div>
      </div>
    );
  }

  if (!aiResponse) return null;

  return (
    <div className="card animate-fade-in" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      
      <div style={{ marginBottom: '0.5rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Here's what I noticed</h3>
        {aiResponse.demoMode && (
          <span style={{ background: 'var(--bg-color)', color: 'var(--text-muted)', fontSize: '0.65rem', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--surface-border)' }}>
            Demo mode
          </span>
        )}
      </div>

      {lastSubmittedText && (
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', width: '36px', paddingTop: '4px' }}>You</span>
          <div style={{ background: 'var(--bg-color)', border: '1px solid var(--surface-border)', padding: '10px 12px', borderRadius: '8px', fontSize: '0.85rem', flex: 1, color: 'var(--text-muted)' }}>
            {lastSubmittedText}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--accent)', width: '36px', paddingTop: '4px', fontWeight: 500 }}>Aura</span>
        <div style={{ background: 'var(--accent-light)', border: '1px solid var(--surface-border)', padding: '10px 12px', borderRadius: '8px', fontSize: '0.85rem', flex: 1 }}>
          <strong style={{ display: 'block', marginBottom: '3px', color: 'var(--accent)', fontSize: '0.85rem' }}>{aiResponse.title}</strong>
          {aiResponse.body}
        </div>
      </div>

      <div style={{ background: 'var(--bg-color)', border: '1px solid var(--surface-border)', borderRadius: '8px', padding: '0.75rem', marginTop: '0.25rem' }}>
        <h4 style={{ fontSize: '0.85rem', marginBottom: '0.5rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Suggested action</h4>
        <button 
          className="btn-primary" 
          onClick={handleAction}
          style={{ width: '100%', fontSize: '0.85rem', padding: '10px' }}
        >
          {aiResponse.actionLabel}
        </button>
      </div>
      
    </div>
  );
}
