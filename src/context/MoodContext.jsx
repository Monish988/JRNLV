import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { analyzeEntry } from '../services/mockAiService';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const MoodContext = createContext();

export const useMoodContext = () => useContext(MoodContext);

export const MoodProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [entries, setEntries] = useState([]);
  const [currentDraft, setCurrentDraft] = useState({ mood: null, tags: [], text: '' });
  const [aiResponse, setAiResponse] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastSubmittedText, setLastSubmittedText] = useState('');
  const [view, setView] = useState('home');
  
  const [settings, setSettings] = useState({
    checkInIntensity: 0.5,
    communityBenchmarking: true,
    securityPin: null,
  });

  const [pendingDistortion, setPendingDistortion] = useState(null);

  // 1. Fetch data from Supabase on Auth change
  useEffect(() => {
    if (isAuthenticated && user) {
      fetchEntries();
      fetchSettings();
    } else if (!isAuthenticated) {
      setEntries([]);
    }
  }, [isAuthenticated, user]);

  const fetchEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('entries')
        .select('*')
        .order('timestamp', { ascending: false });

      if (error) throw error;
      setEntries(data || []);
      
      // Auto-migrate if we have entries in local storage but none (or fresh) in DB
      const localEntries = localStorage.getItem('aura_entries');
      if (localEntries && (data || []).length === 0) {
        migrateLocalEntries(JSON.parse(localEntries));
      }
    } catch (err) {
      console.error('Error fetching entries:', err);
    }
  };

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      if (data) {
        setSettings({
          checkInIntensity: data.check_in_intensity,
          communityBenchmarking: data.community_benchmarking,
          securityPin: data.security_pin,
        });
      }
    } catch (err) {
      console.error('Error fetching settings:', err);
    }
  };

  const migrateLocalEntries = async (localList) => {
    console.log('Migrating local entries to Supabase...');
    const toInsert = localList.map(e => ({
      user_id: user.id,
      mood: e.mood,
      text: e.text,
      tags: e.tags,
      ai_analysis: e.aiAnalysis,
      timestamp: e.timestamp || new Date().toISOString()
    }));

    const { error } = await supabase.from('entries').insert(toInsert);
    if (!error) {
      localStorage.removeItem('aura_entries');
      fetchEntries();
    }
  };

  const updateSettings = async (newSettings) => {
    // Support functional updates like setSettings(prev => ({...}))
    const updated = typeof newSettings === 'function' ? newSettings(settings) : { ...settings, ...newSettings };
    setSettings(updated);
    
    if (isAuthenticated && user) {
      const { error } = await supabase.from('profiles').upsert({
        id: user.id,
        check_in_intensity: updated.checkInIntensity,
        community_benchmarking: updated.communityBenchmarking,
        security_pin: updated.securityPin,
        updated_at: new Date().toISOString()
      });
      if (error) console.error('Error saving settings to Supabase:', error);
    }
  };

  const submitEntry = async (forceSave = false) => {
    if (!currentDraft.mood && !currentDraft.text) return;

    setIsAnalyzing(true);
    setLastSubmittedText(currentDraft.text);

    try {
      const analysis = await analyzeEntry({ ...currentDraft, intensity: settings.checkInIntensity });
      
      if (analysis.thinkingTrap && !forceSave) {
        setPendingDistortion({
          trap: analysis.thinkingTrap,
          explanation: analysis.trapExplanation,
          fullAnalysis: analysis
        });
        setIsAnalyzing(false);
        return;
      }

      const finalAnalysis = forceSave && pendingDistortion ? pendingDistortion.fullAnalysis : analysis;

      const newEntryData = {
        mood: currentDraft.mood,
        text: currentDraft.text,
        tags: currentDraft.tags,
        ai_analysis: finalAnalysis,
        timestamp: new Date().toISOString(),
        user_id: user?.id
      };

      if (isAuthenticated) {
        const { data, error } = await supabase
          .from('entries')
          .insert([newEntryData])
          .select();
        
        if (error) throw error;
        if (data) setEntries(prev => [data[0], ...prev]);
      } else {
        // Fallback or preview mode
        const localEntry = { id: Date.now().toString(), ...newEntryData };
        setEntries(prev => [localEntry, ...prev]);
      }

      setCurrentDraft({ mood: null, tags: [], text: '' });
      setAiResponse(finalAnalysis.response);
      setPendingDistortion(null);
    } catch (error) {
      console.error('Analysis or Save failed:', error);
      setAiResponse({
        title: 'Save Failed',
        body: 'We couldn\'t save your entry to the cloud. Please check your connection.',
        actionLabel: 'Retry',
        type: 'nav'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <MoodContext.Provider value={{ 
      entries, currentDraft, setCurrentDraft, submitEntry, 
      aiResponse, setAiResponse, isAnalyzing, lastSubmittedText,
      settings, setSettings: updateSettings, pendingDistortion, setPendingDistortion,
      view, setView
    }}>
      {children}
    </MoodContext.Provider>
  );
};
