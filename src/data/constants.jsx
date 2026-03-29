import React from 'react';
import { Fish } from 'lucide-react';

export const ROLES = { FARMER: 'farmer', BUYER: 'buyer' };
export const LANGUAGES = { EN: 'english', TE: 'telugu' };
export const STEPS = {
  LANGUAGE: 'language',
  ROLE: 'role',
  AUTH: 'auth',
  DASHBOARD: 'dashboard'
};

export const PRODUCTS = [
  { id: 'balm', name: 'Balm', icon: <Fish size={20} /> },
  { id: 'prawns', name: 'Prawns', icon: <Fish size={20} /> },
  { id: 'crabs', name: 'Crabs', icon: <Fish size={20} /> }
];

export const PRICE_TRENDS = [
  { day: 'Mon', price: 320 },
  { day: 'Tue', price: 340 },
  { day: 'Wed', price: 310 },
  { day: 'Thu', price: 380 },
  { day: 'Fri', price: 350 },
  { day: 'Sat', price: 390 },
  { day: 'Sun', price: 410 },
];

export const TRANSLATIONS = {
  english: {
    select_lang: "Select Language",
    select_role: "Select Your Role",
    continue: "Continue",
    farmer: "Farmer",
    buyer: "Buyer",
    manage: "Manage harvest & data",
    buy: "Buy fish & view stock",
    signin: "Sign In",
    signup: "Sign Up",
    create_account: "Create Account",
    welcome: "Welcome Back!",
    hello: "Hello, Friend!",
    enter_details: "Enter your personal details to use all of site features",
    register_details: "Register with your personal details to use all of site features",
    full_name: "Full Name",
    mobile: "Mobile Number",
    password: "Password",
    farm_name: "Farm Name",
    location: "Location (Village/District)",
    captcha: "Enter Captcha (e.g. 4X29)",
    forgot: "Forgot your password?",
    home: "Home",
    history: "History",
    calc: "Calculator",
    ai: "AI Chatbot",
    predict: "Prediction",
    profile: "Profile",
    logout: "Logout",
    add_weight: "Add Weight",
    undo: "Undo",
    select_stall: "Select Stall",
    send_stall: "Send to Stall",
    total_harvest: "Total Harvest",
    market_tip: "Prices for Prawns are expected to rise by 5% this weekend.",
    vehicle_no: "Enter Vehicle Number",
    select_vehicle: "Select Transport Vehicle",
    farming_type: "Farming Type",
    num_ponds: "Number of Ponds",
    biz_name: "Business Name"
  },
  telugu: {
    select_lang: "భాషను ఎంచుకోండి",
    select_role: "మీ పాత్రను ఎంచుకోండి",
    continue: "కొనసాగించండి",
    farmer: "రైతు",
    buyer: "కొనుగోలుదారు",
    manage: "పంట & డేటాను నిర్వహించండి",
    buy: "చేపలను కొనండి & స్టాక్ చూడండి",
    signin: "లాగిన్",
    signup: "నమోదు",
    create_account: "ఖాతాను సృష్టించండి",
    welcome: "తిరిగి స్వాగతం!",
    hello: "హలో ఫ్రెండ్!",
    enter_details: "సైట్ ఫీచర్‌లను ఉపయోగించడానికి మీ వివరాలను నమోదు చేయండి",
    register_details: "సైట్ ఫీచర్‌లను ఉపయోగించడానికి నమోదు చేసుకోండి",
    full_name: "పూర్తి పేరు",
    mobile: "మొబైల్ సంఖ్య",
    password: "పాస్వర్డ్",
    farm_name: "ఫారం పేరు",
    location: "స్థలం (గ్రామం/జిల్లా)",
    captcha: "క్యాప్చాను నమోదు చేయండి (उदा. 4X29)",
    forgot: "పాస్‌వర్డ్ మరిచిపోయారా?",
    home: "హోమ్",
    history: "చరిత్ర",
    calc: "క్యాలిక్యులేటర్",
    ai: "AI చాట్‌బాట్",
    predict: "అంచనా",
    profile: "ప్రొఫైల్",
    logout: "లాగ్ అవుట్",
    add_weight: "బరువును జోడించండి",
    undo: "వెనక్కి",
    select_stall: "స్టాల్ ఎంచుకోండి",
    send_stall: "స్టాల్‌కు పంపండి",
    total_harvest: "మొత్తం పంట",
    market_tip: "ఈ వారాంతంలో రొయ్యల ధరలు 5% పెరిగే అవకాశం ఉంది.",
    vehicle_no: "వాహనం నంబర్ నమోదు చేయండి",
    select_vehicle: "రవాణా వాహనాన్ని ఎంచుకోండి",
    farming_type: "వ్యవసాయ రకం",
    num_ponds: "చెరువుల సంఖ్య",
    biz_name: "వ్యాపార పేరు"
  }
};
