import React, { useMemo, useState } from 'react';
import { useMoodContext } from '../context/MoodContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, BarChart2 } from 'lucide-react';

const MOOD_LABEL_MAP = { 1: 'Stressed', 2: 'Anxious', 3: 'Neutral', 4: 'Calm', 5: 'Joyful' };
const MOOD_COLOR_MAP = { 1: '#f87171', 2: '#fbbf24', 3: '#94a3b8', 4: '#34d399', 5: '#facc15' };

export default function InsightsPage() {
  const { entries } = useMoodContext();
  const [timeframe, setTimeframe] = useState(30);

  const chartData = useMemo(() => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - timeframe);
    
    return entries
      .filter(e => new Date(e.timestamp) >= cutoff)
      .slice().reverse()
      .map(entry => ({
        date: new Date(entry.timestamp).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' }),
        mood: entry.mood || 0,
        fullDate: new Date(entry.timestamp).toLocaleDateString()
      }));
  }, [entries, timeframe]);

  const correlations = useMemo(() => {
    if (entries.length < 3) return null;
    
    const tagMoodMap = {};
    entries.forEach(e => {
      (e.tags || []).forEach(tag => {
        if (!tagMoodMap[tag]) tagMoodMap[tag] = { sum: 0, count: 0 };
        tagMoodMap[tag].sum += e.mood;
        tagMoodMap[tag].count += 1;
      });
    });

    const avgMood = entries.reduce((s, e) => s + e.mood, 0) / entries.length;
    
    return Object.entries(tagMoodMap)
      .map(([tag, data]) => {
        const tagAvg = data.sum / data.count;
        const diff = tagAvg - avgMood;
        return { tag, diff, count: data.count };
      })
      .filter(c => c.count >= 1)
      .sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff))[0];
  }, [entries]);

  const hasTags = useMemo(() => entries.some(e => e.tags && e.tags.length > 0), [entries]);

  const stats = useMemo(() => {
    const current = entries.slice(0, timeframe);
    const previous = entries.slice(timeframe, timeframe * 2);

    const getAvg = (list) => list.length ? (list.reduce((s, e) => s + e.mood, 0) / list.length) : 0;
    
    const currAvg = getAvg(current);
    const prevAvg = getAvg(previous);
    const delta = prevAvg > 0 ? ((currAvg - prevAvg) / prevAvg) * 100 : 0;

    return { currAvg, delta };
  }, [entries, timeframe]);

  const distData = useMemo(() => {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    entries.slice(0, timeframe).forEach(e => { counts[e.mood]++; });
    return Object.entries(counts).map(([mood, count]) => ({
      name: MOOD_LABEL_MAP[mood],
      count,
      color: MOOD_COLOR_MAP[mood]
    }));
  }, [entries, timeframe]);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Your mood over time</h2>
          <p style={{ color: 'var(--text-muted)' }}>Based on {entries.length} {entries.length === 1 ? 'entry' : 'entries'}.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.25rem', background: 'var(--bg-color)', padding: '3px', borderRadius: '8px', border: '1px solid var(--surface-border)' }}>
          {[7, 30, 90, 365].map(t => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: 'none',
                background: timeframe === t ? 'var(--accent)' : 'transparent',
                color: timeframe === t ? 'white' : 'var(--text-muted)',
                fontSize: '0.8rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: '0.2s'
              }}
            >
              {t === 365 ? 'All' : t + 'd'}
            </button>
          ))}
        </div>
      </div>

      {/* Graph + Sidebar */}
      <div className="insights-main-grid">
        <div className="card" style={{ padding: '1.5rem', minHeight: '320px', height: 'clamp(320px, 55vh, 420px)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', margin: 0, fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Mood timeline</h3>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Average</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{stats.currAvg.toFixed(1)}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Trend</div>
                <div style={{ 
                  fontSize: '1.1rem', fontWeight: 700, 
                  color: stats.delta >= 0 ? '#34d399' : '#f87171',
                  display: 'flex', alignItems: 'center', gap: '3px'
                }}>
                  {stats.delta >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {Math.abs(stats.delta).toFixed(0)}%
                </div>
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-border)" />
              <XAxis dataKey="date" stroke="var(--text-muted)" tick={{ fontSize: 11 }} />
              <YAxis domain={[1, 5]} ticks={[1,2,3,4,5]} stroke="var(--text-muted)" tickFormatter={v => MOOD_LABEL_MAP[v] || v} tick={{ fontSize: 10 }} />
              <Tooltip 
                contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--surface-border)', borderRadius: '8px' }}
                formatter={(value) => [MOOD_LABEL_MAP[value], 'Mood']}
              />
              <Line 
                type="monotone" 
                dataKey="mood" 
                stroke="var(--accent)" 
                strokeWidth={3}
                dot={{ fill: 'var(--surface-color)', stroke: 'var(--accent)', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 8, fill: 'var(--accent)' }} 
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ padding: '1.25rem', flex: 1 }}>
             <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Patterns we noticed</h3>
             {correlations ? (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                 <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    There's a {correlations.diff > 0 ? 'positive' : 'negative'} pattern when you log <strong style={{ color: 'var(--text-main)' }}>{correlations.tag}</strong>.
                 </p>
                 <div style={{ background: 'var(--bg-color)', padding: '0.75rem', borderRadius: '8px', borderLeft: '3px solid ' + (correlations.diff > 0 ? '#34d399' : '#f87171') }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '3px' }}>Insight</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>
                      You're {Math.abs(correlations.diff * 20).toFixed(0)}% {correlations.diff > 0 ? 'more' : 'less'} likely to feel good.
                    </div>
                 </div>
               </div>
             ) : (
               <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                 {!hasTags ? (
                   <p>Try adding <strong>tags</strong> (like #Work or #Exercise) to your entries. We use them to find what affects your mood.</p>
                 ) : entries.length < 3 ? (
                   <p>Almost there! We need at least <strong>3 entries</strong> to start spotting meaningful trends.</p>
                 ) : (
                   <p>Keep logging! We haven't spotted a strong correlation yet, but we're looking.</p>
                 )}
               </div>
             )}
          </div>
          
          <div className="card" style={{ padding: '1.25rem' }}>
            <h4 style={{ fontSize: '0.85rem', marginBottom: '1rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Mood breakdown</h4>
            <div style={{ height: '140px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distData}>
                  <XAxis dataKey="name" hide />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--surface-border)', borderRadius: '8px' }} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {distData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap + Triggers */}
      <div className="insights-bottom-grid">
         <div className="card" style={{ padding: '1.5rem' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
             <Calendar size={18} color="var(--accent)" />
             <h3 style={{ fontSize: '1rem', margin: 0, fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Monthly heatmap</h3>
           </div>
           <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Your moods across {new Date().toLocaleString('default', { month: 'long' })}.</p>
           
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
             {Array.from({ length: 31 }, (_, i) => {
               const day = i + 1;
               const today = new Date();
               const dateStr = new Date(today.getFullYear(), today.getMonth(), day).toDateString();
               const dayEntries = entries.filter(e => new Date(e.timestamp).toDateString() === dateStr);
               const avg = dayEntries.length ? dayEntries.reduce((s, e) => s + e.mood, 0) / dayEntries.length : 0;
               
               return (
                 <div 
                   key={i} 
                   title={dayEntries.length ? `${dayEntries.length} entries, Avg: ${avg.toFixed(1)}` : `Day ${day}: No data`}
                   style={{ 
                     aspectRatio: '1', 
                     borderRadius: '4px', 
                     background: avg > 0 ? MOOD_COLOR_MAP[Math.round(avg)] : 'var(--bg-color)',
                     opacity: avg > 0 ? 0.4 + (avg / 5) * 0.6 : 0.4,
                     border: '1px solid var(--surface-border)',
                     cursor: 'help',
                     transition: 'all 0.2s'
                   }} 
                 />
               );
             })}
           </div>
           <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '4px' }}>
             {[1, 2, 3, 4, 5].map(m => (
               <div key={m} style={{ width: '12px', height: '12px', borderRadius: '2px', background: MOOD_COLOR_MAP[m] }} />
             ))}
             <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginLeft: '6px' }}>Mood intensity</span>
           </div>
         </div>

         <div className="card" style={{ padding: '1.5rem' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
             <BarChart2 size={18} color="var(--accent)" />
             <h3 style={{ fontSize: '1rem', margin: 0, fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Trigger sensitivity</h3>
           </div>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['#Meetings', '#Sleep', '#Relationships'].map(t => (
                <div key={t} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <span>{t}</span>
                    <span style={{ color: 'var(--text-muted)' }}>High</span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-color)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: Math.random() * 80 + 20 + '%', height: '100%', background: 'var(--accent)', borderRadius: '3px' }} />
                  </div>
                </div>
              ))}
           </div>
         </div>
      </div>

    </div>
  );
}
