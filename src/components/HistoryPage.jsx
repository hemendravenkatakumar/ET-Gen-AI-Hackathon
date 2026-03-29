import React, { useState } from 'react';
import { Clock, TrendingUp, Fish, RotateCcw, Globe } from 'lucide-react';
import GlassCard from './GlassCard';
import { ROLES, TRANSLATIONS } from '../data/constants';

const MOCK_DAILY_HISTORY = {
  '2024-03-28': [
    { type: 'Prawns', weight: 450.5, bags: 22, price: 360, vehicle: 'AP05-TY-1234' },
    { type: 'Balm', weight: 185.0, bags: 9, price: 420, vehicle: 'TS09-XY-5678' },
    { type: 'Crabs', weight: 120.2, bags: 6, price: 550, vehicle: 'AP05-TY-1234' },
  ],
  '2024-03-27': [
    { type: 'Prawns', weight: 310.0, bags: 15, price: 340, vehicle: 'AP05-TY-1234' },
    { type: 'Balm', weight: 160.5, bags: 8, price: 410, vehicle: 'TS09-XY-5678' },
  ],
  '2024-03-26': [
    { type: 'Prawns', weight: 512.2, bags: 26, price: 355, vehicle: 'AP05-TY-1234' },
    { type: 'Crabs', weight: 95.5, bags: 5, price: 540, vehicle: 'TS09-XY-5678' },
  ]
};

