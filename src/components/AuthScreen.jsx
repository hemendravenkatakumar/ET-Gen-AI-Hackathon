import React, { useState } from 'react';
import { Facebook, Youtube, Instagram, Smartphone } from 'lucide-react';
import { ROLES, TRANSLATIONS } from '../data/constants';

const AuthScreen = ({ role, onLogin, lang }) => {
  const [isActive, setIsActive] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState(1); // 1: mobile, 2: otp, 3: reset
  const [captchaValue, setCaptchaValue] = useState(Math.floor(1000 + Math.random() * 9000).toString());
  const [formData, setFormData] = useState({ mobile: '', password: '', captcha: '', name: '', loc: '', org: '' });
  const [loading, setLoading] = useState(false);
  const t = TRANSLATIONS[lang];
  const BASE_URL = 'http://localhost:5000/api/auth';

  const handleToggle = () => {
    setIsActive(!isActive);
    setIsForgot(false);
    setCaptchaValue(Math.floor(1000 + Math.random() * 9000).toString());
    setFormData({ mobile: '', password: '', captcha: '', name: '', loc: '', org: '' });
  };

  const handleSigninSubmit = async (e) => {
    e.preventDefault();
    if (formData.captcha !== captchaValue) {
      alert("Invalid CAPCHA code!");
      return;
    }

    setLoading(true);
    try {
        const res = await fetch(`${BASE_URL}/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mobile: formData.mobile, password: formData.password })
        });
        const data = await res.json();
        
        if (data.success) {
            onLogin(data.user);
        } else {
            alert(data.message || "Invalid Credentials!");
        }
    } catch (err) {
        alert("Server connection error! Ensure backend is running at http://localhost:5000");
    } finally {
        setLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.password || !formData.loc) {
      alert("Please fill in all details to register!");
      return;
    }
    
    setLoading(true);
    try {
        const res = await fetch(`${BASE_URL}/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                mobile: formData.mobile, 
                password: formData.password,
                name: formData.name,
                role: role,
                org: formData.org,
                loc: formData.loc
            })
        });
        const data = await res.json();
        
        if (data.success) {
            alert("Registration successful! Logging you in...");
            onLogin(data.user);
        } else {
            alert(data.message || "Registration failed!");
        }
    } catch (err) {
        alert("Server Connection Error!");
    } finally {
        setLoading(false);
    }
  };

  const [resetMobile, setResetMobile] = useState('');
  const [resetOtp, setResetOtp] = useState('');
  const [newPass, setNewPass] = useState('');

  const sendOtpToPhone = async () => {
    if (!resetMobile) return alert("Please enter mobile number!");
    try {
        const res = await fetch('http://127.0.0.1:5000/api/auth/send-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mobile: resetMobile })
        });
        const data = await res.json();
        if (data.success) {
            if (data.otp) alert(`DEMO MODE: OTP sent to your phone is: ${data.otp}`);
            else alert("OTP has been sent to your phone!");
            setForgotStep(2);
        } else {
            alert(data.message || "Failed to send OTP.");
        }
    } catch (err) { alert("Server Error! Make sure backend is running."); }
  };

  const verifyOtpCode = async () => {
    try {
        const res = await fetch('http://127.0.0.1:5000/api/auth/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mobile: resetMobile, otp: resetOtp })
        });
        const data = await res.json();
        if (data.success) {
            setForgotStep(3);
        } else {
            alert(data.message || "Invalid OTP!");
        }
    } catch (err) { alert("Server Error!"); }
  };

  const updateServerPassword = async () => {
    if (!newPass) return alert("Please enter new password!");
    try {
        const res = await fetch('http://127.0.0.1:5000/api/auth/reset-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mobile: resetMobile, newPassword: newPass })
        });
        const data = await res.json();
        if (data.success) {
            alert("Password updated successfully! Logging you in...");
            onLogin(data.user); 
            setIsForgot(false);
            setForgotStep(1);
        } else {
            alert(data.message || "Reset failed.");
        }
    } catch (err) { alert("Server Error!"); }
  };

  return (
    <div className="onboarding-screen">
      <div className={`auth-container ${isActive ? 'active' : ''}`} id="container">
        {isForgot && (
          <div className="form-container sign-in" style={{ zIndex: 100, background: 'rgba(15, 23, 42, 0.98)', opacity: 1, transform: 'none', width: '100%', left: 0 }}>
             <form style={{ padding: '60px', textAlign: 'center', width: '100%' }} onSubmit={(e) => e.preventDefault()}>
                <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Reset Password</h1>
                
                {forgotStep === 1 && (
                  <div style={{ display: 'grid', gap: '1.5rem', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
                    <p className="subtitle">Enter your registered mobile number to receive an <strong>OTP</strong>.</p>
                    <input type="text" placeholder={t.mobile} style={{ margin: 0 }} value={resetMobile} onChange={e => setResetMobile(e.target.value)} />
                    <button type="button" className="btn btn-primary" onClick={sendOtpToPhone}>Send OTP</button>
                    <button type="button" className="btn btn-outline" onClick={() => setIsForgot(false)}>Back to Login</button>
                  </div>
                )}

                {forgotStep === 2 && (
                  <div style={{ display: 'grid', gap: '1.5rem', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
                    <div className="flex-center mb-1"><Smartphone size={48} className="text-secondary" /></div>
                    <p className="subtitle">A 4-digit code has been sent to your phone.</p>
                    <input 
                        type="text" 
                        placeholder="Enter 4-Digit OTP" 
                        maxLength="4" 
                        style={{ margin: 0, textAlign: 'center', letterSpacing: '10px', fontSize: '1.5rem' }} 
                        value={resetOtp}
                        onChange={e => setResetOtp(e.target.value)}
                    />
                    <button type="button" className="btn btn-primary" onClick={verifyOtpCode}>Verify OTP</button>
                    <button type="button" className="btn btn-outline" onClick={sendOtpToPhone}>Resend OTP</button>
                  </div>
                )}

                {forgotStep === 3 && (
                  <div style={{ display: 'grid', gap: '1.5rem', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
                    <p className="subtitle">OTP Verified! Enter your new secure password.</p>
                    <input type="password" placeholder="New Password" style={{ margin: 0 }} value={newPass} onChange={e => setNewPass(e.target.value)} />
                    <input type="password" placeholder="Confirm Password" style={{ margin: 0 }} />
                    <button type="button" className="btn btn-accent" onClick={updateServerPassword}>Update & Login</button>
                  </div>
                )}
             </form>
          </div>
        )}

        <div className="form-container sign-up" style={{ pointerEvents: isActive ? 'auto' : 'none', display: isForgot ? 'none' : 'block' }}>
          <form style={{ padding: '20px 60px', textAlign: 'center' }} onSubmit={handleSignupSubmit}>
            <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: '1.2' }}>{t.create_account}</h1>
            <div className="social-icons" style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <a href="#" className="btn-outline" style={{ padding: '10px', borderRadius: '10px' }}><Facebook size={24} className="text-secondary" /></a>
              <a href="#" className="btn-outline" style={{ padding: '10px', borderRadius: '10px' }}><Youtube size={24} className="text-danger" /></a>
              <a href="#" className="btn-outline" style={{ padding: '10px', borderRadius: '10px' }}><Instagram size={24} className="text-accent" /></a>
            </div>
            
            <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '400px' }}>
              <input type="text" placeholder={t.full_name} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ margin: 0 }} />
              <input type="text" placeholder={t.mobile} value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} style={{ margin: 0 }} />
              <input type="password" placeholder={t.password} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} style={{ margin: 0 }} />
              {role === ROLES.FARMER ? (
                <>
                  <input type="text" placeholder={t.farm_name} value={formData.org} onChange={e => setFormData({...formData, org: e.target.value})} style={{ margin: 0 }} />
                  <input type="text" placeholder={t.location} value={formData.loc} onChange={e => setFormData({...formData, loc: e.target.value})} style={{ margin: 0 }} />
                </>
              ) : (
                <>
                  <input type="text" placeholder={t.biz_name} value={formData.org} onChange={e => setFormData({...formData, org: e.target.value})} style={{ margin: 0 }} />
                  <input type="text" placeholder={t.location} value={formData.loc} onChange={e => setFormData({...formData, loc: e.target.value})} style={{ margin: 0 }} />
                </>
              )}
            </div>
            
            <button type="submit" className="btn btn-primary mt-2" style={{ width: '100%', maxWidth: '400px' }} disabled={loading}>
              {loading ? 'Please wait...' : t.signup}
            </button>
          </form>
        </div>

        <div className="form-container sign-in" style={{ pointerEvents: isActive ? 'none' : 'auto', display: isForgot ? 'none' : 'block' }}>
          <form style={{ padding: '40px 60px', textAlign: 'center' }} onSubmit={handleSigninSubmit}>
            <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>{t.signin}</h1>
            <div className="social-icons" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <a href="#" className="btn-outline" style={{ padding: '10px', borderRadius: '10px' }}><Facebook size={24} className="text-secondary" /></a>
              <a href="#" className="btn-outline" style={{ padding: '10px', borderRadius: '10px' }}><Youtube size={24} className="text-danger" /></a>
              <a href="#" className="btn-outline" style={{ padding: '10px', borderRadius: '10px' }}><Instagram size={24} className="text-accent" /></a>
            </div>
            
            <div style={{ display: 'grid', gap: '1.25rem', width: '100%', maxWidth: '400px' }}>
              <input type="text" placeholder={t.mobile} value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} style={{ margin: 0 }} />
              <input type="password" placeholder={t.password} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} style={{ margin: 0 }} />
              <div className="flex-center gap-1">
                <input 
                    type="text" 
                    placeholder={t.captcha} 
                    style={{ margin: 0, flex: 1 }} 
                    value={formData.captcha} 
                    onChange={e => setFormData({...formData, captcha: e.target.value})} 
                />
                <div 
                    className="btn btn-outline" 
                    style={{ 
                        background: 'linear-gradient(45deg, #eee, #ccc)', 
                        color: '#333', 
                        fontWeight: 900, 
                        letterSpacing: '5px', 
                        width: '100px', 
                        padding: '12px 0',
                        cursor: 'default',
                        boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.2)'
                    }}
                >
                    {captchaValue}
                </div>
              </div>
            </div>
            
            <a href="#" className="subtitle" onClick={(e) => { e.preventDefault(); setIsForgot(true); }} style={{ fontSize: '1rem', marginTop: '1rem', color: 'var(--primary)', cursor: 'pointer' }}>{t.forgot}</a>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', maxWidth: '400px', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Please wait...' : t.signin}
            </button>
          </form>
        </div>

        <div className="toggle-container" style={{ display: isForgot ? 'none' : 'block' }}>
          <div className="toggle">
            <div className="toggle-panel toggle-left">
              <h1>{t.welcome}</h1>
              <p>{t.enter_details}</p>
              <button className="hidden" onClick={handleToggle}>{t.signin}</button>
            </div>
            <div className="toggle-panel toggle-right">
              <h1>{t.hello}</h1>
              <p>{t.register_details}</p>
              <button className="hidden" onClick={handleToggle}>{t.signup}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
