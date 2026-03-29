import React, { useState } from 'react';
import { Fish, ShoppingBag, ArrowRight } from 'lucide-react';
import { ROLES, TRANSLATIONS } from '../data/constants';

const RoleSelection = ({ onNext, lang }) => {
  const [selected, setSelected] = useState(ROLES.FARMER);
  const t = TRANSLATIONS[lang];

  return (
    <div className="onboarding-screen">
      <div className="onboarding-card" style={{ maxWidth: '800px' }}>
        <h2 className="title">{t.select_role}</h2>
        <p className="subtitle">{t.enter_details}</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '3rem' }}>
          <div 
            className="glass-card" 
            onClick={() => setSelected(ROLES.FARMER)} 
            style={{ 
              cursor: 'pointer', 
              borderColor: selected === ROLES.FARMER ? 'var(--primary)' : 'var(--glass-border)',
              background: selected === ROLES.FARMER ? 'rgba(14, 165, 233, 0.1)' : 'var(--card-bg)'
            }}
          >
            <div className="flex-center mb-1">
              <Fish size={64} className="text-secondary" />
            </div>
            <h3>{t.farmer}</h3>
            <p className="subtitle" style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{t.manage}</p>
          </div>
          
          <div 
            className="glass-card" 
            onClick={() => setSelected(ROLES.BUYER)} 
            style={{ 
              cursor: 'pointer',
              borderColor: selected === ROLES.BUYER ? 'var(--primary)' : 'var(--glass-border)',
              background: selected === ROLES.BUYER ? 'rgba(14, 165, 233, 0.1)' : 'var(--card-bg)'
            }}
          >
            <div className="flex-center mb-1">
              <ShoppingBag size={64} className="text-accent" />
            </div>
            <h3>{t.buyer}</h3>
            <p className="subtitle" style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{t.buy}</p>
          </div>
        </div>
        
        <div className="mt-2 flex-center">
          <button className="btn btn-primary" style={{ width: '250px' }} onClick={() => onNext(selected)}>
            {t.continue} <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