const HistoryPage = ({ lang, role, user }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedVehicle, setSelectedVehicle] = useState('All');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const t = TRANSLATIONS[lang];
  
  // 1. Fetch History
  React.useEffect(() => {
    fetchHistory();
  }, [user._id]);

  const fetchHistory = async () => {
    if (!user?._id) return;
    try {
      setLoading(true);
      const res = await fetch(`http://127.0.0.1:5000/api/harvest/${user._id}`);
      const data = await res.json();
      if (data.success) {
        setHistory(data.history);
      }
    } catch (err) {
      console.error("Fetch History Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 2. Filter data by date and vehicle
  const dailyData = history.filter(item => {
    const itemDate = new Date(item.date).toISOString().split('T')[0];
    const dateMatch = itemDate === selectedDate;
    const vehicleMatch = selectedVehicle === 'All' || item.vehicle === selectedVehicle;
    return dateMatch && vehicleMatch;
  }).map(item => ({
      ...item,
      // Mocking price for report as it's not in DB schema yet
      price: item.product === 'Prawns' ? 360 : (item.product === 'Balm' ? 420 : 550) 
  }));
  
  const uniqueVehicles = ['All', ...new Set(history.filter(item => {
      const itemDate = new Date(item.date).toISOString().split('T')[0];
      return itemDate === selectedDate;
  }).map(d => d.vehicle))];

  const totalWeight = dailyData.reduce((acc, curr) => acc + curr.weight, 0);
  const totalBags = dailyData.reduce((acc, curr) => acc + (curr.bags || 1), 0);
  const totalCost = dailyData.reduce((acc, curr) => acc + (curr.weight * (curr.price || 400)), 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in no-print">
      <div className="flex-between mb-1">
        <h1 className="title">{t.history}</h1>
        <div className="btn btn-outline">
          <Clock size={20} /> Daily Records
        </div>
      </div>

      <GlassCard className="mb-2" style={{ padding: '1.5rem' }}>
        <div className="flex-between">
          <div className="flex-center gap-1">
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <label className="subtitle" style={{ marginBottom: 0 }}>Select Report Date</label>
              <input 
                type="date" 
                className="btn btn-outline" 
                style={{ width: '220px', textAlign: 'left', padding: '12px' }}
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedVehicle('All');
                }}
              />
            </div>
            {role === ROLES.BUYER && (
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <label className="subtitle" style={{ marginBottom: 0 }}>Select Vehicle</label>
                <select 
                  className="btn btn-outline" 
                  style={{ width: '220px', textAlign: 'left', padding: '12px', appearance: 'auto' }}
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                >
                  {uniqueVehicles.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            )}
          </div>
          <button className="btn btn-secondary" onClick={handlePrint}>
            <TrendingUp size={20} /> Generate Report
          </button>
        </div>
      </GlassCard>

      {loading ? (
        <GlassCard style={{ textAlign: 'center', padding: '5rem' }}>
          <RotateCcw size={64} className="animate-spin text-primary mb-1" />
          <h3>Loading Harvest Records...</h3>
        </GlassCard>
      ) : dailyData.length > 0 ? (
        <div className="print-area">
          <GlassCard style={{ padding: '2rem' }}>
            <div className="flex-between mb-2">
              <div>
                <h2 style={{ color: 'var(--primary)' }}>Vehicle Harvest Report</h2>
                <div className="flex-center gap-1" style={{ justifyContent: 'flex-start', marginTop: '4px' }}>
                    <p className="subtitle" style={{ marginBottom: 0 }}>Date: {selectedDate}</p>
                    {role === ROLES.BUYER && <p className="subtitle" style={{ marginBottom: 0 }}>| Vehicle: <strong>{selectedVehicle}</strong></p>}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <h4 style={{ margin: 0 }}>Total Value</h4>
                <h2 className="text-secondary" style={{ fontSize: '2rem' }}>₹ {totalCost.toLocaleString()}</h2>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--text-secondary)', borderBottom: '1px solid var(--glass-border)' }}>
                  <th style={{ padding: '1rem' }}>Fish Type</th>
                  <th style={{ padding: '1rem' }}>Total Weight</th>
                  <th style={{ padding: '1rem' }}>Total Bags</th>
                  {role === ROLES.BUYER && selectedVehicle === 'All' && <th style={{ padding: '1rem' }}>Vehicle</th>}
                  <th style={{ padding: '1rem' }}>Price/KG</th>
                  <th style={{ padding: '1rem' }}>Total Cost</th>
                </tr>
              </thead>
              <tbody>
                {dailyData.map((row, i) => (
                  <tr key={row._id || i} className="btn-outline" style={{ cursor: 'default' }}>
                    <td style={{ padding: '1rem' }}>
                      <div className="flex-center gap-1" style={{ justifyContent: 'flex-start' }}>
                        <Fish size={18} className="text-primary" />
                        <strong>{row.product}</strong>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>{row.weight} KG</td>
                    <td style={{ padding: '1rem' }} className="text-accent">{row.bags || 1} Bags</td>
                    {role === ROLES.BUYER && selectedVehicle === 'All' && (
                        <td style={{ padding: '1rem' }}>
                            <span className="text-secondary" style={{ fontSize: '0.85rem', fontWeight: 600 }}>{row.vehicle}</span>
                        </td>
                    )}
                    <td style={{ padding: '1rem' }}>₹ {row.price}</td>
                    <td style={{ padding: '1rem' }} className="text-secondary">₹ {(row.weight * row.price).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '2px dashed var(--glass-border)', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              <div className="btn-outline" style={{ padding: '1.5rem', borderRadius: '15px', textAlign: 'center' }}>
                <p className="subtitle" style={{ marginBottom: '0.5rem' }}>Combined Weight</p>
                <h3 className="text-primary">{totalWeight.toFixed(1)} KG</h3>
              </div>
              <div className="btn-outline" style={{ padding: '1.5rem', borderRadius: '15px', textAlign: 'center' }}>
                <p className="subtitle" style={{ marginBottom: '0.5rem' }}>Total Bag Volume</p>
                <h3 className="text-accent">{totalBags} Bags</h3>
              </div>
              <div className="btn-primary" style={{ padding: '1.5rem', borderRadius: '15px', textAlign: 'center' }}>
                <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>Grand Total Amount</p>
                <h3>₹ {totalCost.toLocaleString()}</h3>
              </div>
            </div>

            <div className="mt-2 flex-center" style={{ gap: '1rem' }}>
               <button className="btn btn-outline" style={{ width: '100%', maxWidth: '300px' }} onClick={handlePrint}>
                 <RotateCcw size={20} /> Print Report
               </button>
               <button className="btn btn-primary" style={{ width: '100%', maxWidth: '300px' }} onClick={handlePrint}>
                 <Globe size={20} /> Download PDF
               </button>
            </div>
          </GlassCard>
        </div>
      ) : (
        <GlassCard style={{ textAlign: 'center', padding: '5rem' }}>
          <Clock size={64} className="text-secondary mb-1" />
          <h3>No records found for this criteria.</h3>
          <p className="subtitle">Please check the date or vehicle selection above.</p>
        </GlassCard>
      )}
    </div>
  );
};

export default HistoryPage;
