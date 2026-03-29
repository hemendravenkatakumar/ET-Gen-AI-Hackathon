import React, { useState } from 'react';
import { Plus, Fish, Trash2 } from 'lucide-react';
import GlassCard from './GlassCard';
import { TRANSLATIONS } from '../data/constants';

const FarmerCalculator = ({ lang }) => {
  const [rows, setRows] = useState([
    { id: 1, type: 'Prawns (Vannamei)', weight: '100', price: '350', waitage: '1' }
  ]);
  const t = TRANSLATIONS[lang];

  const addRow = () => {
    setRows([...rows, { id: Date.now(), type: 'New Fish Type', weight: '', price: '', waitage: '1' }]);
  };

  const updateRow = (id, field, value) => {
    setRows(rows.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const removeRow = (id) => {
    if (rows.length > 1) setRows(rows.filter(r => r.id !== id));
  };

  const calculateNetWeight = (row) => {
    const w = parseFloat(row.weight) || 0;
    const l = parseFloat(row.waitage) || 0;
    const deduction = (w / 100) * l;
    return Math.max(0, w - deduction);
  };

  const calculateRowTotal = (row) => {
    const netW = calculateNetWeight(row);
    const p = parseFloat(row.price) || 0;
    return netW * p;
  };

  const grandTotal = rows.reduce((acc, curr) => acc + calculateRowTotal(curr), 0);

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-2">
        <h1 className="title">Multiple Fish Calculator</h1>
        <button className="btn btn-secondary" onClick={addRow}>
          <Plus size={20} /> Add Another Fish Type
        </button>
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {rows.map((row, index) => (
          <GlassCard key={row.id} style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
            <div className="flex-between mb-2">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Fish size={24} className="text-primary" /> Entry #{index + 1}
              </h3>
              {rows.length > 1 && (
                <Trash2 size={20} className="text-danger" style={{ cursor: 'pointer' }} onClick={() => removeRow(row.id)} />
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <label className="subtitle" style={{ marginBottom: 0, fontSize: '0.85rem' }}>Fish Type</label>
                <input
                  type="text"
                  className="btn btn-outline"
                  style={{ textAlign: 'left', padding: '12px' }}
                  value={row.type}
                  onChange={(e) => updateRow(row.id, 'type', e.target.value)}
                  placeholder="e.g. Balm Fish"
                />
              </div>

              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <label className="subtitle" style={{ marginBottom: 0, fontSize: '0.85rem' }}>Total Weight (KG)</label>
                <input
                  type="number"
                  className="btn btn-outline"
                  style={{ textAlign: 'left', padding: '12px' }}
                  value={row.weight}
                  onChange={(e) => updateRow(row.id, 'weight', e.target.value)}
                  placeholder="0.0"
                />
              </div>

              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <label className="subtitle" style={{ marginBottom: 0, fontSize: '0.85rem' }}>Waitage (KG per 100KG)</label>
                <input
                  type="number"
                  className="btn btn-outline"
                  style={{ textAlign: 'left', padding: '12px' }}
                  value={row.waitage}
                  onChange={(e) => updateRow(row.id, 'waitage', e.target.value)}
                  placeholder="1.0"
                />
              </div>

              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <label className="subtitle" style={{ marginBottom: 0, fontSize: '0.85rem' }}>Price per KG (₹)</label>
                <input
                  type="number"
                  className="btn btn-outline"
                  style={{ textAlign: 'left', padding: '12px' }}
                  value={row.price}
                  onChange={(e) => updateRow(row.id, 'price', e.target.value)}
                  placeholder="₹ 0"
                />
              </div>
            </div>

            <div className="mt-1 flex-between" style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px' }}>
              <div>
                <span className="subtitle" style={{ fontSize: '0.8rem' }}>Net Weight (After Deduction): </span>
                <strong className="text-primary">{calculateNetWeight(row).toFixed(1)} KG</strong>
              </div>
              <div>
                <span className="subtitle" style={{ fontSize: '0.8rem' }}>Amount: </span>
                <strong className="text-secondary" style={{ fontSize: '1.25rem' }}>₹ {calculateRowTotal(row).toLocaleString()}</strong>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="mt-2" style={{ background: 'var(--primary)', color: 'white' }}>
        <div className="flex-between">
          <div>
            <h4 style={{ opacity: 0.9 }}>Total Combined Value ({rows.length} Types)</h4>
            <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>Includes waitage deductions for all entries</p>
          </div>
          <h2 style={{ fontSize: '3rem' }}>₹ {grandTotal.toLocaleString()}</h2>
        </div>
      </GlassCard>
    </div>
  );
};

export default FarmerCalculator;
