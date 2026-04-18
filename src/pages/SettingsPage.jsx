import React from 'react';
import { useMoodContext } from '../context/MoodContext';
import { Sliders, Shield, Users, Info } from 'lucide-react';

export default function SettingsPage() {
  const { settings, setSettings } = useMoodContext();

  const updateSetting = (key, value) => {
    // Context now handles merging and persistence
    setSettings({ [key]: value });
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '650px', margin: '0 auto', width: '100%' }}>
      <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>Settings</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Feedback Level */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <Sliders size={18} color="var(--accent)" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>How much feedback do you want?</h3>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.85rem' }}>
              <span style={{ color: settings.checkInIntensity < 0.3 ? 'var(--accent)' : 'var(--text-muted)' }}>Minimal</span>
              <span style={{ color: settings.checkInIntensity >= 0.3 && settings.checkInIntensity <= 0.7 ? 'var(--accent)' : 'var(--text-muted)' }}>Balanced</span>
              <span style={{ color: settings.checkInIntensity > 0.7 ? 'var(--accent)' : 'var(--text-muted)' }}>Detailed</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.1" 
              value={settings.checkInIntensity}
              onChange={(e) => updateSetting('checkInIntensity', parseFloat(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer' }}
            />
          </div>

          <div style={{ background: 'var(--accent-light)', padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', gap: '8px' }}>
            <Info size={16} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              {settings.checkInIntensity < 0.3 && "Short summaries with minimal suggestions."}
              {settings.checkInIntensity >= 0.3 && settings.checkInIntensity <= 0.7 && "Gentle support and balanced reflections on your entries."}
              {settings.checkInIntensity > 0.7 && "In-depth feedback with follow-up questions and pattern analysis."}
            </p>
          </div>
        </div>

        {/* Community Comparison */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Users size={18} color="var(--accent)" />
              <h3 style={{ margin: 0, fontSize: '1rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>Compare with others</h3>
            </div>
            <label style={{ position: 'relative', display: 'inline-block', width: '42px', height: '22px' }}>
              <input 
                type="checkbox" 
                checked={settings.communityBenchmarking} 
                onChange={(e) => updateSetting('communityBenchmarking', e.target.checked)}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: 'absolute',
                cursor: 'pointer',
                top: 0, left: 0, right: 0, bottom: 0,
                background: settings.communityBenchmarking ? 'var(--accent)' : 'rgba(255, 255, 255, 0.15)',
                transition: '0.3s',
                borderRadius: '34px'
              }}>
                <span style={{
                   position: 'absolute',
                   height: '16px', width: '16px',
                   left: settings.communityBenchmarking ? '22px' : '3px',
                   bottom: '3px',
                   background: 'white',
                   transition: '0.3s',
                   borderRadius: '50%'
                }} />
              </span>
            </label>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
            See how your patterns compare to anonymous, privacy-safe trends from people in similar situations.
          </p>
        </div>

        {/* PIN Lock */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <Shield size={18} color="var(--accent)" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontFamily: 'var(--font-primary)', fontWeight: 600 }}>PIN lock</h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
            Add a PIN so your journal history requires an extra step to open, even after signing in.
          </p>
          <button 
            className="btn-secondary" 
            onClick={() => {
              const pin = window.prompt("Enter a new 4-digit PIN:");
              if (pin && pin.length === 4 && /^\d+$/.test(pin)) {
                updateSetting('securityPin', pin);
                alert("PIN set successfully.");
              } else if (pin) {
                alert("Please enter exactly 4 digits.");
              }
            }}
            style={{ 
              width: '100%', 
              fontSize: '0.85rem',
              borderColor: settings.securityPin ? 'var(--accent)' : 'var(--surface-border)',
              color: settings.securityPin ? 'var(--accent)' : 'var(--text-muted)'
            }}
          >
            {settings.securityPin ? 'PIN enabled (click to reset)' : 'Enable PIN'}
          </button>
          {settings.securityPin && (
            <button 
              onClick={() => updateSetting('securityPin', null)}
              style={{ background: 'transparent', border: 'none', color: '#f87171', fontSize: '0.8rem', marginTop: '10px', cursor: 'pointer', width: '100%' }}
            >
              Remove PIN
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
