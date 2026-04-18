import React, { useMemo } from 'react';
import { useMoodContext } from '../context/MoodContext';
import { useAuth } from '../context/AuthContext';
import { Zap, MessageSquare, ArrowRight, User } from 'lucide-react';

const MOOD_LABEL_MAP = { 1: 'Stressed', 2: 'Anxious', 3: 'Neutral', 4: 'Calm', 5: 'Joyful' };
const MOOD_COLOR_MAP = { 1: '#f87171', 2: '#fbbf24', 3: '#94a3b8', 4: '#34d399', 5: '#facc15' };

function MoodGauge({ score }) {
  const radius = 80;
  const stroke = 10;
  const innerRadius = radius - (stroke / 2);
  const circumference = innerRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 5) * circumference;

  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: radius * 2, height: radius * 2 }}>
      <svg height={radius * 2} width={radius * 2} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          stroke="var(--surface-border)"
          fill="transparent"
          strokeWidth={stroke}
          r={innerRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="var(--accent)"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ 
            strokeDashoffset, 
            transition: 'stroke-dashoffset 1s ease-in-out'
          }}
          strokeLinecap="round"
          r={innerRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <div style={{ 
        position: 'absolute', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1 }}>{score.toFixed(1)}</div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500, marginTop: '6px' }}>mood score</div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { user } = useAuth();
  const { entries, setView, currentDraft, setCurrentDraft, submitEntry, isAnalyzing } = useMoodContext();

  const recentEntries = useMemo(() => entries.slice(0, 3), [entries]);
  
  const todayAvgMood = useMemo(() => {
    const today = new Date().toDateString();
    const todayEntries = entries.filter(e => new Date(e.timestamp).toDateString() === today);
    if (todayEntries.length === 0) return 0;
    return todayEntries.reduce((sum, e) => sum + (e.mood || 0), 0) / todayEntries.length;
  }, [entries]);

  const lastEntry = entries[0];

  return (
    <div className="animate-fade-in home-page">
      
      {/* Main Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Welcome */}
        <div style={{ marginBottom: '0.5rem' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>
            Welcome back, {user?.name?.split(' ')[0] || 'User'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>How are you feeling right now?</p>
        </div>

        {/* Gauge + Current Mood */}
        <div className="home-page__gauge-row">
          <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <MoodGauge score={todayAvgMood > 0 ? todayAvgMood : 3.0} />
            <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Today's average</p>
          </div>
          <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.75rem' }}>How you're feeling right now</p>
            <h3 style={{ fontSize: 'clamp(1.35rem, 4vw, 2rem)', margin: 0, lineHeight: 1.25 }}>
              {lastEntry ? (
                <>You're feeling <span style={{ color: MOOD_COLOR_MAP[lastEntry.mood] }}>{MOOD_LABEL_MAP[lastEntry.mood]}</span></>
              ) : "Waiting for your first entry"}
            </h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem', lineHeight: 1.6 }}>
              {lastEntry ? "Last entry at " + new Date(lastEntry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Start logging to see your patterns."}
            </p>
          </div>
        </div>

        {/* Quick Log */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Quick log</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {[1, 2, 3, 4, 5].map(m => (
              <button
                key={m}
                onClick={() => setCurrentDraft(prev => ({ ...prev, mood: m }))}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: '8px',
                  background: currentDraft.mood === m ? MOOD_COLOR_MAP[m] : 'var(--bg-color)',
                  border: '1px solid var(--surface-border)',
                  color: currentDraft.mood === m ? 'white' : 'var(--text-main)',
                  cursor: 'pointer',
                  transition: '0.2s',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                }}
              >
                {MOOD_LABEL_MAP[m]}
              </button>
            ))}
          </div>
          <textarea 
            placeholder="What's on your mind? (optional)"
            rows={2}
            value={currentDraft.text}
            onChange={(e) => setCurrentDraft(prev => ({ ...prev, text: e.target.value }))}
            style={{ width: '100%', padding: '10px', marginBottom: '0.75rem', resize: 'none' }}
          />
          <button 
            className="btn-primary" 
            onClick={() => submitEntry()}
            disabled={isAnalyzing || !currentDraft.mood}
            style={{ width: '100%' }}
          >
            {isAnalyzing ? 'Saving...' : 'Save entry'}
          </button>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Recent activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {recentEntries.map(entry => (
              <div key={entry.id} className="card home-recent-row" style={{ padding: '0.75rem 1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: MOOD_COLOR_MAP[entry.mood] }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>{MOOD_LABEL_MAP[entry.mood]}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </div>
                </div>
                <div className="home-recent-row__snippet">
                  {entry.text || "No notes"}
                </div>
                <ChevronRight size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} aria-hidden />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="card" style={{ padding: '1.25rem' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--accent)', marginBottom: '0.75rem' }}>Tip for today</p>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            You've logged {entries.length} moments. Try taking a short walk today — it might help keep up your calm patterns.
          </p>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <h4 style={{ fontSize: '0.85rem', marginBottom: '0.75rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Quick stats</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
             {[
               { label: 'Weekly average', val: todayAvgMood > 0 ? todayAvgMood.toFixed(1) : '—' },
               { label: 'Entries logged', val: entries.length },
               { label: 'Top trigger', val: '#Work' }
             ].map((s, i) => (
               <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                 <span style={{ color: 'var(--text-muted)' }}>{s.label}</span>
                 <span style={{ fontWeight: 600 }}>{s.val}</span>
               </div>
             ))}
          </div>
          <button 
            onClick={() => setView('insights')}
            style={{ 
              marginTop: '1rem', width: '100%', background: 'transparent', 
              border: '1px solid var(--surface-border)', color: 'var(--accent)',
              padding: '8px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              transition: 'border-color 0.2s'
            }}
          >
            See all insights <ArrowRight size={12} />
          </button>
        </div>
      </div>

    </div>
  );
}

function ChevronRight({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
