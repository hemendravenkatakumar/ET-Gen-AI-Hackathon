import React, { useState } from 'react';
import { TrendingUp, Calculator } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import GlassCard from './GlassCard';
import { TRANSLATIONS, PRICE_TRENDS } from '../data/constants';

const PREDICTION_ITEMS = {
  fish: [
    { id: 'prawns', name: 'Prawns', data: [310, 330, 320, 350, 340, 380, 410], price: 410, change: '+15' },
    { id: 'balm', name: 'Balm Fish', data: [180, 195, 190, 210, 205, 220, 235], price: 235, change: '+10' },
    { id: 'crabs', name: 'Crabs', data: [510, 530, 520, 550, 580, 610, 650], price: 650, change: '+25' }
  ],
  feed: [
    { id: 'hp', name: 'High-Pro Feed', data: [2200, 2250, 2240, 2300, 2350, 2400, 2450], price: 2450, change: '+50' },
    { id: 'gb', name: 'Growth Booster', data: [1800, 1820, 1810, 1850, 1870, 1900, 1950], price: 1950, change: '+30' },
    { id: 'mn', name: 'Maintenance', data: [1500, 1510, 1505, 1520, 1530, 1550, 1580], price: 1580, change: '+15' }
  ]
};

const PricePrediction = ({ lang }) => {
  const [activeTab, setActiveTab] = useState('fish');
  const [selectedId, setSelectedId] = useState('prawns');
  const t = TRANSLATIONS[lang];

  const currentItems = PREDICTION_ITEMS[activeTab];
  const selectedItem = currentItems.find(i => i.id === selectedId) || currentItems[0];

  const chartData = selectedItem.data.map((p, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    price: p
  }));

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedId(PREDICTION_ITEMS[tab][0].id);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-2">
        <h1 className="title">Market Predictions</h1>
        <div className="glass-card flex-center" style={{ padding: '4px', borderRadius: '15px' }}>
          <button 
            className={`btn ${activeTab === 'fish' ? 'btn-primary' : ''}`} 
            style={{ borderRadius: '12px', padding: '8px 20px', border: 'none' }}
            onClick={() => handleTabChange('fish')}
          >
            Fish Prices
          </button>
          <button 
            className={`btn ${activeTab === 'feed' ? 'btn-primary' : ''}`} 
            style={{ borderRadius: '12px', padding: '8px 20px', border: 'none' }}
            onClick={() => handleTabChange('feed')}
          >
            Feed Prices
          </button>
        </div>
      </div>

      <div className="glass-card mb-2" style={{ padding: '0.75rem' }}>
        <div className="flex-center gap-1" style={{ justifyContent: 'flex-start' }}>
          {currentItems.map(item => (
            <button 
              key={item.id}
              className={`btn ${selectedId === item.id ? 'btn-secondary' : 'btn-outline'}`}
              onClick={() => setSelectedId(item.id)}
              style={{ minWidth: '150px' }}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem' }}>
        <GlassCard style={{ height: '520px', padding: '2rem' }}>
          <div className="flex-between mb-2">
            <div>
              <h3>{selectedItem.name} - Price Trend</h3>
              <p className="subtitle">Historical data vs 7-day forecast</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="text-secondary" style={{ fontSize: '0.8rem', fontWeight: 600 }}>PREDICTED GROWTH</span>
              <h3 className="text-secondary">{selectedItem.change}% Expected</h3>
            </div>
          </div>
          
          <div style={{ height: '380px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={activeTab === 'fish' ? '#0ea5e9' : '#10b981'} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={activeTab === 'fish' ? '#0ea5e9' : '#10b981'} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#0f172a', border: '1px solid var(--glass-border)', borderRadius: '12px' }}
                  itemStyle={{ color: activeTab === 'fish' ? '#38bdf8' : '#34d399' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke={activeTab === 'fish' ? '#0ea5e9' : '#10b981'} 
                  fillOpacity={1} 
                  fill="url(#colorWave)" 
                  strokeWidth={4} 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <div style={{ display: 'grid', gridTemplateRows: 'repeat(3, auto)', gap: '1.5rem' }}>
          <GlassCard style={{ borderColor: 'var(--secondary)', borderLeft: '5px solid var(--secondary)' }}>
            <h4 className="text-secondary">Predicted Peak (Sun)</h4>
            <h2 style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>
              ₹ {selectedItem.price.toLocaleString()} 
              <TrendingUp size={24} style={{ marginLeft: '10px' }} />
            </h2>
            <p className="subtitle" style={{ fontSize: '0.85rem' }}>Calculated using AI market analysis</p>
          </GlassCard>

          <GlassCard>
            <h4>Analysis Factors</h4>
            <div style={{ marginTop: '1.5rem', display: 'grid', gap: '1.25rem' }}>
              <div className="flex-between">
                <span className="subtitle">Market Volume</span>
                <span className="btn" style={{ padding: '4px 12px', background: '#22c55e33', color: '#22c55e', fontSize: '0.75rem' }}>STABLE</span>
              </div>
              <div className="flex-between">
                <span className="subtitle">Harvest Season</span>
                <span className="btn" style={{ padding: '4px 12px', background: '#38bdf833', color: '#38bdf8', fontSize: '0.75rem' }}>PEAK</span>
              </div>
              <div className="flex-between">
                <span className="subtitle">Export Demand</span>
                <span className="btn" style={{ padding: '4px 12px', background: '#eab30833', color: '#eab308', fontSize: '0.75rem' }}>RISING</span>
              </div>
            </div>
          </GlassCard>

          <div className="btn-primary" style={{ padding: '1.5rem', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Calculator size={24} />
              <h4>Plan your harvest</h4>
              <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>AI suggests harvesting Balm fish between Sat-Sun for maximum profit.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricePrediction;
