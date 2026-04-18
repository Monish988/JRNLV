import React from 'react';
import { useMoodContext } from '../context/MoodContext';

const TAGS = ['#Work', '#Meetings', '#Relationships', '#Exercise', '#Family', '#Sleep'];

export default function TagSelector() {
  const { currentDraft, setCurrentDraft } = useMoodContext();

  const toggleTag = (tag) => {
    setCurrentDraft(prev => {
      const isSelected = prev.tags.includes(tag);
      return {
        ...prev,
        tags: isSelected ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag]
      };
    });
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
      {TAGS.map(tag => {
        const isSelected = currentDraft.tags.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            style={{
              background: isSelected ? 'var(--accent)' : 'var(--surface-color)',
              border: `1px solid ${isSelected ? 'var(--accent)' : 'var(--surface-border)'}`,
              color: isSelected ? 'white' : 'var(--text-muted)',
              padding: '7px 14px',
              borderRadius: '999px',
              fontSize: '0.85rem',
              fontWeight: isSelected ? 500 : 400,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
