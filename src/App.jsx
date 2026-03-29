import React, { useState } from 'react';
import {
  User,
  Menu,
  Home,
  Clock,
  Calculator,
  MessageSquare,
  TrendingUp,
  UserCircle,
  Waves,
  LogOut
} from 'lucide-react';

// Data & Constants
import { ROLES, LANGUAGES, STEPS, TRANSLATIONS } from './data/constants';

// Components
import LanguageSelection from './components/LanguageSelection';
import RoleSelection from './components/RoleSelection';
import AuthScreen from './components/AuthScreen';
import FarmerHome from './components/FarmerHome';
import FarmerCalculator from './components/FarmerCalculator';
import AIChatbot from './components/AIChatbot';
import PricePrediction from './components/PricePrediction';
import BuyerHome from './components/BuyerHome';
import HistoryPage from './components/HistoryPage';
import ProfilePage from './components/ProfilePage';

const App = () => {
  const [step, setStep] = useState(STEPS.LANGUAGE);
  const [lang, setLang] = useState(LANGUAGES.EN);
  const [role, setRole] = useState(ROLES.FARMER);
  const [currentView, setCurrentView] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState({
    name: 'Rama Rao',
    mobile: '98480 12345',
    organization: 'Godavari Aqua Farms',
    location: 'Kakinada, AP',
    farmingType: 'Vannamei Prawns',
    ponds: '8 Ponds'
  });

  const t = TRANSLATIONS[lang];

  const handleLanguageNext = (selectedLang) => {
    setLang(selectedLang);
    setStep(STEPS.ROLE);
  };

  const handleRoleNext = (selectedRole) => {
    setRole(selectedRole);
    setStep(STEPS.AUTH);
    if (selectedRole === ROLES.BUYER) {
      setUser({
        name: 'Suresh Kumar',
        mobile: '99080 54321',
        organization: 'SV Total Logistics',
        location: 'Vizag, AP'
      });
    }
  };

  const handleLogin = (loggedUser) => {
    if (loggedUser) setUser(loggedUser);
    setStep(STEPS.DASHBOARD);
  };

  const handleLogout = () => {
    setStep(STEPS.LANGUAGE);
    setRole(ROLES.FARMER);
    setCurrentView('home');
  };

  if (step === STEPS.LANGUAGE) return <LanguageSelection onNext={handleLanguageNext} />;
  if (step === STEPS.ROLE) return <RoleSelection onNext={handleRoleNext} lang={lang} />;
  if (step === STEPS.AUTH) return <AuthScreen role={role} onLogin={handleLogin} lang={lang} />;

  const renderView = () => {
    const commonProps = { lang, role, user, onUpdate: setUser };
    if (role === ROLES.FARMER) {
      switch (currentView) {
        case 'home': return <FarmerHome {...commonProps} />;
        case 'calculator': return <FarmerCalculator lang={lang} />;
        case 'ai': return <AIChatbot lang={lang} />;
        case 'predict': return <PricePrediction lang={lang} />;
        case 'history': return <HistoryPage {...commonProps} />;
        case 'profile': return <ProfilePage {...commonProps} />;
        default: return <FarmerHome {...commonProps} />;
      }
    } else {
      switch (currentView) {
        case 'home': return <BuyerHome {...commonProps} />;
        case 'calculator': return <FarmerCalculator lang={lang} />;
        case 'history': return <HistoryPage {...commonProps} />;
        case 'profile': return <ProfilePage {...commonProps} />;
        default: return <BuyerHome {...commonProps} />;
      }
    }
  };

  const menuItems = role === ROLES.FARMER ? [
    { id: 'home', icon: <Home size={20} />, label: t.home },
    { id: 'history', icon: <Clock size={20} />, label: t.history },
    { id: 'calculator', icon: <Calculator size={20} />, label: t.calc },
    { id: 'ai', icon: <MessageSquare size={20} />, label: t.ai },
    { id: 'predict', icon: <TrendingUp size={20} />, label: t.predict },
    { id: 'profile', icon: <UserCircle size={20} />, label: t.profile },
  ] : [
    { id: 'home', icon: <Home size={20} />, label: t.home },
    { id: 'history', icon: <Clock size={20} />, label: t.history },
    { id: 'calculator', icon: <Calculator size={20} />, label: t.calc },
    { id: 'profile', icon: <UserCircle size={20} />, label: t.profile },
  ];

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon"><Waves size={24} /></div>
            <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>AQUA HUB</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                  onClick={() => setCurrentView(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item logout" onClick={handleLogout}>
            <LogOut size={20} />
            <span className="nav-label">{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="content-header">
          <button className="btn btn-outline" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <Menu size={20} />
          </button>
          
          <div className="flex-center gap-1">
            <div className="btn btn-outline">
              <LogOut size={20} onClick={handleLogout} style={{ cursor: 'pointer' }} />
            </div>
            <div className="btn btn-primary" onClick={() => setCurrentView('profile')} style={{ cursor: 'pointer' }}>
              <User size={20} /> {user.name}
            </div>
          </div>
        </header>
        
        <div className="content-body">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
