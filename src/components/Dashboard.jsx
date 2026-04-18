import React, { useMemo } from 'react';
import { useMoodContext } from '../context/MoodContext';
import { PieChart, Pie, Cell, ResponsiveContainer as ResponsiveContainerPie, Tooltip as TooltipPie, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MOOD_COLOR_MAP = {
  1: '#f87171',
  2: '#fbbf24',
  3: '#94a3b8',
  4: '#34d399',
  5: '#facc15',
};

const MOOD_LABEL_MAP = {
  1: 'Stressed',
  2: 'Anxious',
  3: 'Neutral',
  4: 'Calm',
  5: 'Joyful',
};

export default function Dashboard() {
  const { entries } = useMoodContext();

  // Line chart data from real entries
  const chartData = useMemo(() => {
    return entries.slice().reverse().map(entry => ({
      date: new Date(entry.timestamp).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' }),
      mood: entry.mood || 0,
    }));
  }, [entries]);

  // Calendar data from real entries
  const calendarData = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOffset = new Date(year, month, 1).getDay();

    const dayMap = {};
    entries.forEach(entry => {
      const d = new Date(entry.timestamp);
      if (d.getFullYear() === year && d.getMonth() === month) {
        const day = d.getDate();
        if (!dayMap[day]) {
          dayMap[day] = entry.mood;
        }
      }
    });

    return { daysInMonth, firstDayOffset, dayMap };
  }, [entries]);

  // Pie chart data from real tag frequency
  const pieData = useMemo(() => {
    const tagCounts = {};
    entries.forEach(entry => {
      (entry.tags || []).forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });

    const colors = ['#34d399', '#f87171', '#38bdf8', '#94a3b8', '#facc15', '#fbbf24'];
    return Object.entries(tagCounts).map(([name, value], i) => ({
      name,
      value,
      color: colors[i % colors.length],
    }));
  }, [entries]);

  const getMoodColor = (mood) => MOOD_COLOR_MAP[mood] || 'var(--bg-color)';

  return (
    <div className="card animate-fade-in" style={{ padding: '2rem', flex: 1 }}>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.6rem' }}>Your mood overview</h2>
      
      {/* Line Chart */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem', minHeight: '260px', height: 'clamp(260px, 45vh, 320px)' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Mood over time</h3>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-border)" />
              <XAxis dataKey="date" stroke="var(--text-muted)" tick={{ fontSize: 11 }} />
              <YAxis domain={[1, 5]} ticks={[1,2,3,4,5]} stroke="var(--text-muted)" tickFormatter={v => MOOD_LABEL_MAP[v] || v} tick={{ fontSize: 10 }} />
              <Tooltip 
                contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--surface-border)', borderRadius: '8px' }}
                labelStyle={{ color: 'var(--text-muted)' }}
                formatter={(value) => [MOOD_LABEL_MAP[value] || value, 'Mood']}
              />
              <Line 
                type="monotone" 
                dataKey="mood" 
                stroke="var(--accent)" 
                strokeWidth={3}
                dot={{ fill: 'var(--surface-color)', stroke: 'var(--accent)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 7, fill: 'var(--accent)' }} 
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', flexDirection: 'column', gap: '0.5rem' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.2 }}>
              <path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
            </svg>
            <span>Log your first mood to see your graph!</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        
        {/* Calendar */}
        <div className="card" style={{ flex: '1 1 280px', padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>
            {new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px', marginBottom: '0.75rem' }}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
              <div key={i} style={{ textAlign: 'center', fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-muted)', padding: '3px 0' }}>{day}</div>
            ))}
            
            {Array.from({ length: calendarData.firstDayOffset }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            
            {Array.from({ length: calendarData.daysInMonth }, (_, i) => {
              const day = i + 1;
              const mood = calendarData.dayMap[day];
              const color = mood ? getMoodColor(mood) : 'var(--bg-color)';
              const isToday = day === new Date().getDate();
              return (
                <div key={day} style={{ 
                  aspectRatio: '1', 
                  background: color, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontSize: '0.72rem',
                  color: mood ? 'white' : 'var(--text-muted)',
                  borderRadius: '4px',
                  fontWeight: mood ? 600 : 400,
                  border: isToday ? '2px solid var(--accent)' : '1px solid var(--surface-border)',
                  cursor: mood ? 'pointer' : 'default',
                  transition: 'all 0.15s',
                }} title={mood ? `${MOOD_LABEL_MAP[mood]}` : ''}>
                  {day}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', fontSize: '0.7rem', justifyContent: 'center', flexWrap: 'wrap', color: 'var(--text-muted)' }}>
            {Object.entries(MOOD_LABEL_MAP).map(([value, label]) => (
              <span key={value} style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <div style={{ width: '8px', height: '8px', background: MOOD_COLOR_MAP[value], borderRadius: '2px' }}/>
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Trigger Breakdown + Stats */}
        <div style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <div className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', fontFamily: 'var(--font-primary)', fontWeight: 600, alignSelf: 'flex-start' }}>Triggers</h3>
            {pieData.length > 0 ? (
              <div className="dashboard-pie-root">
                <div className="dashboard-pie-visual">
                  <ResponsiveContainerPie width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} innerRadius={45} outerRadius={70} dataKey="value" stroke="none">
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <TooltipPie contentStyle={{ background: 'var(--surface-color)', border: '1px solid var(--surface-border)', borderRadius: '8px' }} />
                    </PieChart>
                  </ResponsiveContainerPie>
                </div>
                <div className="dashboard-pie-legend">
                  {pieData.map(entry => (
                    <span key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: entry.color }} />
                      {entry.name} ({entry.value})
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Add tags to your entries to see breakdowns.
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="card" style={{ padding: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Quick stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Total entries</span>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{entries.length}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Average mood</span>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                  {entries.length > 0 
                    ? (entries.reduce((sum, e) => sum + (e.mood || 0), 0) / entries.length).toFixed(1)
                    : '—'
                  }
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Most used tag</span>
                <span style={{ fontWeight: 600, color: 'var(--accent)' }}>
                  {pieData.length > 0 
                    ? pieData.reduce((max, t) => t.value > max.value ? t : max, pieData[0]).name
                    : '—'
                  }
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
