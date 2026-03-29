import React, { useState } from 'react';
import { User, Plus } from 'lucide-react';
import GlassCard from './GlassCard';
import { ROLES, TRANSLATIONS } from '../data/constants';

const ProfilePage = ({ lang, role, user, onUpdate }) => {
  const t = TRANSLATIONS[lang];
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  const handleSave = () => {
    onUpdate(formData);
    setEditMode(false);
  };

  return (
    <div className="animate-fade-in">
      <h1 className="title">{t.profile}</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', marginTop: '1.5rem' }}>
        <GlassCard style={{ padding: '2.5rem', textAlign: 'center', height: 'fit-content' }}>
          <div className="flex-center mb-2">
            <div style={{ position: 'relative' }}>
              <div className="btn-primary" style={{ width: '140px', height: '140px', borderRadius: '70px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-gradient)', border: '2px solid var(--primary)' }}>
                <User size={80} className="text-primary" />
              </div>
              <div className="btn-secondary" style={{ position: 'absolute', bottom: '5px', right: '5px', width: '45px', height: '45px', borderRadius: '50%', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
                <Plus size={24} />
              </div>
            </div>
          </div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>{user.name}</h2>
          <p className="subtitle" style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>{role === ROLES.FARMER ? 'Aqua Farmer' : 'Logistics Partner'}</p>
          <button className="btn btn-outline" style={{ width: '100%', borderRadius: '15px' }}>Change Photo</button>
        </GlassCard>

        <GlassCard style={{ padding: '2.5rem' }}>
          <div className="flex-between mb-2">
            <h3 style={{ fontSize: '1.5rem' }}>Personal Information</h3>
            <button className={`btn ${editMode ? 'btn-accent' : 'btn-outline'}`} onClick={() => editMode ? handleSave() : setEditMode(true)} style={{ padding: '0.5rem 1.5rem' }}>
              {editMode ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>
          
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {[
              { label: 'Full Name', key: 'name' },
              { label: 'Mobile', key: 'mobile' },
              { label: role === ROLES.FARMER ? 'Farm Name' : 'Business Name', key: 'organization' },
              { label: 'Location', key: 'location' },
            ].map(field => (
              <div key={field.key} style={{ display: 'grid', gap: '0.5rem' }}>
                <label className="subtitle" style={{ marginBottom: 0, fontSize: '0.9rem' }}>{field.label}</label>
                {editMode ? (
                  <input 
                    className="btn btn-outline" 
                    style={{ textAlign: 'left', width: '100%', padding: '12px' }} 
                    value={formData[field.key] || ''} 
                    onChange={e => setFormData({...formData, [field.key]: e.target.value})}
                  />
                ) : (
                  <div className="btn btn-outline" style={{ textAlign: 'left', cursor: 'default', background: 'rgba(255,255,255,0.02)' }}>
                    {user[field.key] || 'N/A'}
                  </div>
                )}
              </div>
            ))}

            {role === ROLES.FARMER && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  <label className="subtitle" style={{ marginBottom: 0, fontSize: '0.9rem' }}>Farming Type</label>
                  <div className="btn btn-outline" style={{ textAlign: 'left', cursor: 'default' }}>{user.farmingType || 'Aquaculture'}</div>
                </div>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  <label className="subtitle" style={{ marginBottom: 0, fontSize: '0.9rem' }}>Number of Ponds</label>
                  <div className="btn btn-outline" style={{ textAlign: 'left', cursor: 'default' }}>{user.ponds || '4 Ponds'}</div>
                </div>
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default ProfilePage;
