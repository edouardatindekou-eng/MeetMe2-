import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MOCK_USERS = [
  { id: 1, name: "Sophia M.", age: 26, city: "Miami", state: "FL", bio: "Beach lover 🌊 Coffee addict. Looking for something real.", photos: ["https://randomuser.me/api/portraits/women/1.jpg","https://randomuser.me/api/portraits/women/11.jpg","https://randomuser.me/api/portraits/women/21.jpg","https://randomuser.me/api/portraits/women/31.jpg"], premium: true, online: true, verified: true, liked: false },
  { id: 2, name: "Ava R.", age: 29, city: "Los Angeles", state: "CA", bio: "Yoga instructor & food blogger. Let's explore the city together 🌴", photos: ["https://randomuser.me/api/portraits/women/2.jpg","https://randomuser.me/api/portraits/women/12.jpg","https://randomuser.me/api/portraits/women/22.jpg"], premium: false, online: true, verified: false, liked: false },
  { id: 3, name: "Isabella T.", age: 24, city: "New York", state: "NY", bio: "Art gallery curator. Museum dates and late night talks 🎨", photos: ["https://randomuser.me/api/portraits/women/3.jpg","https://randomuser.me/api/portraits/women/13.jpg","https://randomuser.me/api/portraits/women/23.jpg","https://randomuser.me/api/portraits/women/33.jpg"], premium: true, online: false, verified: true, liked: false },
  { id: 4, name: "Mia J.", age: 31, city: "Austin", state: "TX", bio: "Software engineer by day, live music fan by night 🎸", photos: ["https://randomuser.me/api/portraits/women/4.jpg","https://randomuser.me/api/portraits/women/14.jpg"], premium: false, online: true, verified: false, liked: false },
  { id: 5, name: "Charlotte B.", age: 27, city: "Chicago", state: "IL", bio: "Foodie & travel junkie. 32 countries and counting ✈️", photos: ["https://randomuser.me/api/portraits/women/5.jpg","https://randomuser.me/api/portraits/women/15.jpg","https://randomuser.me/api/portraits/women/25.jpg"], premium: true, online: false, verified: true, liked: false },
  { id: 6, name: "Amelia K.", age: 23, city: "Seattle", state: "WA", bio: "Barista & aspiring novelist. Rainy days are my thing ☕", photos: ["https://randomuser.me/api/portraits/women/6.jpg","https://randomuser.me/api/portraits/women/16.jpg","https://randomuser.me/api/portraits/women/26.jpg","https://randomuser.me/api/portraits/women/36.jpg"], premium: false, online: true, verified: false, liked: false },
  { id: 7, name: "Harper L.", age: 28, city: "Denver", state: "CO", bio: "Hiking obsessed 🏔️ Craft beer enthusiast. Dog mom.", photos: ["https://randomuser.me/api/portraits/women/7.jpg","https://randomuser.me/api/portraits/women/17.jpg"], premium: true, online: true, verified: true, liked: false },
  { id: 8, name: "Evelyn N.", age: 25, city: "Nashville", state: "TN", bio: "Country music & brunch dates. Southern charm all the way 🌸", photos: ["https://randomuser.me/api/portraits/women/8.jpg","https://randomuser.me/api/portraits/women/18.jpg","https://randomuser.me/api/portraits/women/28.jpg"], premium: false, online: false, verified: false, liked: false },
];

const MOCK_LIKED_ME = [
  { id: 9, name: "Lily P.", age: 27, city: "Boston", state: "MA", photos: ["https://randomuser.me/api/portraits/women/9.jpg"], premium: false, online: true },
  { id: 10, name: "Grace F.", age: 24, city: "Phoenix", state: "AZ", photos: ["https://randomuser.me/api/portraits/women/10.jpg"], premium: true, online: false },
  { id: 11, name: "Chloe D.", age: 30, city: "Portland", state: "OR", photos: ["https://randomuser.me/api/portraits/women/19.jpg"], premium: false, online: true },
  { id: 12, name: "Zoey H.", age: 26, city: "San Diego", state: "CA", photos: ["https://randomuser.me/api/portraits/women/20.jpg"], premium: true, online: true },
];

const INITIAL_MESSAGES = {
  1: [
    { from: "them", text: "Hey! 👋 Saw we matched, how's your day going?", time: "2:30 PM" },
    { from: "me", text: "Hey Sophia! Going great, thanks for reaching out 😊", time: "2:35 PM" },
    { from: "them", text: "So what do you like to do for fun in Miami?", time: "2:36 PM" },
  ],
  3: [
    { from: "them", text: "Love your profile! Are you into art too?", time: "Yesterday" },
  ],
  5: [
    { from: "me", text: "Chicago is amazing! Any restaurant recommendations?", time: "Mon" },
    { from: "them", text: "Oh yes! You have to try Girl & the Goat 🍽️", time: "Mon" },
  ],
};

const US_STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];

