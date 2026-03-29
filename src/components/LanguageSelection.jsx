import React, { useState } from 'react';
import { Globe, ArrowRight } from 'lucide-react';
import GlassCard from './GlassCard';
import { LANGUAGES, TRANSLATIONS } from '../data/constants';

const LanguageSelection = ({ onNext }) => {
  const [selected, setSelected] = useState(LANGUAGES.EN);

  return (
    <div className="onboarding-screen">
      <GlassCard className="onboarding-card">
        <div className="flex-center mb-1">
          <Globe className="text-primary" size={48} />
        </div>
        <h2 className="title">{TRANSLATIONS[selected].select_lang}</h2>
        <p className="subtitle">Choose your preferred language</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
          <button 
            className={`btn ${selected === LANGUAGES.EN ? 'btn-primary' : 'btn-outline'}`} 
            onClick={() => setSelected(LANGUAGES.EN)}
          >
            English 🇬🇧
          </button>
          <button 
            className={`btn ${selected === LANGUAGES.TE ? 'btn-primary' : 'btn-outline'}`} 
            onClick={() => setSelected(LANGUAGES.TE)}
          >
            Telugu 🇮🇳
          </button>
        </div>
        
        <div className="mt-2">
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => onNext(selected)}>
            {TRANSLATIONS[selected].continue} <ArrowRight size={20} />
          </button>
        </div>
      </GlassCard>
    </div>
  );
};

export default LanguageSelection;
