import React from 'react';
import MoodSelector from '../components/MoodSelector';
import TagSelector from '../components/TagSelector';
import JournalEntry from '../components/JournalEntry';
import SuggestionCard from '../components/SuggestionCard';

export default function JournalPage() {
  return (
    <div className="journal-page">
      {/* Left Column: Logging */}
      <div className="card animate-fade-in journal-page__form" style={{ padding: 'clamp(1.25rem, 4vw, 2.5rem) clamp(1rem, 3vw, 2rem)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.6rem' }}>
          How are you doing right now?
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <MoodSelector />
          <TagSelector />
          <JournalEntry />
        </div>
      </div>

      {/* Right Column: AI Feedback */}
      <div className="journal-page__aside">
        <SuggestionCard />
      </div>
    </div>
  );
}