// ─── CSS STYLES ───────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --flame: #FF3C5F;
    --flame-dark: #D62B4B;
    --flame-light: #FF6B87;
    --gold: #FFB347;
    --gold-dark: #E8962A;
    --coal: #1A1A2E;
    --ink: #16213E;
    --slate: #0F3460;
    --smoke: #E8ECF0;
    --white: #FFFFFF;
    --gray-100: #F8F9FC;
    --gray-200: #EEF0F5;
    --gray-400: #9BA3B2;
    --gray-600: #5A6375;
    --success: #22C55E;
    --shadow-sm: 0 2px 8px rgba(0,0,0,0.08);
    --shadow-md: 0 4px 20px rgba(0,0,0,0.12);
    --shadow-lg: 0 12px 40px rgba(0,0,0,0.18);
    --shadow-flame: 0 8px 30px rgba(255,60,95,0.35);
    --radius: 16px;
    --radius-sm: 10px;
    --radius-full: 9999px;
    font-family: 'DM Sans', sans-serif;
  }

  body { background: var(--gray-100); color: var(--coal); -webkit-font-smoothing: antialiased; }

  /* ── NAVBAR ── */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    background: rgba(255,255,255,0.96);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(0,0,0,0.06);
    height: 64px;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 24px;
    box-shadow: var(--shadow-sm);
  }
  .navbar-logo {
    display: flex; align-items: center; gap: 10px; cursor: pointer;
    text-decoration: none;
  }
  .logo-icon {
    width: 36px; height: 36px; border-radius: 10px;
    background: linear-gradient(135deg, var(--flame), var(--gold));
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; box-shadow: var(--shadow-flame);
  }
  .logo-text {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 800;
    background: linear-gradient(135deg, var(--flame), var(--gold));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -0.5px;
  }
  .navbar-links {
    display: flex; align-items: center; gap: 4px;
  }
  .nav-link {
    display: flex; flex-direction: column; align-items: center; gap: 2px;
    padding: 8px 12px; border-radius: var(--radius-sm); cursor: pointer;
    color: var(--gray-600); font-size: 12px; font-weight: 500;
    border: none; background: none; transition: all 0.2s;
    position: relative;
  }
  .nav-link:hover { background: var(--gray-100); color: var(--coal); }
  .nav-link.active { color: var(--flame); }
  .nav-link.active::after {
    content: ''; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);
    width: 4px; height: 4px; border-radius: 50%; background: var(--flame);
  }
  .nav-icon { font-size: 20px; }
  .nav-badge {
    position: absolute; top: 4px; right: 8px;
    background: var(--flame); color: white;
    font-size: 10px; font-weight: 700;
    width: 16px; height: 16px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    border: 2px solid white;
  }
  .navbar-right { display: flex; align-items: center; gap: 10px; }
  .btn-premium {
    background: linear-gradient(135deg, var(--gold), var(--gold-dark));
    color: white; border: none; border-radius: var(--radius-full);
    padding: 8px 18px; font-size: 13px; font-weight: 700;
    cursor: pointer; transition: all 0.2s; white-space: nowrap;
    box-shadow: 0 4px 15px rgba(255,179,71,0.4);
    display: flex; align-items: center; gap: 6px;
  }
  .btn-premium:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(255,179,71,0.5); }
  .online-dot {
    width: 8px; height: 8px; border-radius: 50%; background: var(--success);
    box-shadow: 0 0 0 2px white;
    display: inline-block;
  }
  .online-count { font-size: 12px; color: var(--gray-600); font-weight: 500; }

  /* ── BUTTONS ── */
  .btn {
    border: none; border-radius: var(--radius-full); cursor: pointer;
    font-weight: 600; transition: all 0.2s; display: inline-flex;
    align-items: center; justify-content: center; gap: 8px;
  }
  .btn-primary {
    background: linear-gradient(135deg, var(--flame), var(--flame-dark));
    color: white; padding: 12px 28px; font-size: 15px;
    box-shadow: var(--shadow-flame);
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 35px rgba(255,60,95,0.45); }
  .btn-outline {
    background: transparent; color: var(--flame);
    border: 2px solid var(--flame); padding: 10px 24px; font-size: 15px;
  }
  .btn-outline:hover { background: var(--flame); color: white; }
  .btn-ghost {
    background: var(--gray-200); color: var(--gray-600);
    padding: 10px 20px; font-size: 14px;
  }
  .btn-ghost:hover { background: var(--smoke); color: var(--coal); }
  .btn-sm { padding: 7px 16px; font-size: 13px; }
  .btn-icon {
    background: white; border: 1px solid var(--gray-200);
    border-radius: 50%; width: 52px; height: 52px; font-size: 22px;
    box-shadow: var(--shadow-md); cursor: pointer; transition: all 0.2s;
    display: flex; align-items: center; justify-content: center;
  }
  .btn-icon:hover { transform: scale(1.08); }
  .btn-icon.like { color: var(--flame); }
  .btn-icon.like:hover { background: var(--flame); color: white; box-shadow: var(--shadow-flame); }
  .btn-icon.skip { color: var(--gray-400); }
  .btn-icon.skip:hover { background: var(--gray-200); }

  /* ── LAYOUT ── */
  .page-wrapper { padding-top: 64px; min-height: 100vh; }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }

  /* ── HOME PAGE ── */
  .hero {
    min-height: calc(100vh - 64px);
    background: linear-gradient(160deg, #FFF5F7 0%, #FFF8F0 50%, #F0F8FF 100%);
    display: flex; align-items: center; position: relative; overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 70% 50%, rgba(255,60,95,0.08) 0%, transparent 60%),
                radial-gradient(ellipse at 20% 80%, rgba(255,179,71,0.06) 0%, transparent 50%);
  }
  .hero-content {
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px;
    align-items: center; position: relative; z-index: 1; padding: 60px 0;
  }
  .hero-tag {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,60,95,0.1); border-radius: var(--radius-full);
    padding: 6px 14px; font-size: 13px; font-weight: 600; color: var(--flame);
    margin-bottom: 20px;
  }
  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(40px, 5vw, 64px); font-weight: 800;
    line-height: 1.1; letter-spacing: -1px; color: var(--coal);
    margin-bottom: 20px;
  }
  .hero-title span {
    background: linear-gradient(135deg, var(--flame), var(--gold));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .hero-sub { font-size: 18px; color: var(--gray-600); line-height: 1.7; margin-bottom: 36px; }
  .hero-cta { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 40px; }
  .hero-stats {
    display: flex; gap: 32px;
  }
  .stat { display: flex; flex-direction: column; }
  .stat-val { font-size: 22px; font-weight: 700; color: var(--coal); }
  .stat-label { font-size: 12px; color: var(--gray-400); font-weight: 500; }
  .hero-visual {
    display: flex; justify-content: center; align-items: center;
    position: relative; height: 520px;
  }
  .hero-card-stack {
    position: relative; width: 300px; height: 420px;
  }
  .hero-card {
    position: absolute; border-radius: 24px; overflow: hidden;
    box-shadow: var(--shadow-lg); transition: all 0.4s;
  }
  .hero-card-main {
    width: 280px; height: 380px; top: 20px; left: 10px; z-index: 3;
  }
  .hero-card-back {
    width: 250px; height: 340px; top: 10px; left: 40px; z-index: 2;
    transform: rotate(6deg);
  }
  .hero-card-far {
    width: 220px; height: 300px; top: 0; left: 60px; z-index: 1;
    transform: rotate(12deg);
  }
  .hero-card img { width: 100%; height: 100%; object-fit: cover; }
  .card-overlay {
    position: absolute; bottom: 0; left: 0; right: 0;
    background: linear-gradient(transparent, rgba(0,0,0,0.75));
    padding: 24px 16px 16px; color: white;
  }
  .card-name { font-size: 20px; font-weight: 700; }
  .card-city { font-size: 13px; opacity: 0.85; }
  .floating-badge {
    position: absolute; background: white; border-radius: var(--radius-sm);
    padding: 8px 14px; box-shadow: var(--shadow-md); font-size: 13px; font-weight: 600;
    display: flex; align-items: center; gap: 6px; animation: float 3s ease-in-out infinite;
  }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  .floating-match { top: 60px; right: -20px; color: var(--flame); animation-delay: 0s; }
  .floating-like { bottom: 80px; right: -30px; color: var(--gold); animation-delay: 1.5s; }

  /* ── DISCOVERY ── */
  .discovery-page { padding: 30px 0 80px; min-height: calc(100vh - 64px); }
  .discover-header { text-align: center; margin-bottom: 30px; }
  .discover-header h1 {
    font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 800;
    color: var(--coal); margin-bottom: 8px;
  }
  .filters-bar {
    display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
    justify-content: center; margin-bottom: 32px;
  }
  .filter-select {
    padding: 9px 16px; border-radius: var(--radius-full);
    border: 1.5px solid var(--gray-200); background: white;
    font-size: 14px; font-weight: 500; color: var(--coal); cursor: pointer;
    appearance: none; outline: none;
    box-shadow: var(--shadow-sm); transition: border 0.2s;
  }
  .filter-select:focus { border-color: var(--flame); }
  .cards-stack {
    display: flex; justify-content: center; align-items: center;
    position: relative; height: 520px; margin-bottom: 24px;
  }
  .profile-card {
    position: absolute; width: 340px; border-radius: 24px; overflow: hidden;
    background: white; box-shadow: var(--shadow-lg);
    transition: transform 0.3s, opacity 0.3s;
    cursor: grab;
    user-select: none;
  }
  .profile-card:active { cursor: grabbing; }
  .profile-card.swiping-right { transform: translateX(120%) rotate(15deg); opacity: 0; }
  .profile-card.swiping-left { transform: translateX(-120%) rotate(-15deg); opacity: 0; }
  .profile-card-behind {
    transform: scale(0.94) translateY(16px); z-index: 1; opacity: 0.7;
  }
  .profile-card-front { z-index: 2; }
  .photo-slider { position: relative; height: 380px; overflow: hidden; }
  .photo-slider img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .photo-dots {
    position: absolute; top: 10px; left: 0; right: 0;
    display: flex; justify-content: center; gap: 4px;
  }
  .photo-dot {
    height: 3px; border-radius: 2px; background: rgba(255,255,255,0.5);
    transition: all 0.2s; flex: 1; max-width: 40px;
  }
  .photo-dot.active { background: white; }
  .photo-nav {
    position: absolute; top: 0; bottom: 0; width: 40%; cursor: pointer;
    display: flex; align-items: center; padding: 0 12px;
  }
  .photo-nav-left { left: 0; justify-content: flex-start; }
  .photo-nav-right { right: 0; justify-content: flex-end; }
  .card-info { padding: 18px 20px; }
  .card-info-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
  .card-info-name { font-size: 22px; font-weight: 700; color: var(--coal); }
  .card-info-age { font-size: 18px; font-weight: 500; color: var(--gray-600); }
  .card-info-loc { font-size: 13px; color: var(--gray-400); margin-bottom: 8px; }
  .card-info-bio { font-size: 14px; color: var(--gray-600); line-height: 1.5; }
  .premium-badge {
    display: inline-flex; align-items: center; gap: 4px;
    background: linear-gradient(135deg, var(--gold), var(--gold-dark));
    color: white; border-radius: var(--radius-full);
    padding: 3px 10px; font-size: 11px; font-weight: 700;
    margin-bottom: 8px;
  }
  .card-actions {
    display: flex; justify-content: center; gap: 20px; align-items: center;
    padding: 0 0 20px;
  }
  .btn-icon-lg {
    width: 64px; height: 64px; border-radius: 50%; border: none;
    display: flex; align-items: center; justify-content: center;
    font-size: 26px; cursor: pointer; transition: all 0.2s;
    box-shadow: var(--shadow-md);
  }
  .btn-skip { background: white; color: var(--gray-400); }
  .btn-skip:hover { background: var(--gray-100); transform: scale(1.1); }
  .btn-like { background: linear-gradient(135deg, var(--flame), var(--flame-dark)); color: white; box-shadow: var(--shadow-flame); }
  .btn-like:hover { transform: scale(1.12); box-shadow: 0 12px 35px rgba(255,60,95,0.5); }
  .btn-msg-card { background: white; color: var(--slate); border: 1px solid var(--gray-200); }
  .btn-msg-card:hover { background: var(--gray-100); }
  .likes-counter {
    text-align: center; font-size: 14px; color: var(--gray-600);
    background: white; border-radius: var(--radius-full);
    padding: 8px 20px; display: inline-flex; align-items: center; gap: 6px;
    box-shadow: var(--shadow-sm);
  }

  /* ── PROFILE GRID ── */
  .profiles-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; }
  .profile-grid-card {
    background: white; border-radius: var(--radius); overflow: hidden;
    box-shadow: var(--shadow-sm); transition: all 0.2s; cursor: pointer;
  }
  .profile-grid-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
  .profile-grid-img { width: 100%; height: 220px; object-fit: cover; }
  .profile-grid-body { padding: 16px; }
  .profile-grid-name { font-size: 16px; font-weight: 700; color: var(--coal); margin-bottom: 2px; }
  .profile-grid-loc { font-size: 13px; color: var(--gray-400); margin-bottom: 10px; }
  .profile-grid-actions { display: flex; gap: 8px; }

  /* ── MATCHES ── */
  .matches-page { padding: 30px 0 80px; }
  .section-title {
    font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 800;
    color: var(--coal); margin-bottom: 6px;
  }
  .section-sub { font-size: 15px; color: var(--gray-400); margin-bottom: 28px; }
  .matches-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
  .match-card {
    background: white; border-radius: var(--radius); overflow: hidden;
    box-shadow: var(--shadow-sm); transition: all 0.2s; cursor: pointer; position: relative;
  }
  .match-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
  .match-img { width: 100%; height: 200px; object-fit: cover; }
  .match-info { padding: 12px; }
  .match-name { font-size: 15px; font-weight: 700; color: var(--coal); }
  .match-city { font-size: 12px; color: var(--gray-400); }
  .match-online {
    position: absolute; top: 10px; right: 10px;
    width: 12px; height: 12px; border-radius: 50%; background: var(--success);
    border: 2px solid white;
  }
  .who-liked-section { margin-top: 48px; }
  .liked-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 16px; }
  .liked-card { position: relative; border-radius: var(--radius-sm); overflow: hidden; cursor: pointer; }
  .liked-card img { width: 100%; height: 180px; object-fit: cover; }
  .liked-blurred img { filter: blur(14px); }
  .liked-overlay {
    position: absolute; inset: 0; background: rgba(0,0,0,0.3);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 10px;
  }
  .liked-overlay-text { color: white; font-size: 13px; font-weight: 600; text-align: center; padding: 0 12px; }

  /* ── CHAT ── */
  .chat-layout {
    display: grid; grid-template-columns: 340px 1fr;
    height: calc(100vh - 64px); overflow: hidden;
  }
  .chat-sidebar {
    background: white; border-right: 1px solid var(--gray-200);
    display: flex; flex-direction: column; overflow: hidden;
  }
  .chat-sidebar-header { padding: 20px; border-bottom: 1px solid var(--gray-200); }
  .chat-sidebar-title { font-size: 20px; font-weight: 700; color: var(--coal); margin-bottom: 12px; }
  .chat-search {
    width: 100%; padding: 9px 14px; border-radius: var(--radius-full);
    border: 1.5px solid var(--gray-200); background: var(--gray-100);
    font-size: 14px; outline: none;
  }
  .chat-search:focus { border-color: var(--flame); }
  .conversations-list { flex: 1; overflow-y: auto; }
  .convo-item {
    display: flex; align-items: center; gap: 12px;
    padding: 14px 20px; cursor: pointer; transition: background 0.15s;
    position: relative;
  }
  .convo-item:hover { background: var(--gray-100); }
  .convo-item.active { background: rgba(255,60,95,0.06); }
  .convo-avatar {
    width: 48px; height: 48px; border-radius: 50%;
    object-fit: cover; flex-shrink: 0; position: relative;
  }
  .convo-avatar-wrap { position: relative; flex-shrink: 0; }
  .convo-online {
    position: absolute; bottom: 1px; right: 1px;
    width: 11px; height: 11px; border-radius: 50%; background: var(--success);
    border: 2px solid white;
  }
  .convo-meta { flex: 1; min-width: 0; }
  .convo-name { font-size: 14px; font-weight: 600; color: var(--coal); margin-bottom: 2px; }
  .convo-preview { font-size: 13px; color: var(--gray-400); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .convo-time { font-size: 11px; color: var(--gray-400); white-space: nowrap; }
  .chat-main {
    display: flex; flex-direction: column; background: var(--gray-100);
  }
  .chat-header {
    background: white; border-bottom: 1px solid var(--gray-200);
    padding: 14px 24px; display: flex; align-items: center; gap: 14px;
  }
  .chat-header-name { font-size: 17px; font-weight: 700; color: var(--coal); }
  .chat-header-status { font-size: 13px; color: var(--success); }
  .chat-messages { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 12px; }
  .msg {
    max-width: 68%; display: flex; flex-direction: column;
  }
  .msg-me { align-self: flex-end; align-items: flex-end; }
  .msg-them { align-self: flex-start; align-items: flex-start; }
  .msg-bubble {
    padding: 11px 16px; border-radius: 18px;
    font-size: 15px; line-height: 1.5; word-break: break-word;
  }
  .msg-me .msg-bubble {
    background: linear-gradient(135deg, var(--flame), var(--flame-dark));
    color: white; border-bottom-right-radius: 4px;
  }
  .msg-them .msg-bubble {
    background: white; color: var(--coal);
    box-shadow: var(--shadow-sm); border-bottom-left-radius: 4px;
  }
  .msg-time { font-size: 11px; color: var(--gray-400); margin-top: 3px; }
  .chat-input-bar {
    background: white; border-top: 1px solid var(--gray-200);
    padding: 14px 20px; display: flex; align-items: center; gap: 12px;
  }
  .chat-input {
    flex: 1; padding: 11px 18px; border-radius: var(--radius-full);
    border: 1.5px solid var(--gray-200); font-size: 15px; outline: none;
    background: var(--gray-100); transition: border 0.2s;
  }
  .chat-input:focus { border-color: var(--flame); background: white; }
  .btn-send {
    width: 44px; height: 44px; border-radius: 50%;
    background: linear-gradient(135deg, var(--flame), var(--flame-dark));
    color: white; border: none; cursor: pointer; font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    box-shadow: var(--shadow-flame); transition: all 0.2s;
  }
  .btn-send:hover { transform: scale(1.08); }
  .msg-limit-banner {
    background: rgba(255,60,95,0.08); border: 1px solid rgba(255,60,95,0.2);
    border-radius: var(--radius-sm); padding: 10px 16px; margin: 0 20px 12px;
    font-size: 13px; color: var(--flame); font-weight: 500;
    text-align: center;
  }
  .no-chat-selected {
    flex: 1; display: flex; flex-direction: column; align-items: center;
    justify-content: center; color: var(--gray-400); gap: 12px;
  }
  .no-chat-icon { font-size: 60px; }

  /* ── AUTH MODAL ── */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.55);
    backdrop-filter: blur(8px); z-index: 2000;
    display: flex; align-items: center; justify-content: center; padding: 20px;
  }
  .modal {
    background: white; border-radius: 28px; padding: 40px;
    width: 100%; max-width: 440px; box-shadow: var(--shadow-lg);
    animation: slideUp 0.3s ease;
  }
  @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal-logo { display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 8px; }
  .modal-title {
    font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 800;
    color: var(--coal); text-align: center; margin-bottom: 6px;
  }
  .modal-sub { font-size: 14px; color: var(--gray-400); text-align: center; margin-bottom: 28px; }
  .form-group { margin-bottom: 18px; }
  .form-label { display: block; font-size: 13px; font-weight: 600; color: var(--coal); margin-bottom: 6px; }
  .form-input {
    width: 100%; padding: 12px 16px; border-radius: var(--radius-sm);
    border: 1.5px solid var(--gray-200); font-size: 15px; outline: none;
    transition: border 0.2s; background: var(--gray-100);
  }
  .form-input:focus { border-color: var(--flame); background: white; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .modal-footer { text-align: center; margin-top: 20px; font-size: 14px; color: var(--gray-600); }
  .link { color: var(--flame); font-weight: 600; cursor: pointer; text-decoration: none; }
  .link:hover { text-decoration: underline; }
  .divider { display: flex; align-items: center; gap: 12px; margin: 20px 0; }
  .divider-line { flex: 1; height: 1px; background: var(--gray-200); }
  .divider-text { font-size: 13px; color: var(--gray-400); }
  .confirm-email-box {
    background: linear-gradient(135deg, rgba(255,60,95,0.06), rgba(255,179,71,0.06));
    border: 1.5px solid rgba(255,60,95,0.15); border-radius: var(--radius-sm);
    padding: 16px; text-align: center; font-size: 14px; color: var(--coal);
    margin-top: 20px;
  }
  .confirm-icon { font-size: 32px; margin-bottom: 8px; }
  
  /* ── PREMIUM MODAL ── */
  .premium-modal {
    background: white; border-radius: 28px; padding: 40px;
    width: 100%; max-width: 480px; box-shadow: var(--shadow-lg);
    animation: slideUp 0.3s ease; text-align: center;
  }
  .premium-badge-big {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, var(--gold), var(--gold-dark));
    color: white; border-radius: var(--radius-full);
    padding: 8px 20px; font-size: 14px; font-weight: 700; margin-bottom: 20px;
  }
  .premium-title {
    font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 800;
    color: var(--coal); margin-bottom: 12px;
  }
  .premium-price { font-size: 42px; font-weight: 800; color: var(--flame); margin-bottom: 4px; }
  .premium-price span { font-size: 18px; color: var(--gray-400); font-weight: 400; }
  .premium-perks { list-style: none; text-align: left; margin: 24px 0; display: flex; flex-direction: column; gap: 10px; }
  .perk-item { display: flex; align-items: center; gap: 10px; font-size: 15px; color: var(--coal); }
  .perk-check { color: var(--success); font-size: 18px; flex-shrink: 0; }
  .premium-note { font-size: 12px; color: var(--gray-400); margin-top: 14px; }

  /* ── PROFILE PAGE ── */
  .profile-page { padding: 30px 0 80px; }
  .profile-card-main {
    background: white; border-radius: var(--radius); box-shadow: var(--shadow-sm);
    overflow: hidden; max-width: 800px; margin: 0 auto;
  }
  .profile-cover {
    height: 200px; background: linear-gradient(135deg, var(--flame), var(--gold));
    position: relative;
  }
  .profile-avatar-wrap {
    position: absolute; bottom: -40px; left: 32px;
  }
  .profile-avatar {
    width: 80px; height: 80px; border-radius: 50%;
    object-fit: cover; border: 4px solid white;
    box-shadow: var(--shadow-md);
  }
  .profile-body { padding: 56px 32px 32px; }
  .profile-name { font-size: 28px; font-weight: 800; color: var(--coal); margin-bottom: 4px; font-family: 'Playfair Display', serif; }
  .profile-loc { font-size: 14px; color: var(--gray-400); margin-bottom: 20px; }
  .profile-photos-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 24px 0; }
  .profile-photo-slot {
    aspect-ratio: 1; border-radius: var(--radius-sm); overflow: hidden;
    background: var(--gray-200); position: relative; cursor: pointer;
  }
  .profile-photo-slot img { width: 100%; height: 100%; object-fit: cover; }
  .profile-photo-add {
    width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
    color: var(--gray-400); font-size: 28px;
  }
  .settings-section { margin-top: 32px; border-top: 1px solid var(--gray-200); padding-top: 28px; }
  .settings-title { font-size: 18px; font-weight: 700; color: var(--coal); margin-bottom: 18px; }
  .settings-actions { display: flex; flex-direction: column; gap: 12px; }
  .settings-btn {
    display: flex; align-items: center; gap: 14px; padding: 14px 18px;
    background: var(--gray-100); border-radius: var(--radius-sm);
    cursor: pointer; transition: background 0.15s; border: none; width: 100%; text-align: left;
  }
  .settings-btn:hover { background: var(--gray-200); }
  .settings-btn-icon { font-size: 20px; }
  .settings-btn-label { font-size: 15px; font-weight: 600; color: var(--coal); }
  .settings-btn-sub { font-size: 12px; color: var(--gray-400); }
  .settings-btn-arrow { margin-left: auto; color: var(--gray-400); font-size: 18px; }

  /* ── AD BANNER ── */
  .ad-banner {
    background: linear-gradient(135deg, #1A1A2E, #16213E);
    border-radius: var(--radius); padding: 16px 20px;
    display: flex; align-items: center; justify-content: space-between;
    margin: 16px 0; color: white;
  }
  .ad-banner-text { font-size: 13px; }
  .ad-banner-title { font-weight: 700; margin-bottom: 2px; }
  .ad-banner-sub { color: rgba(255,255,255,0.6); font-size: 12px; }
  .ad-video-placeholder {
    width: 160px; height: 90px; background: rgba(255,255,255,0.1);
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    font-size: 28px; flex-shrink: 0;
  }

  /* ── FOOTER ── */
  .footer {
    background: var(--coal); color: rgba(255,255,255,0.7);
    padding: 40px 0 24px;
  }
  .footer-inner {
    display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px;
    margin-bottom: 32px;
  }
  .footer-brand-name {
    font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 800;
    background: linear-gradient(135deg, var(--flame), var(--gold));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    margin-bottom: 10px;
  }
  .footer-desc { font-size: 14px; line-height: 1.7; color: rgba(255,255,255,0.5); }
  .footer-col-title { font-size: 13px; font-weight: 700; color: white; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 14px; }
  .footer-link { display: block; font-size: 14px; color: rgba(255,255,255,0.5); margin-bottom: 8px; cursor: pointer; transition: color 0.2s; }
  .footer-link:hover { color: white; }
  .footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.08); padding-top: 24px;
    display: flex; align-items: center; justify-content: space-between; flex-wrap: gap;
    font-size: 13px; color: rgba(255,255,255,0.4);
  }
  .footer-legal { display: flex; gap: 20px; flex-wrap: wrap; }

  /* ── TOAST ── */
  .toast {
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
    background: var(--coal); color: white; padding: 12px 24px;
    border-radius: var(--radius-full); font-size: 14px; font-weight: 600;
    box-shadow: var(--shadow-lg); z-index: 9999; white-space: nowrap;
    animation: toastIn 0.3s ease, toastOut 0.3s ease 2.7s forwards;
    display: flex; align-items: center; gap: 8px;
  }
  @keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
  @keyframes toastOut { from { opacity: 1; } to { opacity: 0; } }

  /* ── USERS PAGE ── */
  .users-page { padding: 30px 0 80px; }

  /* ── RESPONSIVE ── */
  @media (max-width: 768px) {
    .navbar-links .nav-link span { display: none; }
    .hero-content { grid-template-columns: 1fr; gap: 40px; text-align: center; }
    .hero-cta { justify-content: center; }
    .hero-stats { justify-content: center; }
    .hero-visual { height: 340px; }
    .hero-card-main { width: 220px; height: 300px; }
    .hero-card-back { width: 190px; height: 260px; }
    .hero-card-far { width: 160px; height: 220px; }
    .chat-layout { grid-template-columns: 1fr; }
    .chat-sidebar { display: none; }
    .chat-sidebar.mobile-show { display: flex; position: fixed; inset: 64px 0 0 0; z-index: 500; }
    .footer-inner { grid-template-columns: 1fr 1fr; gap: 28px; }
    .modal { padding: 28px 24px; }
    .profile-photos-grid { grid-template-columns: repeat(2, 1fr); }
    .filters-bar { gap: 8px; }
    .navbar { padding: 0 14px; }
    .btn-premium span { display: none; }
  }
