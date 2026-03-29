import React, { useState } from 'react';
import { MapPin, Truck, Plus, Trash2, RotateCcw, ShoppingBag } from 'lucide-react';
import GlassCard from './GlassCard';
import { PRODUCTS, TRANSLATIONS } from '../data/constants';

const BuyerHome = ({ lang, user }) => {
  const [selectedProduct, setSelectedProduct] = useState('prawns');
  const [vehicles, setVehicles] = useState([
    { id: 1, number: 'AP05-TY-1234' },
    { id: 2, number: 'TS09-XY-5678' }
  ]);
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0].number);
  const [currentBags, setCurrentBags] = useState('12');
  const [loading, setLoading] = useState(true);
  
  const [history, setHistory] = useState([]);
  const [totals, setTotals] = useState({ balm: 0, prawns: 0, crabs: 0 });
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
    logs.forEach(log => {
      if (!log.product) return;
      const type = log.product.toLowerCase();
      if (t[type] !== undefined) {
        t[type] = parseFloat((t[type] + (log.weight || 0)).toFixed(1));
      }
    });
    setTotals(t);
  };

  const handleAddWeight = async () => {
    const numBags = parseInt(currentBags) || 0;
    const newWeight = parseFloat((Math.random() * (20 - 15) + 15).toFixed(1));
    const newEntry = { 
      userId: user._id, 
      product: selectedProduct.charAt(0).toUpperCase() + selectedProduct.slice(1).toLowerCase(),
      weight: newWeight, 
      vehicle: selectedVehicle, 
      bags: numBags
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
      }
    } catch (err) {
      alert("Failed to save to server! Make sure backend is running at http://localhost:5000");
    }
  };

  const handleUndo = () => {
    alert("Warning: Undo is local-only.");
    if (history.length === 0) return;
    const last = history[0];
    const prodKey = last.product.toLowerCase();
    setHistory(history.slice(1));
    setTotals({ ...totals, [prodKey]: parseFloat((totals[prodKey] - last.weight).toFixed(1)) });
  };

  const addVehicle = () => {
    setVehicles([...vehicles, { id: Date.now(), number: 'NEW-VEHICLE' }]);
  };

  const updateVehicle = (id, num) => {
    setVehicles(vehicles.map(v => v.id === id ? { ...v, number: num } : v));
  };

  const removeVehicle = (id) => {
    if (vehicles.length > 1) setVehicles(vehicles.filter(v => v.id !== id));
  };

  const vehicleSummary = history.reduce((acc, curr) => {
    if (!acc[curr.vehicle]) {
      acc[curr.vehicle] = { vehicle: curr.vehicle, products: [] };
    }
    let prod = acc[curr.vehicle].products.find(p => p.type === curr.type);
    if (!prod) {
      prod = { type: curr.type, bags: 0, weight: 0 };
      acc[curr.vehicle].products.push(prod);
    }
    prod.bags += curr.bags;
    prod.weight += curr.weight;
    return acc;
  }, {});

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-1">
        <h1 className="title">Buyer Dashboard</h1>
        <div className="btn btn-outline">
          <MapPin size={20} /> Nearby Hub: Kakinada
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

          <GlassCard style={{ padding: '1.5rem' }}>
            <div className="flex-between mb-1">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Truck size={24} className="text-secondary" /> Transport Vehicles
              </h3>
              <button className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '6px 15px' }} onClick={addVehicle}>
                <Plus size={16} /> Add Another Vehicle
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              {vehicles.map((v, i) => (
                <div key={v.id} className="flex-center gap-1">
                  <input 
                    type="text" 
                    className="btn btn-outline" 
                    style={{ flex: 1, textAlign: 'left', padding: '10px', borderColor: selectedVehicle === v.number ? 'var(--primary)' : 'var(--glass-border)' }}
                    placeholder="Enter Vehicle Number"
                    value={v.number}
                    onClick={() => setSelectedVehicle(v.number)}
                    onChange={(e) => updateVehicle(v.id, e.target.value)}
                  />
                  {vehicles.length > 1 && (
                    <Trash2 size={18} className="text-danger" style={{ cursor: 'pointer' }} onClick={() => removeVehicle(v.id)} />
                  )}
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard style={{ textAlign: 'center', padding: '2.5rem' }}>
            <div className="flex-center gap-2 mb-1">
                <div style={{ textAlign: 'left' }}>
                    <p className="subtitle" style={{ marginBottom: '4px' }}>Selected Vehicle</p>
                    <div className="btn btn-outline" style={{ cursor: 'default', background: 'rgba(14, 165, 233, 0.1)' }}>{selectedVehicle}</div>
                </div>
                <div style={{ textAlign: 'left' }}>
                    <p className="subtitle" style={{ marginBottom: '4px' }}>No of Bags</p>
                    <input 
                        type="number" 
                        className="btn btn-outline" 
                        style={{ width: '100px', textAlign: 'center' }} 
                        value={currentBags} 
                        onChange={(e) => setCurrentBags(e.target.value)} 
                    />
                </div>
            </div>

            <p className="subtitle">Current Batch Weight</p>
            <h1 style={{ fontSize: '5rem', color: 'var(--primary)', margin: '0.5rem 0' }}>{totals[selectedProduct]} <small style={{ fontSize: '1.2rem' }}>KG</small></h1>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '1rem' }}>
              <button className="btn btn-secondary" style={{ padding: '1.25rem' }} onClick={handleAddWeight}>
                 <Plus size={20} /> {t.add_weight} (KG)
              </button>
              <button className="btn btn-accent" style={{ padding: '1.25rem' }} onClick={handleUndo}>
                 <RotateCcw size={20} /> {t.undo}
              </button>
            </div>
          </GlassCard>

          <GlassCard style={{ padding: '1.5rem' }}>
            <h3>Selection History</h3>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem', marginTop: '1rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '0.5rem' }}>No</th>
                  <th style={{ padding: '0.5rem' }}>Buyer Name</th>
                  <th style={{ padding: '0.5rem' }}>Weight</th>
                  <th style={{ padding: '0.5rem' }}>Vehicle</th>
                  <th style={{ padding: '0.5rem' }}>Bags</th>
                  <th style={{ padding: '0.5rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, idx) => (
                  <tr key={item.id} className="btn-outline" style={{ borderRadius: '12px', cursor: 'default' }}>
                    <td style={{ padding: '0.75rem' }}>{history.length - idx}</td>
                    <td style={{ padding: '0.75rem' }}>{item.buyer}</td>
                    <td style={{ padding: '0.75rem' }}>{item.weight} KG</td>
                    <td style={{ padding: '0.75rem' }}><span className="text-secondary" style={{ fontSize: '0.8rem', fontWeight: 600 }}>{item.vehicle}</span></td>
                    <td style={{ padding: '0.75rem' }}>{item.bags}</td>
                    <td style={{ padding: '0.75rem' }}><Trash2 size={18} className="text-danger" style={{ cursor: 'pointer' }} onClick={() => {
                        setTotals({...totals, [item.type]: parseFloat((totals[item.type] - item.weight).toFixed(1))});
                        setHistory(history.filter(h => h.id !== item.id));
                    }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassCard>
        </div>

        <div>
          <GlassCard style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <h3 className="mb-1">Selected Totals</h3>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              {PRODUCTS.map(p => (
                <div key={p.id} className="flex-between">
                  <div className="flex-center gap-1">
                    <div className="btn-outline" style={{ padding: '10px', borderRadius: '10px' }}>{p.icon}</div>
                    <h4 style={{ margin: 0 }}>{p.name}</h4>
                  </div>
                  <h4 className="text-primary">{totals[p.id]} KG</h4>
                </div>
              ))}
              <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)' }} />
              <div className="flex-between">
                <h4>Overall Total</h4>
                <h3 className="text-secondary">{(totals.balm + totals.prawns + totals.crabs).toFixed(1)} KG</h3>
              </div>
              <button 
                className="btn btn-primary mt-2" 
                style={{ width: '100%', padding: '1.25rem' }}
                onClick={() => alert("✅ Transport Loading Data Saved Successfully!")}
              >
                FINALIZE & SAVE LOADING
              </button>
            </div>
          </GlassCard>

          <GlassCard style={{ background: 'rgba(56, 189, 248, 0.05)' }}>
             <h3 className="mb-1">Bag Summary</h3>
             <p className="subtitle">Consolidated Vehicle View:</p>
             <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
               {Object.values(vehicleSummary).length > 0 ? (
                 Object.values(vehicleSummary).map((vGroup, i) => (
                   <div key={i} className="btn-outline" style={{ padding: '1rem', borderRadius: '15px', cursor: 'default' }}>
                     <div className="flex-center gap-1 mb-1" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <Truck size={18} className="text-secondary" />
                        <strong style={{ fontSize: '1rem' }}>{vGroup.vehicle}</strong>
                     </div>
                     <div style={{ display: 'grid', gap: '0.75rem', marginTop: '0.5rem' }}>
                        {vGroup.products.map((pGroup, j) => (
                           <div key={j} className="flex-between" style={{ opacity: 0.9 }}>
                              <div style={{ display: 'flex', flexDirection: 'column' }}>
                                 <span className="text-primary" style={{ fontSize: '0.8rem', fontWeight: 700 }}>{pGroup.type.toUpperCase()}</span>
                                 <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>{pGroup.weight.toFixed(1)} KG</span>
                              </div>
                              <div className="flex-center gap-1">
                                 <ShoppingBag size={12} className="text-accent" />
                                 <span style={{ fontSize: '0.85rem' }}>{pGroup.bags} Bags</span>
                              </div>
                           </div>
                        ))}
                     </div>
                   </div>
                 ))
               ) : (
                 <p className="subtitle" style={{ textAlign: 'center' }}>No vehicles loaded yet.</p>
               )}
             </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default BuyerHome;
