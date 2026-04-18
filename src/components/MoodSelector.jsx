import React from 'react';
import { useMoodContext } from '../context/MoodContext';
import { Frown, Meh, Smile, Angry, Laugh } from 'lucide-react';

const MOODS = [
  { value: 1, label: 'Stressed', icon: Angry, color: 'var(--mood-stressed)' },
  { value: 2, label: 'Anxious', icon: Frown, color: 'var(--mood-anxious)' },
  { value: 3, label: 'Neutral', icon: Meh, color: 'var(--mood-neutral)' },
  { value: 4, label: 'Calm', icon: Smile, color: 'var(--mood-calm)' },
  { value: 5, label: 'Joyful', icon: Laugh, color: 'var(--mood-joyful)' }
];

export default function MoodSelector() {
  const { currentDraft, setCurrentDraft } = useMoodContext();

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
      {MOODS.map(mood => {
        const Icon = mood.icon;
        const isSelected = currentDraft.mood === mood.value;
        return (
          <button
            key={mood.value}
            onClick={() => setCurrentDraft(prev => ({ ...prev, mood: mood.value }))}
            style={{
              background: isSelected ? mood.color : 'var(--bg-color)',
              border: isSelected ? '2px solid transparent' : '2px solid var(--surface-border)',
              borderRadius: '10px',
              padding: '1.25rem 0.75rem',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
              color: isSelected ? 'white' : 'var(--text-main)',
              transition: 'all 0.15s ease',
              flex: '1',
              minWidth: '75px',
              maxWidth: '95px'
            }}
          >
            <Icon size={24} strokeWidth={1.5} color={isSelected ? 'white' : 'var(--text-muted)'} />
            <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>
              {mood.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