`;

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Logo({ onClick }) {
  return (
    <div className="navbar-logo" onClick={onClick} style={{cursor:'pointer'}}>
      <div className="logo-icon">🔥</div>
      <span className="logo-text">HotMeet</span>
    </div>
  );
}

function Toast({ message, icon = "✅" }) {
  return <div className="toast">{icon} {message}</div>;
}

function PremiumModal({ onClose, onUpgrade }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="premium-modal" onClick={e => e.stopPropagation()}>
        <div className="premium-badge-big">⭐ GO PREMIUM</div>
        <div className="premium-title">Unlock Unlimited Sparks</div>
        <p style={{color:'var(--gray-600)', fontSize:'15px', marginBottom:'8px'}}>
          Verify your profile & get full access to everything HotMeet has to offer.
        </p>
        <div className="premium-price">Free <span>with profile ID verification</span></div>
        <ul className="premium-perks">
          {["Unlimited Likes every day","See who liked you — unblurred","Unlimited messages","Premium Verified badge on your profile","Priority in discovery results","Only 1 ad per day (vs 2 for free)"].map((p,i) => (
            <li key={i} className="perk-item"><span className="perk-check">✓</span>{p}</li>
          ))}
        </ul>
        <button className="btn btn-primary" style={{width:'100%', padding:'14px'}} onClick={onUpgrade}>
          ⭐ Verify & Go Premium — Free
        </button>
        <p className="premium-note">No credit card required. Verify your identity to unlock premium features.</p>
        <div style={{marginTop:'16px'}}>
          <button className="link" onClick={onClose}>Maybe later</button>
        </div>
      </div>
    </div>
  );
}

function AuthModal({ mode, onClose, onSuccess }) {
  const [tab, setTab] = useState(mode);
  const [form, setForm] = useState({ name:'', age:'', city:'', state:'FL', email:'', password:'' });
  const [done, setDone] = useState(false);

  const handleSubmit = () => {
    if (tab === 'signup') {
      if (!form.name || !form.email || !form.password) return;
      setDone(true);
    } else {
      if (!form.email || !form.password) return;
      onSuccess({ name: form.email.split('@')[0], email: form.email, premium: false });
      onClose();
    }
  };

  if (done) return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="confirm-email-box">
          <div className="confirm-icon">📧</div>
          <div style={{fontWeight:'700', fontSize:'18px', marginBottom:'6px'}}>Check Your Email!</div>
          <div style={{color:'var(--gray-600)', fontSize:'14px'}}>
            We sent a confirmation link to <strong>{form.email}</strong>.<br/>
            Click the link to activate your HotMeet account.
          </div>
        </div>
        <button className="btn btn-primary" style={{width:'100%', marginTop:'20px'}} onClick={() => { onSuccess({ name: form.name || form.email.split('@')[0], email: form.email, premium: false }); onClose(); }}>
          Continue to HotMeet →
        </button>
      </div>
    </div>
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-logo">
          <div className="logo-icon">🔥</div>
          <span className="logo-text">HotMeet</span>
        </div>
        <div style={{display:'flex', gap:'0', background:'var(--gray-100)', borderRadius:'var(--radius-sm)', padding:'4px', marginBottom:'24px'}}>
          {['signup','login'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{flex:1, padding:'9px', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600', fontSize:'14px', transition:'all 0.2s', background: tab===t ? 'white':'transparent', color: tab===t ? 'var(--coal)':'var(--gray-400)', boxShadow: tab===t ? 'var(--shadow-sm)':'none' }}>
              {t === 'signup' ? 'Sign Up' : 'Log In'}
            </button>
          ))}
        </div>
        {tab === 'signup' && (
          <>
            <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" /></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Age</label><input className="form-input" type="number" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} placeholder="25" /></div>
              <div className="form-group"><label className="form-label">State</label>
                <select className="form-input filter-select" value={form.state} onChange={e=>setForm({...form,state:e.target.value})} style={{width:'100%', borderRadius:'var(--radius-sm)'}}>
                  {US_STATES.map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group"><label className="form-label">City</label><input className="form-input" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} placeholder="Miami" /></div>
          </>
        )}
        <div className="form-group"><label className="form-label">Email Address</label><input className="form-input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" /></div>
        <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="••••••••" /></div>
        <button className="btn btn-primary" style={{width:'100%', padding:'14px'}} onClick={handleSubmit}>
          {tab === 'signup' ? '🔥 Create My Account' : '→ Log In'}
        </button>
        <div className="modal-footer">
          {tab === 'signup' ? <>Already have an account? <span className="link" onClick={()=>setTab('login')}>Log In</span></> : <>New to HotMeet? <span className="link" onClick={()=>setTab('signup')}>Sign Up Free</span></>}
        </div>
        {tab === 'signup' && <div style={{fontSize:'12px', color:'var(--gray-400)', textAlign:'center', marginTop:'12px'}}>By signing up, you agree to our Terms of Service and Privacy Policy. You must be 18+ to use HotMeet.</div>}
      </div>
    </div>
  );
}

function Navbar({ page, setPage, user, onAuthClick, onLogout, onPremium }) {
  const onlineCount = MOCK_USERS.filter(u=>u.online).length;
  return (
    <nav className="navbar">
      <Logo onClick={() => setPage('home')} />
      {user && (
        <div className="navbar-links">
          {[
            {id:'discovery', icon:'🔍', label:'Discover'},
            {id:'matches', icon:'💞', label:'Matches'},
            {id:'messages', icon:'💬', label:'Messages', badge:3},
            {id:'users', icon:'👥', label:'Users'},
            {id:'profile', icon:'👤', label:'Profile'},
          ].map(link => (
            <button key={link.id} className={`nav-link${page===link.id?' active':''}`} onClick={()=>setPage(link.id)}>
              {link.badge && <span className="nav-badge">{link.badge}</span>}
              <span className="nav-icon">{link.icon}</span>
              <span>{link.label}</span>
            </button>
          ))}
        </div>
      )}
      <div className="navbar-right">
        <div className="online-count" style={{display:'flex',alignItems:'center',gap:'5px'}}>
          <span className="online-dot"></span> {onlineCount} online
        </div>
        <button className="btn-premium" onClick={onPremium}>
          ⭐ <span>Go Premium</span>
        </button>
        {!user ? (
          <>
            <button className="btn btn-ghost btn-sm" onClick={() => onAuthClick('login')}>Log In</button>
            <button className="btn btn-primary btn-sm" onClick={() => onAuthClick('signup')}>Sign Up</button>
          </>
        ) : (
          <button className="btn btn-ghost btn-sm" onClick={onLogout}>Log Out</button>
        )}
      </div>
    </nav>
  );
}

function HomePage({ onAuthClick, setPage, user }) {
  return (
    <div className="hero">
      <div className="container">
        <div className="hero-content">
          <div>
            <div className="hero-tag">🇺🇸 #1 Dating Platform in America</div>
            <h1 className="hero-title">Find Your <span>Perfect</span> Match Today</h1>
            <p className="hero-sub">Join millions of Americans discovering genuine connections. Real profiles, real sparks — only on HotMeet.</p>
            <div className="hero-cta">
              {!user ? (
                <>
                  <button className="btn btn-primary" style={{fontSize:'16px', padding:'14px 32px'}} onClick={() => onAuthClick('signup')}>
                    🔥 Start for Free
                  </button>
                  <button className="btn btn-outline" style={{fontSize:'16px', padding:'14px 32px'}} onClick={() => onAuthClick('login')}>
                    Log In →
                  </button>
                </>
              ) : (
                <button className="btn btn-primary" style={{fontSize:'16px', padding:'14px 32px'}} onClick={() => setPage('discovery')}>
                  🔍 Discover Matches
                </button>
              )}
            </div>
            <div className="hero-stats">
              <div className="stat"><span className="stat-val">4.2M+</span><span className="stat-label">Active Users</span></div>
              <div className="stat"><span className="stat-val">180K+</span><span className="stat-label">Daily Matches</span></div>
              <div className="stat"><span className="stat-val">50 States</span><span className="stat-label">Nationwide</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card-stack">
              <div className="hero-card hero-card-far">
                <img src="https://randomuser.me/api/portraits/women/5.jpg" alt="" />
              </div>
              <div className="hero-card hero-card-back">
                <img src="https://randomuser.me/api/portraits/women/3.jpg" alt="" />
              </div>
              <div className="hero-card hero-card-main">
                <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="" />
                <div className="card-overlay">
                  <div className="card-name">Sophia M., 26</div>
                  <div className="card-city">📍 Miami, FL</div>
                </div>
              </div>
              <div className="floating-badge floating-match">💞 It's a Match!</div>
              <div className="floating-badge floating-like">❤️ 24 Likes Today</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DiscoveryPage({ user, onPremium, setPage, onMessage, addMatch }) {
  const [cards, setCards] = useState([...MOCK_USERS]);
  const [current, setCurrent] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState(null);
  const [likesLeft, setLikesLeft] = useState(user?.premium ? 999 : 10);
  const [filterState, setFilterState] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [toast, setToast] = useState(null);

  const filtered = cards.filter(u =>
    (!filterState || u.state === filterState) &&
    (!filterCity || u.city.toLowerCase().includes(filterCity.toLowerCase()))
  );
  const card = filtered[current];
  const next = filtered[current + 1];

  const showToast = (msg, icon) => { setToast({msg, icon}); setTimeout(()=>setToast(null), 3000); };

  const handleLike = () => {
    if (!user) { onPremium(); return; }
    if (!user.premium && likesLeft <= 0) { onPremium(); return; }
    setSwipeDir('right');
    if (!user.premium) setLikesLeft(l => l - 1);
    setTimeout(() => {
      addMatch(card);
      showToast(`You liked ${card.name}! 💞`, '❤️');
      setCurrent(c => c + 1); setPhotoIdx(0); setSwipeDir(null);
    }, 400);
  };

  const handleSkip = () => {
    setSwipeDir('left');
    setTimeout(() => { setCurrent(c => c + 1); setPhotoIdx(0); setSwipeDir(null); }, 400);
  };

  return (
    <div className="discovery-page">
      <div className="container">
        <div className="discover-header">
          <h1>Discover Profiles</h1>
          <p style={{color:'var(--gray-400)'}}>Find your perfect match across the US</p>
        </div>
        <div className="filters-bar">
          <select className="filter-select" value={filterState} onChange={e=>{setFilterState(e.target.value); setCurrent(0);}}>
            <option value="">All States</option>
            {US_STATES.map(s=><option key={s}>{s}</option>)}
          </select>
          <input className="filter-select" style={{minWidth:'160px'}} placeholder="🏙️ Filter by City..." value={filterCity} onChange={e=>{setFilterCity(e.target.value); setCurrent(0);}} />
          <div className="likes-counter">
            ❤️ {user?.premium ? '∞' : likesLeft} likes {!user?.premium && 'left today'}
          </div>
        </div>

        {!user?.premium && (
          <div className="ad-banner">
            <div className="ad-banner-text">
              <div className="ad-banner-title">📺 Sponsored</div>
              <div className="ad-banner-sub">Go Premium to reduce ads to 1/day</div>
            </div>
            <div className="ad-video-placeholder">▶️</div>
          </div>
        )}

        {card ? (
          <>
            <div className="cards-stack">
              {next && (
                <div className="profile-card profile-card-behind">
                  <div className="photo-slider"><img src={next.photos[0]} alt={next.name} /></div>
                </div>
              )}
              <div className={`profile-card profile-card-front${swipeDir ? ` swiping-${swipeDir}` : ''}`}>
                <div className="photo-slider">
                  <img src={card.photos[photoIdx] || card.photos[0]} alt={card.name} />
                  <div className="photo-dots">
                    {card.photos.map((_, i) => <div key={i} className={`photo-dot${i===photoIdx?' active':''}`} />)}
                  </div>
                  <div className="photo-nav photo-nav-left" onClick={()=>setPhotoIdx(i=>Math.max(0,i-1))} />
                  <div className="photo-nav photo-nav-right" onClick={()=>setPhotoIdx(i=>Math.min(card.photos.length-1,i+1))} />
                </div>
                <div className="card-info">
                  {card.premium && <div className="premium-badge">⭐ Premium Verified</div>}
                  <div className="card-info-top">
                    <div><span className="card-info-name">{card.name}</span> <span className="card-info-age">{card.age}</span></div>
                    {card.online && <span className="online-dot" />}
                  </div>
                  <div className="card-info-loc">📍 {card.city}, {card.state}</div>
                  <div className="card-info-bio">{card.bio}</div>
                </div>
                <div className="card-actions">
                  <button className="btn-icon-lg btn-skip" onClick={handleSkip} title="Skip">✕</button>
                  <button className="btn-icon-lg btn-msg-card" onClick={()=>{ onMessage(card); setPage('messages'); }} title="Message">💬</button>
                  <button className="btn-icon-lg btn-like" onClick={handleLike} title="Like">❤️</button>
                </div>
              </div>
            </div>
            {!user?.premium && (
              <div style={{textAlign:'center', marginTop:'8px'}}>
                <button className="btn btn-primary btn-sm" onClick={onPremium}>⭐ Get Unlimited Likes</button>
              </div>
            )}
          </>
        ) : (
          <div style={{textAlign:'center', padding:'80px 20px'}}>
            <div style={{fontSize:'64px', marginBottom:'16px'}}>🎉</div>
            <div style={{fontSize:'22px', fontWeight:'700', marginBottom:'8px'}}>You've seen everyone nearby!</div>
            <div style={{color:'var(--gray-400)', marginBottom:'24px'}}>Check back soon for new profiles, or try different filters.</div>
            <button className="btn btn-primary" onClick={()=>setCurrent(0)}>🔄 Start Over</button>
          </div>
        )}
      </div>
      {toast && <Toast message={toast.msg} icon={toast.icon} />}
    </div>
  );
}

function MatchesPage({ matches, user, onPremium, setPage, setActiveChatUser }) {
  return (
    <div className="matches-page">
      <div className="container">
        <div className="section-title">💞 Your Matches</div>
        <div className="section-sub">You have {matches.length} mutual matches</div>
        {matches.length === 0 ? (
          <div style={{textAlign:'center', padding:'60px 20px'}}>
            <div style={{fontSize:'56px', marginBottom:'16px'}}>💔</div>
            <div style={{fontSize:'20px', fontWeight:'700', marginBottom:'8px'}}>No matches yet</div>
            <div style={{color:'var(--gray-400)', marginBottom:'20px'}}>Start liking profiles to get matched!</div>
          </div>
        ) : (
          <div className="matches-grid">
            {matches.map(m => (
              <div key={m.id} className="match-card" onClick={()=>{ setActiveChatUser(m); setPage('messages'); }}>
                {m.online && <div className="match-online" />}
                <img src={m.photos[0]} alt={m.name} className="match-img" />
                <div className="match-info">
                  <div className="match-name">{m.name}</div>
                  <div className="match-city">📍 {m.city}, {m.state}</div>
                  <button className="btn btn-primary btn-sm" style={{marginTop:'8px', width:'100%'}} onClick={e=>{e.stopPropagation(); setActiveChatUser(m); setPage('messages');}}>
                    💬 Message
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="who-liked-section">
          <div className="section-title">👀 Who Liked You</div>
          <div className="section-sub">{MOCK_LIKED_ME.length} people have liked your profile</div>
          <div className="liked-grid">
            {MOCK_LIKED_ME.map(u => (
              <div key={u.id} className={`liked-card${!user?.premium ? ' liked-blurred' : ''}`} onClick={!user?.premium ? onPremium : undefined}>
                <img src={u.photos[0]} alt="" />
                {!user?.premium && (
                  <div className="liked-overlay">
                    <div style={{fontSize:'28px'}}>🔒</div>
                    <div className="liked-overlay-text">Go Premium to see who liked you</div>
                  </div>
                )}
                {user?.premium && (
                  <div className="liked-overlay" style={{background:'linear-gradient(transparent, rgba(0,0,0,0.6))'}}>
                    <div style={{color:'white', fontWeight:'700', fontSize:'14px', position:'absolute', bottom:'10px', left:'10px'}}>{u.name}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
          {!user?.premium && (
            <div style={{textAlign:'center', marginTop:'24px'}}>
              <button className="btn btn-primary" onClick={onPremium}>⭐ Unlock Who Liked You — Free</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MessagesPage({ user, matches, activeChatUser, setActiveChatUser, onPremium }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [msgsLeft, setMsgsLeft] = useState(user?.premium ? 999 : 2);
  const messagesEndRef = useRef(null);

  const allContacts = [...matches, ...MOCK_USERS.slice(0,2)].filter((v,i,a)=>a.findIndex(t=>t.id===v.id)===i);

  const activeUser = activeChatUser || allContacts[0];
  const convoMsgs = activeUser ? (messages[activeUser.id] || []) : [];

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior:'smooth' }); }, [convoMsgs, activeUser]);

  const send = () => {
    if (!input.trim() || !activeUser) return;
    if (!user?.premium && msgsLeft <= 0) { onPremium(); return; }
    setMessages(m => ({
      ...m,
      [activeUser.id]: [...(m[activeUser.id]||[]), { from:'me', text: input, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }]
    }));
    setInput('');
    if (!user?.premium) setMsgsLeft(n => n - 1);
  };

  return (
    <div className="chat-layout">
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <div className="chat-sidebar-title">💬 Messages</div>
          <input className="chat-search" placeholder="Search conversations..." />
        </div>
        <div className="conversations-list">
          {allContacts.map(c => (
            <div key={c.id} className={`convo-item${activeUser?.id===c.id?' active':''}`} onClick={()=>setActiveChatUser(c)}>
              <div className="convo-avatar-wrap">
                <img src={c.photos[0]} alt={c.name} className="convo-avatar" />
                {c.online && <div className="convo-online" />}
              </div>
              <div className="convo-meta">
                <div className="convo-name">{c.name}</div>
                <div className="convo-preview">{(messages[c.id]||[]).slice(-1)[0]?.text || 'Start chatting...'}</div>
              </div>
              <div className="convo-time">{(messages[c.id]||[]).slice(-1)[0]?.time || ''}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="chat-main">
        {activeUser ? (
          <>
            <div className="chat-header">
              <img src={activeUser.photos[0]} alt="" style={{width:40, height:40, borderRadius:'50%', objectFit:'cover'}} />
              <div>
                <div className="chat-header-name">{activeUser.name}</div>
                <div className="chat-header-status">{activeUser.online ? '🟢 Online now' : 'Offline'}</div>
              </div>
              <div style={{marginLeft:'auto', display:'flex', gap:'8px'}}>
                <button className="btn btn-ghost btn-sm">📞</button>
                <button className="btn btn-ghost btn-sm">📹</button>
              </div>
            </div>
            {!user?.premium && msgsLeft <= 0 && (
              <div className="msg-limit-banner">
                You've used all free messages today. <button className="link" onClick={onPremium}>Go Premium for unlimited →</button>
              </div>
            )}
            {!user?.premium && msgsLeft > 0 && (
              <div className="msg-limit-banner">{msgsLeft} free message{msgsLeft!==1?'s':''} remaining today</div>
            )}
            <div className="chat-messages">
              {convoMsgs.map((m, i) => (
                <div key={i} className={`msg msg-${m.from}`}>
                  <div className="msg-bubble">{m.text}</div>
                  <div className="msg-time">{m.time}</div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <div className="chat-input-bar">
              <input className="chat-input" value={input} onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>e.key==='Enter'&&send()}
                placeholder={(!user?.premium && msgsLeft<=0) ? "Upgrade to send messages..." : "Type a message..."} />
              <button className="btn-send" onClick={send}>➤</button>
            </div>
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="no-chat-icon">💬</div>
            <div style={{fontWeight:'600', fontSize:'18px'}}>Select a Conversation</div>
            <div style={{fontSize:'14px'}}>Choose a match to start chatting</div>
          </div>
        )}
      </div>
    </div>
  );
}

function UsersPage({ onPremium, setPage, setActiveChatUser, addMatch }) {
  const [toast, setToast] = useState(null);
  const showToast = (msg, icon) => { setToast({msg,icon}); setTimeout(()=>setToast(null), 3000); };
  return (
    <div className="users-page">
      <div className="container">
        <div className="section-title">👥 All Users</div>
        <div className="section-sub">Discover all HotMeet members</div>
        <div className="profiles-grid">
          {MOCK_USERS.map(u => (
            <div key={u.id} className="profile-grid-card">
              <img src={u.photos[0]} alt={u.name} className="profile-grid-img" />
              <div className="profile-grid-body">
                {u.premium && <div className="premium-badge" style={{marginBottom:'6px'}}>⭐ Premium</div>}
                <div style={{display:'flex', alignItems:'center', gap:'6px', marginBottom:'2px'}}>
                  <div className="profile-grid-name">{u.name}, {u.age}</div>
                  {u.online && <span className="online-dot" />}
                </div>
                <div className="profile-grid-loc">📍 {u.city}, {u.state}</div>
                <div className="profile-grid-actions">
                  <button className="btn btn-primary btn-sm" onClick={()=>{ addMatch(u); showToast(`Liked ${u.name}! 💞`, '❤️'); }}>❤️ Like</button>
                  <button className="btn btn-ghost btn-sm" onClick={()=>{ setActiveChatUser(u); setPage('messages'); }}>💬</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {toast && <Toast message={toast.msg} icon={toast.icon} />}
    </div>
  );
}

function ProfilePage({ user, setUser, onPremium, onLogout, onAuthClick }) {
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState("Looking for a genuine connection. Love hiking, coffee shops, and weekend road trips 🌿");
  const [toast, setToast] = useState(null);

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-card-main">
          <div className="profile-cover" />
          <div className="profile-avatar-wrap">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" className="profile-avatar" />
          </div>
          <div className="profile-body">
            <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:'12px'}}>
              <div>
                {user?.premium && <div className="premium-badge">⭐ Premium Verified</div>}
                <div className="profile-name">{user?.name || 'Your Name'}</div>
                <div className="profile-loc">📍 Miami, FL · Joined 2025</div>
              </div>
              <button className="btn btn-outline btn-sm" onClick={()=>setEditing(!editing)}>
                {editing ? '✓ Save' : '✏️ Edit Profile'}
              </button>
            </div>

            {editing ? (
              <textarea style={{width:'100%',marginTop:'16px',padding:'12px',borderRadius:'var(--radius-sm)',border:'1.5px solid var(--gray-200)',fontSize:'14px',lineHeight:'1.6',minHeight:'80px',outline:'none',resize:'vertical'}}
                value={bio} onChange={e=>setBio(e.target.value)} />
            ) : (
              <p style={{marginTop:'14px', color:'var(--gray-600)', fontSize:'15px', lineHeight:'1.7'}}>{bio}</p>
            )}

            <div style={{marginTop:'20px'}}>
              <div style={{fontSize:'14px', fontWeight:'700', color:'var(--coal)', marginBottom:'10px'}}>📸 My Photos <span style={{color:'var(--gray-400)', fontWeight:'400'}}>(up to 4)</span></div>
              <div className="profile-photos-grid">
                {[0,1,2,3].map(i => (
                  <div key={i} className="profile-photo-slot">
                    {i < 2 ? <img src={`https://randomuser.me/api/portraits/women/${44+i}.jpg`} alt="" /> : <div className="profile-photo-add">+</div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="settings-section">
              <div className="settings-title">⚙️ Account Settings</div>
              <div className="settings-actions">
                {!user ? (
                  <>
                    <button className="settings-btn" onClick={()=>onAuthClick('signup')}>
                      <span className="settings-btn-icon">✉️</span>
                      <div><div className="settings-btn-label">Sign Up with Email</div><div className="settings-btn-sub">Create a free HotMeet account</div></div>
                      <span className="settings-btn-arrow">›</span>
                    </button>
                    <button className="settings-btn" onClick={()=>onAuthClick('login')}>
                      <span className="settings-btn-icon">🔑</span>
                      <div><div className="settings-btn-label">Log In</div><div className="settings-btn-sub">Access your existing account</div></div>
                      <span className="settings-btn-arrow">›</span>
                    </button>
                  </>
                ) : (
                  <>
                    {!user.premium && (
                      <button className="settings-btn" onClick={onPremium} style={{background:'linear-gradient(135deg,rgba(255,179,71,0.1),rgba(255,60,95,0.1))'}}>
                        <span className="settings-btn-icon">⭐</span>
                        <div><div className="settings-btn-label" style={{color:'var(--gold-dark)'}}>Upgrade to Premium</div><div className="settings-btn-sub">Unlimited likes, messages & more</div></div>
                        <span className="settings-btn-arrow">›</span>
                      </button>
                    )}
                    <button className="settings-btn">
                      <span className="settings-btn-icon">🔔</span>
                      <div><div className="settings-btn-label">Notifications</div><div className="settings-btn-sub">Manage your alerts</div></div>
                      <span className="settings-btn-arrow">›</span>
                    </button>
                    <button className="settings-btn">
                      <span className="settings-btn-icon">🛡️</span>
                      <div><div className="settings-btn-label">Privacy & Safety</div><div className="settings-btn-sub">Control who sees your profile</div></div>
                      <span className="settings-btn-arrow">›</span>
                    </button>
                    <button className="settings-btn" onClick={onLogout} style={{background:'rgba(255,60,95,0.05)'}}>
                      <span className="settings-btn-icon">🚪</span>
                      <div><div className="settings-btn-label" style={{color:'var(--flame)'}}>Log Out</div><div className="settings-btn-sub">Sign out of your account</div></div>
                      <span className="settings-btn-arrow">›</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {toast && <Toast message={toast.msg} icon={toast.icon} />}
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand-name">HotMeet</div>
            <p className="footer-desc">The premium US dating platform connecting real people across all 50 states. Find meaningful connections near you.</p>
          </div>
          <div>
            <div className="footer-col-title">Platform</div>
            <span className="footer-link" onClick={()=>setPage('discovery')}>Find Matches</span>
            <span className="footer-link" onClick={()=>setPage('matches')}>My Matches</span>
            <span className="footer-link" onClick={()=>setPage('messages')}>Messages</span>
            <span className="footer-link" onClick={()=>setPage('users')}>Browse Users</span>
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            <span className="footer-link">About Us</span>
            <span className="footer-link">Press</span>
            <span className="footer-link">Careers</span>
            <span className="footer-link">Blog</span>
          </div>
          <div>
            <div className="footer-col-title">Support</div>
            <span className="footer-link">Help Center</span>
            <span className="footer-link">Safety Tips</span>
            <span className="footer-link">Contact Us</span>
            <span className="footer-link">Community Guidelines</span>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 HotMeet, Inc. All rights reserved. 🇺🇸</div>
          <div className="footer-legal">
            <span className="footer-link">Terms of Service</span>
            <span className="footer-link">Privacy Policy</span>
            <span className="footer-link">Cookie Policy</span>
            <span className="footer-link">Accessibility</span>
            <span className="footer-link">Do Not Sell My Info</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null);
  const [authModal, setAuthModal] = useState(null);
  const [premiumModal, setPremiumModal] = useState(false);
  const [matches, setMatches] = useState([MOCK_USERS[0], MOCK_USERS[2], MOCK_USERS[4]]);
  const [activeChatUser, setActiveChatUser] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg, icon) => { setToast({msg, icon}); setTimeout(()=>setToast(null), 3000); };

  const addMatch = (u) => {
    setMatches(m => m.find(x=>x.id===u.id) ? m : [...m, u]);
  };

  const handleLogout = () => {
    setUser(null); setPage('home');
    showToast('Logged out successfully', '👋');
  };

  const handleUpgrade = () => {
    setUser(u => u ? {...u, premium: true} : u);
    setPremiumModal(false);
    showToast('Welcome to Premium! ⭐', '⭐');
  };

  const navigateTo = (p) => {
    if (!user && ['discovery','matches','messages','users','profile'].includes(p)) {
      setAuthModal('login'); return;
    }
    setPage(p);
  };

  return (
    <>
      <style>{styles}</style>
      <Navbar
        page={page} setPage={navigateTo} user={user}
        onAuthClick={(m)=>setAuthModal(m)}
        onLogout={handleLogout}
        onPremium={()=>setPremiumModal(true)}
      />
      <div className="page-wrapper">
        {page === 'home' && <HomePage onAuthClick={(m)=>setAuthModal(m)} setPage={navigateTo} user={user} />}
        {page === 'discovery' && <DiscoveryPage user={user} onPremium={()=>setPremiumModal(true)} setPage={setPage} onMessage={(u)=>setActiveChatUser(u)} addMatch={addMatch} />}
        {page === 'matches' && <MatchesPage matches={matches} user={user} onPremium={()=>setPremiumModal(true)} setPage={setPage} setActiveChatUser={setActiveChatUser} />}
        {page === 'messages' && <MessagesPage user={user} matches={matches} activeChatUser={activeChatUser} setActiveChatUser={setActiveChatUser} onPremium={()=>setPremiumModal(true)} />}
        {page === 'users' && <UsersPage onPremium={()=>setPremiumModal(true)} setPage={setPage} setActiveChatUser={setActiveChatUser} addMatch={addMatch} />}
        {page === 'profile' && <ProfilePage user={user} setUser={setUser} onPremium={()=>setPremiumModal(true)} onLogout={handleLogout} onAuthClick={(m)=>setAuthModal(m)} />}
        {page !== 'messages' && <Footer setPage={navigateTo} />}
      </div>

      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={()=>setAuthModal(null)}
          onSuccess={(u) => { setUser(u); showToast(`Welcome to HotMeet, ${u.name}! 🔥`, '🔥'); }}
        />
      )}
      {premiumModal && (
        <PremiumModal
          onClose={()=>setPremiumModal(false)}
          onUpgrade={handleUpgrade}
        />
      )}
      {toast && <Toast message={toast.msg} icon={toast.icon} />}
    </>
  );
}
