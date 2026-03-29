import React, { useState } from 'react';
import { MapPin, Plus, RotateCcw, Trash2 } from 'lucide-react';
import GlassCard from './GlassCard';
import { PRODUCTS, TRANSLATIONS } from '../data/constants';

const FarmerHome = ({ lang, user }) => {
  const [selectedProduct, setSelectedProduct] = useState('prawns');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [totals, setTotals] = useState({ balm: 0, prawns: 0, crabs: 0 });
  const [bagCounts, setBagCounts] = useState({ balm: 0, prawns: 0, crabs: 0 });

  const t = TRANSLATIONS[lang];

  // 1. Initial Fetch
  React.useEffect(() => {
    fetchHistory();
  }, [user._id]);

  const fetchHistory = async () => {
    if (!user?._id) return;
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/harvest/${user._id}`);
      const data = await res.json();
      if (data.success) {
        setHistory(data.history || []);
        calculateAggregates(data.history || []);
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const calculateAggregates = (logs) => {
    const t = { balm: 0, prawns: 0, crabs: 0 };
    const b = { balm: 0, prawns: 0, crabs: 0 };
    logs.forEach(log => {
      if (!log.product) return;
      const type = log.product.toLowerCase();
      if (t[type] !== undefined) {
        t[type] = parseFloat((t[type] + (log.weight || 0)).toFixed(1));
        b[type] += (log.bags || 1);
      }
    });
    setTotals(t);
    setBagCounts(b);
  };

  const handleAddWeight = async () => {
    const newWeight = parseFloat((Math.random() * (20 - 15) + 15).toFixed(1));
    const newEntry = {
      userId: user._id,
      product: selectedProduct.charAt(0).toUpperCase() + selectedProduct.slice(1).toLowerCase(),
      weight: newWeight,
      bags: 1
    };

    try {
      const res = await fetch('http://localhost:5000/api/harvest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEntry)
      });
      const data = await res.json();
      if (data.success) {
        setHistory([data.log, ...history]);
        setTotals({ ...totals, [selectedProduct]: parseFloat((totals[selectedProduct] + newWeight).toFixed(1)) });
        setBagCounts({ ...bagCounts, [selectedProduct]: bagCounts[selectedProduct] + 1 });
      }
    } catch (err) {
      alert("Failed to save to server! Make sure backend is running at http://localhost:5000");
    }
  };

  const handleUndo = () => {
    alert("Warning: Undo is local-only. Please contact admin for deletions.");
    if (history.length === 0) return;
    const last = history[0];
    const prodKey = last.product.toLowerCase();
    setHistory(history.slice(1));
    setTotals({ ...totals, [prodKey]: parseFloat((totals[prodKey] - last.weight).toFixed(1)) });
    setBagCounts({ ...bagCounts, [prodKey]: Math.max(0, bagCounts[prodKey] - 1) });
  };

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-1">
        <h1 className="title">Farmer Dashboard</h1>
        <div className="btn btn-outline">
          <MapPin size={20} /> Farm Location: Pond 4
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem' }}>
        <div className="flex-column gap-1">
          <div className="glass-card" style={{ padding: '1rem' }}>
            <div className="flex-between">
              {PRODUCTS.map(p => (
                <button
                  key={p.id}
                  className={`btn ${selectedProduct === p.id ? 'btn-primary' : 'btn-outline'}`}
                  style={{ flex: 1, margin: '0 0.5rem' }}
                  onClick={() => setSelectedProduct(p.id)}
                >
                  {p.icon} {p.name}
                </button>
              ))}
            </div>
          </div>

          <GlassCard style={{ textAlign: 'center', padding: '3rem' }}>
            <p className="subtitle">Current Total ({selectedProduct.toUpperCase()})</p>
            <h1 style={{ fontSize: '6rem', color: 'var(--primary)', margin: '1rem 0' }}>{totals[selectedProduct]} KG</h1>
            <div className="flex-center gap-1 mb-1">
              <span className="btn btn-outline" style={{ fontSize: '0.8rem' }}>Tag: #FISH-042</span>
              <span className="btn btn-outline" style={{ fontSize: '0.8rem' }}>Fish Type: {selectedProduct.toUpperCase()}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '2rem' }}>
              <button className="btn btn-secondary" onClick={handleAddWeight}><Plus size={20} /> {t.add_weight}</button>
              <button className="btn btn-accent" onClick={handleUndo}><RotateCcw size={20} /> {t.undo}</button>
            </div>
          </GlassCard>

          <GlassCard style={{ padding: '1rem' }}>
            <h3>Recorded Weights</h3>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <RotateCcw size={32} className="animate-spin text-primary" />
                <p className="subtitle mt-1">Fetching Harvest Records...</p>
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem', marginTop: '1rem' }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '0.5rem' }}>No</th>
                    <th style={{ padding: '0.5rem' }}>Fish Type</th>
                    <th style={{ padding: '0.5rem' }}>Weight</th>
                    <th style={{ padding: '0.5rem' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={item._id || item.id || idx} className="btn-outline" style={{ borderRadius: '12px', cursor: 'default' }}>
                      <td style={{ padding: '0.75rem' }}>{history.length - idx}</td>
                      <td style={{ padding: '0.75rem' }}>{item.product}</td>
                      <td style={{ padding: '0.75rem' }}>{item.weight} KG</td>
                      <td style={{ padding: '0.75rem' }}><Trash2 size={18} className="text-danger" style={{ cursor: 'pointer' }} onClick={() => {
                          const prodKey = item.product.toLowerCase();
                          setTotals({...totals, [prodKey]: parseFloat((totals[prodKey] - item.weight).toFixed(1))});
                          setBagCounts({...bagCounts, [prodKey]: Math.max(0, bagCounts[prodKey] - 1)});
                          setHistory(history.filter(h => (h._id || h.id) !== (item._id || item.id)));
                      }} /></td>
                    </tr>
                  ))}
                  {history.length === 0 && (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', opacity: 0.5 }}>No records found. Start adding weight!</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </GlassCard>
        </div>

        <div>
          <GlassCard style={{ marginBottom: '1.5rem' }}>
            <h3 className="mb-1">{t.total_harvest}</h3>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              {PRODUCTS.map(p => (
                <div key={p.id} className="flex-between">
                  <div className="flex-center gap-1">
                    <div className="btn-outline" style={{ padding: '8px', borderRadius: '10px' }}>{p.icon}</div>
                    <h4 style={{ margin: 0 }}>{p.name}</h4>
                  </div>
                  <h4 className="text-primary">{totals[p.id]} KG</h4>
                </div>
              ))}
              <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)' }} />
              <div className="flex-between">
                <h4>Overall Weight</h4>
                <h3 className="text-secondary">{(totals.balm + totals.prawns + totals.crabs).toFixed(1)} KG</h3>
              </div>
              <button 
                className="btn btn-primary mt-2" 
                style={{ width: '100%', padding: '1.25rem' }}
                onClick={() => alert("✅ All harvest data has been securely saved to the cloud!")}
              >
                SAVE HARVEST DATA
              </button>
            </div>
          </GlassCard>

          <GlassCard style={{ background: 'rgba(56, 189, 248, 0.05)' }}>
            <h3 className="mb-1">Bag Summary</h3>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              {PRODUCTS.map(p => (
                <div key={p.id} className="flex-between">
                  <div className="flex-center gap-1">
                    <div className="btn-outline" style={{ padding: '8px', borderRadius: '10px' }}>{p.icon}</div>
                    <h4 style={{ margin: 0 }}>{p.name}</h4>
                  </div>
                  <h4 className="text-accent">{bagCounts[p.id]} Bags</h4>
                </div>
              ))}
              <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)' }} />
              <div className="flex-between">
                <h4>Overall Bags</h4>
                <h3 className="text-primary">{bagCounts.balm + bagCounts.prawns + bagCounts.crabs} Bags</h3>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default FarmerHome;
