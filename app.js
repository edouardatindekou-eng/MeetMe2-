/* ===== MEETME — APPLICATION LOGIC ===== */

// ===== STATE =====
let state = {
  currentUser: null,
  isPremium: false,
  likesLeft: 10,
  msgsLeft: 2,
  currentPage: 'home',
  activeChatId: null,
  selectedPlan: 'monthly',
  currentPhotoUploadSlot: 0,
  verifiedForCheckout: false,
  likedProfiles: new Set(),
  matches: [],
};

// ===== SAMPLE DATA =====
const SAMPLE_USERS = [
  { id:1, name:'Sophia', age:26, city:'New York', state:'NY', gender:'Woman', online:true, verified:true, photos:['https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop','https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop'], prompts:['Long brunches followed by museum-hopping in the Village','Bought a one-way train ticket to Montreal on a Thursday','Someone who actually reads the books they recommend'] },
  { id:2, name:'Marcus', age:29, city:'Los Angeles', state:'CA', gender:'Man', online:true, verified:true, photos:['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'], prompts:['Surfing at Malibu before the tourists show up','Started a band with my college friends — we played one gig','Someone who loves road trips more than flight deals'] },
  { id:3, name:'Priya', age:24, city:'Miami', state:'FL', gender:'Woman', online:false, verified:true, photos:['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=500&fit=crop'], prompts:['Yoga, iced coffee, and a really good true-crime podcast','Spontaneously flew to NYC for a Taylor Swift show','A genuine sense of humor — not "I love to laugh"'] },
  { id:4, name:'Jordan', age:27, city:'Austin', state:'TX', gender:'Woman', online:true, verified:false, photos:['https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&h=500&fit=crop'], prompts:['Live music on 6th Street, then late-night tacos','Hiked the Camino de Santiago solo at 23','Someone who is as ambitious as they are chill'] },
  { id:5, name:'Tyler', age:30, city:'Denver', state:'CO', gender:'Man', online:false, verified:true, photos:['https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop'], prompts:['Trail runs up Green Mountain, cold beer after','Quit a corporate job to open a coffee shop — best decision ever','Someone who challenges my perspective without starting a fight'] },
  { id:6, name:'Ashley', age:27, city:'Chicago', state:'IL', gender:'Woman', online:true, verified:true, photos:['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop'], prompts:['Architectural boat tours and deep-dish after','Drove cross-country with two dogs and zero hotel reservations','Someone who texts back within a reasonable time frame, honestly'] },
  { id:7, name:'Daniel', age:28, city:'Seattle', state:'WA', gender:'Man', online:true, verified:false, photos:['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop'], prompts:['Rainy Sundays at a bookstore café in Capitol Hill','Learned to sail in Puget Sound last summer','Someone who has strong opinions about coffee'] },
  { id:8, name:'Camila', age:25, city:'Houston', state:'TX', gender:'Woman', online:false, verified:true, photos:['https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=500&fit=crop'], prompts:['Cooking elaborate dinners for anyone who will show up','Adopted three cats after saying I was "not a cat person"','Someone unapologetically themselves — whatever that looks like'] },
  { id:9, name:'Ryan', age:32, city:'Nashville', state:'TN', gender:'Man', online:true, verified:true, photos:['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop'], prompts:['Honky-tonks on Broadway and hiking the Natchez Trace','Moved here for music, stayed for the food scene','Someone who can hold a conversation past "so what do you do"'] },
  { id:10, name:'Emma', age:23, city:'Boston', state:'MA', gender:'Woman', online:true, verified:true, photos:['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop'], prompts:['Sunday farmers markets and NPR during my commute','Climbed Mt. Washington in February — would do it again','Someone who gets excited about things'] },
  { id:11, name:'Aiden', age:26, city:'Phoenix', state:'AZ', gender:'Man', online:false, verified:false, photos:['https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=500&fit=crop'], prompts:['Desert sunrise hikes before the heat kicks in','Started a small permaculture garden — it actually worked','Someone down for adventures with zero planning'] },
  { id:12, name:'Zoe', age:29, city:'San Diego', state:'CA', gender:'Woman', online:true, verified:true, photos:['https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop'], prompts:['Paddleboarding at La Jolla Cove before work','Quit my 9-5 to freelance, never looked back','Someone who takes their work seriously but not themselves'] },
];

const MESSAGES = {
  1: [
    { from:'them', text:'Hey! Saw you like hiking too 😊', time:'2:14 PM' },
    { from:'me', text:'Yes! Favorite trail?', time:'2:18 PM' },
    { from:'them', text:'Probably Angels Landing in Zion. You?', time:'2:20 PM' },
  ],
  3: [
    { from:'them', text:'Love your taste in music btw!', time:'Yesterday' },
    { from:'me', text:'Thank you! What are you listening to lately?', time:'Yesterday' },
  ],
  6: [
    { from:'them', text:'We matched! Congrats to us 🎉', time:'Monday' },
  ],
};

// ===== PAGE ROUTER =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (!el) return;
  el.classList.add('active');
  state.currentPage = page;

  // Protect routes
  const protected_pages = ['discovery','messages','profile','who-liked','account'];
  if (protected_pages.includes(page) && !state.currentUser) {
    showPage('login');
    return;
  }

  updateNavLinks();
  renderPage(page);
  window.scrollTo(0, 0);
  closeMenu();
}

function renderPage(page) {
  switch(page) {
    case 'discovery': renderDiscovery(); break;
    case 'messages': renderMessages(); break;
    case 'who-liked': renderWhoLiked(); break;
    case 'profile': renderMyProfile(); break;
    case 'account': renderAccount(); break;
    case 'users': renderUsers(); break;
  }
}

function updateNavLinks() {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const map = { discovery:'nl-discovery', messages:'nl-messages', profile:'nl-profile', 'who-liked':'nl-liked' };
  if (map[state.currentPage]) {
    const el = document.getElementById(map[state.currentPage]);
    if (el) el.classList.add('active');
  }
}

// ===== AUTH =====
function signup() {
  const name = document.getElementById('su-name').value.trim();
  const age = document.getElementById('su-age').value;
  const gender = document.getElementById('su-gender').value;
  const city = document.getElementById('su-city').value.trim();
  const stateVal = document.getElementById('su-state').value;
  const email = document.getElementById('su-email').value.trim();
  const pass = document.getElementById('su-password').value;

  if (!name || !age || !gender || !city || !stateVal || !email || !pass) {
    alert('Please fill in all required fields.');
    return;
  }
  if (parseInt(age) < 18) {
    alert('You must be 18 or older to join MeetMe.');
    return;
  }
  if (!email.includes('@')) {
    alert('Please enter a valid email address.');
    return;
  }

  const photoPreview = document.getElementById('su-photo-preview');
  const photoSrc = photoPreview.src && photoPreview.style.display !== 'none' ? photoPreview.src : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop';

  state.currentUser = {
    name, age: parseInt(age), gender, city, state: stateVal, email,
    photos: [photoSrc], bio:'', prompts: ['','',''],
    id: 'user_' + Date.now(),
  };
  state.isPremium = false;
  state.likesLeft = 10;
  state.msgsLeft = 2;
  state.matches = [SAMPLE_USERS[0], SAMPLE_USERS[2], SAMPLE_USERS[5]];

  updateNavUser();
  showPage('discovery');
  showToast('Welcome to MeetMe, ' + name + '! 🎉');
}

function login() {
  const email = document.getElementById('li-email').value.trim();
  const pass = document.getElementById('li-password').value;
  if (!email || !pass) { alert('Please enter your email and password.'); return; }
  if (!email.includes('@')) { alert('Invalid email address.'); return; }

  // Demo: any valid email/pass works
  state.currentUser = {
    name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
    age: 27, gender: 'Man', city: 'San Francisco', state: 'CA', email,
    photos: ['https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'],
    bio: '', prompts: ['Morning runs along the Embarcadero', 'Quit my job to backpack Southeast Asia', 'Someone who pushes me to be better'],
    id: 'user_demo',
  };
  state.isPremium = false;
  state.likesLeft = 10;
  state.msgsLeft = 2;
  state.matches = [SAMPLE_USERS[0], SAMPLE_USERS[2], SAMPLE_USERS[5]];

  updateNavUser();
  showPage('discovery');
  showToast('Welcome back, ' + state.currentUser.name + '!');
}

function logout() {
  state.currentUser = null;
  state.isPremium = false;
  state.likesLeft = 10;
  state.msgsLeft = 2;
  state.likedProfiles = new Set();
  state.matches = [];
  document.getElementById('navUser').classList.add('hidden');
  document.getElementById('navAuth').classList.remove('hidden');
  showPage('home');
  showToast('You\'ve been logged out. See you soon!');
}

function updateNavUser() {
  if (!state.currentUser) return;
  document.getElementById('navAuth').classList.add('hidden');
  document.getElementById('navUser').classList.remove('hidden');
  const img = document.getElementById('navAvatarImg');
  img.src = state.currentUser.photos[0] || '';
  if (state.isPremium) {
    document.getElementById('premiumRing').classList.remove('hidden');
  }
}

// ===== DISCOVERY =====
function renderDiscovery() {
  renderProfileGrid('profilesGrid', SAMPLE_USERS, true);
  document.getElementById('likesLeft').textContent = state.isPremium ? '∞' : state.likesLeft;
  const ad1 = document.getElementById('adBanner1');
  const ad2 = document.getElementById('adBanner2');
  if (state.isPremium) {
    if (ad1) ad1.style.opacity = '0.4';
    if (ad2) ad2.style.display = 'none';
  } else {
    if (ad1) ad1.style.opacity = '1';
    if (ad2) ad2.style.display = 'flex';
  }
}

function renderProfileGrid(containerId, users, withActions) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = '';
  users.forEach(u => {
    const isLiked = state.likedProfiles.has(u.id);
    const isOnline = u.online;
    grid.innerHTML += `
      <div class="profile-card" onclick="openProfileModal(${u.id})">
        ${isOnline ? '<div class="online-indicator">● Online</div>' : ''}
        <img class="profile-card-img" src="${u.photos[0]}" alt="${u.name}" loading="lazy">
        <div class="profile-card-body">
          <div class="profile-card-name">
            ${u.name}, ${u.age}
            ${u.verified ? '<span class="verified-icon">VERIFIED</span>' : ''}
          </div>
          <div class="profile-card-loc">📍 ${u.city}, ${u.state}</div>
          ${withActions ? `
          <div class="profile-card-actions">
            <button class="btn-like ${isLiked ? 'liked' : ''}" onclick="event.stopPropagation();likeUser(${u.id},this)" id="likeBtn${u.id}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              ${isLiked ? 'Liked!' : 'Like'}
            </button>
            <button class="btn-skip" onclick="event.stopPropagation();skipUser(${u.id})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>` : ''}
        </div>
      </div>`;
  });
}

function likeUser(userId, btn) {
  if (!state.isPremium && state.likesLeft <= 0) {
    showPremiumModal();
    return;
  }

  if (state.likedProfiles.has(userId)) {
    state.likedProfiles.delete(userId);
    btn.classList.remove('liked');
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> Like';
    return;
  }

  state.likedProfiles.add(userId);
  if (!state.isPremium) { state.likesLeft--; }
  document.getElementById('likesLeft').textContent = state.isPremium ? '∞' : state.likesLeft;
  btn.classList.add('liked');
  btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> Liked!';

  // Random match simulation (30% chance)
  const user = SAMPLE_USERS.find(u => u.id === userId);
  if (user && Math.random() < 0.3 && !state.matches.find(m => m.id === userId)) {
    state.matches.push(user);
    setTimeout(() => showMatchToast(user), 600);
  }

  if (!state.isPremium && state.likesLeft === 0) {
    setTimeout(() => showPremiumModal(), 400);
  }
}

function skipUser(userId) {
  const card = document.getElementById('likeBtn' + userId)?.closest('.profile-card');
  if (card) {
    card.style.transition = 'all .3s';
    card.style.opacity = '0';
    card.style.transform = 'translateX(-20px)';
    setTimeout(() => card.remove(), 300);
  }
}

// ===== PROFILE MODAL =====
function openProfileModal(userId) {
  const user = SAMPLE_USERS.find(u => u.id === userId);
  if (!user) return;

  const photosHTML = user.photos.map(p => `<img src="${p}" alt="${user.name}">`).join('');
  document.getElementById('modalPhotos').innerHTML = photosHTML;

  const isLiked = state.likedProfiles.has(userId);
  document.getElementById('modalInfo').innerHTML = `
    <h2>${user.name}, ${user.age} ${user.verified ? '<span class="verified-icon">VERIFIED</span>' : ''}</h2>
    <p>📍 ${user.city}, ${user.state} &nbsp;·&nbsp; ${user.online ? '🟢 Online now' : '⚫ Offline'}</p>
    ${user.prompts.filter(p=>p).map((p,i) => `
      <div class="modal-prompt">
        <small>${['My ideal Sunday...','Most spontaneous thing I\'ve done...','I\'m looking for someone who...'][i]}</small>
        <span>${p}</span>
      </div>`).join('')}
  `;

  const loggedIn = !!state.currentUser;
  document.getElementById('modalActions').innerHTML = loggedIn ? `
    <button class="btn-like ${isLiked ? 'liked' : ''} full-width" onclick="likeUser(${userId}, this); closeProfileModal()" id="modalLikeBtn">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      ${isLiked ? 'Unlike' : 'Send a Like ❤️'}
    </button>
    <button class="btn-skip" style="padding:12px 18px" onclick="closeProfileModal()">✕</button>
  ` : `<button class="btn-primary full-width" onclick="closeProfileModal(); showPage('signup')">Sign Up to Like</button>`;

  document.getElementById('profileModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProfileModal() {
  document.getElementById('profileModal').classList.add('hidden');
  document.body.style.overflow = '';
}

// ===== WHO LIKED ME =====
function renderWhoLiked() {
  const grid = document.getElementById('likedGrid');
  const likers = SAMPLE_USERS.slice(0, 8);
  grid.innerHTML = '';
  likers.forEach((u, i) => {
    const blurred = !state.isPremium && i >= 2;
    grid.innerHTML += `
      <div class="liked-card ${blurred ? 'blurred' : ''}" onclick="${blurred ? 'showPremiumModal()' : 'openProfileModal(' + u.id + ')'}">
        <img src="${u.photos[0]}" alt="">
        <div class="liked-card-overlay">
          ${blurred ? `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><span style="color:white;font-size:13px;margin-top:8px">Unlock to see</span>` : `<div class="liked-card-name">${u.name}</div><div style="font-size:12px;opacity:.8">📍 ${u.city}, ${u.state}</div>`}
        </div>
      </div>`;
  });

  const banner = document.getElementById('blurUpgradeBanner');
  banner.style.display = state.isPremium ? 'none' : 'block';
  document.getElementById('likedSubtitle').textContent = state.isPremium
    ? `${likers.length} people have liked your profile!`
    : 'Upgrade to Premium to see who\'s already interested in you.';
}

// ===== MESSAGES / CHAT =====
function renderMessages() {
  const chatList = document.getElementById('chatList');
  chatList.innerHTML = '';
  state.matches.forEach((u, i) => {
    const msgs = MESSAGES[u.id] || [];
    const last = msgs[msgs.length - 1];
    const unread = i < 2;
    chatList.innerHTML += `
      <div class="chat-item ${state.activeChatId === u.id ? 'active' : ''}" onclick="openChat(${u.id})">
        <img class="chat-avatar" src="${u.photos[0]}" alt="${u.name}">
        <div class="chat-item-info">
          <div class="chat-item-name">${u.name}</div>
          <div class="chat-item-last">${last ? last.text : 'Say hi! 👋'}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
          <div class="chat-item-time">${last ? last.time : ''}</div>
          ${unread ? '<div class="chat-unread"></div>' : ''}
        </div>
      </div>`;
  });
}

function openChat(userId) {
  const user = SAMPLE_USERS.find(u => u.id === userId);
  if (!user) return;
  state.activeChatId = userId;

  document.getElementById('chatEmpty').classList.add('hidden');
  document.getElementById('activeChat').classList.remove('hidden');

  document.getElementById('chatTopbar').innerHTML = `
    <img class="chat-avatar" src="${user.photos[0]}" alt="${user.name}" style="width:44px;height:44px">
    <div>
      <div style="font-weight:700;font-size:15px">${user.name}</div>
      <div style="font-size:12px;color:${user.online ? '#22c55e' : 'var(--sub)'}">${user.online ? '● Online now' : 'Last seen recently'}</div>
    </div>
    <button onclick="showPage('profile')" style="margin-left:auto;background:none;border:none;cursor:pointer;color:var(--sub)" title="View Profile">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    </button>`;

  const msgs = MESSAGES[userId] || [];
  const chatMessages = document.getElementById('chatMessages');
  chatMessages.innerHTML = '';
  msgs.forEach(m => appendMessageBubble(m.from === 'me' ? 'mine' : 'theirs', m.text, m.time));

  // Message limit notice
  const limitNotice = document.getElementById('msgLimitNotice');
  if (!state.isPremium && state.msgsLeft <= 0) {
    limitNotice.classList.remove('hidden');
    document.getElementById('chatInputField').disabled = true;
    document.getElementById('chatInputField').placeholder = 'Upgrade to Premium to keep messaging';
  } else {
    limitNotice.classList.add('hidden');
    document.getElementById('chatInputField').disabled = false;
    document.getElementById('chatInputField').placeholder = 'Type a message...';
  }

  renderMessages(); // re-render sidebar to show active state
}

function appendMessageBubble(side, text, time) {
  const chatMessages = document.getElementById('chatMessages');
  const now = time || new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  const bubble = document.createElement('div');
  bubble.innerHTML = `<div class="msg-bubble ${side}">${text}<div class="msg-time">${now}</div></div>`;
  chatMessages.appendChild(bubble.firstElementChild);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
  if (!state.isPremium && state.msgsLeft <= 0) {
    showPremiumModal();
    return;
  }
  const input = document.getElementById('chatInputField');
  const text = input.value.trim();
  if (!text) return;

  appendMessageBubble('mine', text);
  if (!MESSAGES[state.activeChatId]) MESSAGES[state.activeChatId] = [];
  MESSAGES[state.activeChatId].push({ from:'me', text, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) });
  input.value = '';

  if (!state.isPremium) {
    state.msgsLeft--;
    if (state.msgsLeft <= 0) {
      document.getElementById('msgLimitNotice').classList.remove('hidden');
      document.getElementById('chatInputField').disabled = true;
      document.getElementById('chatInputField').placeholder = 'Upgrade to Premium to keep messaging';
    }
  }

  // Auto-reply simulation
  setTimeout(() => {
    const user = SAMPLE_USERS.find(u => u.id === state.activeChatId);
    const replies = ['That sounds amazing!','Haha love that 😄','Tell me more!','Agreed 100%','You\'re so right about that!','I\'ve been thinking the same thing','No way, same here!','That\'s actually really interesting 👀'];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    appendMessageBubble('theirs', reply);
    MESSAGES[state.activeChatId].push({ from:'them', text:reply, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) });
    renderMessages();
  }, 1000 + Math.random() * 1500);
}

// ===== MY PROFILE =====
function renderMyProfile() {
  if (!state.currentUser) return;
  const u = state.currentUser;

  // Photos
  const photosEl = document.getElementById('profilePhotosEdit');
  const photos = u.photos || [];
  let photosHTML = '';
  for (let i = 0; i < 4; i++) {
    if (photos[i]) {
      photosHTML += `<img src="${photos[i]}" alt="photo ${i+1}" onclick="showPage('account')">`;
    } else {
      photosHTML += `<div class="no-photo" onclick="showPage('account')">+</div>`;
    }
  }
  photosEl.innerHTML = photosHTML;

  // Name tag
  document.getElementById('profileNameTag').textContent = `${u.name}, ${u.age} · ${u.city}, ${u.state}`;

  // Premium badge
  document.getElementById('premiumBadge').classList.toggle('hidden', !state.isPremium);

  // Prompts
  const prompts = u.prompts || [];
  const questions = ['My ideal Sunday...','Most spontaneous thing I\'ve done...','I\'m looking for someone who...'];
  document.getElementById('promptsSection').innerHTML = prompts.map((p, i) => p ? `
    <div class="prompt-display">
      <div class="prompt-display-q">${questions[i]}</div>
      <div class="prompt-display-a">${p}</div>
    </div>` : '').join('');
}

// ===== ACCOUNT =====
function renderAccount() {
  if (!state.currentUser) return;
  const u = state.currentUser;
  document.getElementById('acc-name').value = u.name || '';
  document.getElementById('acc-age').value = u.age || '';
  document.getElementById('acc-city').value = u.city || '';
  document.getElementById('acc-bio').value = u.bio || '';
  document.getElementById('prompt1').value = u.prompts?.[0] || '';
  document.getElementById('prompt2').value = u.prompts?.[1] || '';
  document.getElementById('prompt3').value = u.prompts?.[2] || '';

  // Set gender/state select
  const gSel = document.getElementById('acc-gender');
  if (gSel) for (let i = 0; i < gSel.options.length; i++) { if (gSel.options[i].value === u.gender) { gSel.selectedIndex = i; break; } }
  const sSel = document.getElementById('acc-state');
  if (sSel) for (let i = 0; i < sSel.options.length; i++) { if (sSel.options[i].value === u.state) { sSel.selectedIndex = i; break; } }

  // Account photos
  (u.photos || []).forEach((p, i) => {
    const img = document.getElementById('aphoto' + i);
    const ph = document.getElementById('aphoto' + i + '-ph');
    if (img && p) { img.src = p; img.style.display = 'block'; if (ph) ph.style.display = 'none'; }
  });

  // Membership
  const ms = document.getElementById('membershipStatus');
  if (state.isPremium) {
    ms.innerHTML = `
      <div class="plan-badge premium-plan-badge">⚡ Premium Member</div>
      <ul class="plan-features">
        <li>✓ Unlimited likes every day</li>
        <li>✓ See everyone who liked you</li>
        <li>✓ Premium Verified badge</li>
        <li>✓ Unlimited messaging</li>
        <li>✓ 1 ad per day only</li>
        <li>✓ Priority in discovery</li>
      </ul>
      <p style="font-size:13px;color:var(--sub)">Your premium membership is active. Manage billing below.</p>
      <button class="btn-ghost-outline full-width" style="margin-top:12px">Manage Subscription</button>`;
  }
}

let currentPhotoSlot = 0;
function triggerPhotoUpload(slot) {
  currentPhotoSlot = slot;
  document.getElementById('photoUploadInput').click();
}

function handlePhotoUpload(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = document.getElementById('aphoto' + currentPhotoSlot);
    const ph = document.getElementById('aphoto' + currentPhotoSlot + '-ph');
    if (img) { img.src = e.target.result; img.style.display = 'block'; }
    if (ph) ph.style.display = 'none';
    if (!state.currentUser.photos) state.currentUser.photos = [];
    state.currentUser.photos[currentPhotoSlot] = e.target.result;
    updateNavUser();
  };
  reader.readAsDataURL(file);
}

function saveProfile() {
  if (!state.currentUser) return;
  state.currentUser.name = document.getElementById('acc-name').value.trim() || state.currentUser.name;
  state.currentUser.age = parseInt(document.getElementById('acc-age').value) || state.currentUser.age;
  state.currentUser.city = document.getElementById('acc-city').value.trim() || state.currentUser.city;
  state.currentUser.bio = document.getElementById('acc-bio').value.trim();
  state.currentUser.gender = document.getElementById('acc-gender').value;
  state.currentUser.state = document.getElementById('acc-state').value;
  updateNavUser();
  showToast('Profile saved! ✓');
}

function savePrompts() {
  if (!state.currentUser) return;
  state.currentUser.prompts = [
    document.getElementById('prompt1').value.trim(),
    document.getElementById('prompt2').value.trim(),
    document.getElementById('prompt3').value.trim(),
  ];
  showToast('Prompts saved! ✓');
}

// ===== USERS PAGE =====
function renderUsers() {
  renderProfileGrid('usersGrid', SAMPLE_USERS, false);
}

// ===== PREMIUM MODAL =====
function showPremiumModal() {
  document.getElementById('premiumModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closePremiumModal() {
  document.getElementById('premiumModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function selectPlan(plan) {
  state.selectedPlan = plan;
  document.querySelectorAll('.premium-plan').forEach(p => p.classList.remove('selected'));
  const map = { monthly: 0, quarterly: 1, annual: 2 };
  document.querySelectorAll('.premium-plan')[map[plan]]?.classList.add('selected');
}

function startCheckout() {
  closePremiumModal();
  state.verifiedForCheckout = false;
  document.getElementById('verifySuccess').classList.add('hidden');
  document.getElementById('paymentForm').style.display = 'none';
  document.getElementById('step1').classList.add('active');
  document.getElementById('step2').classList.remove('active');
  document.getElementById('checkoutModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function simulateVerify() {
  const btn = event.target;
  btn.textContent = 'Verifying...';
  btn.disabled = true;
  setTimeout(() => {
    btn.style.display = 'none';
    document.getElementById('verifySuccess').classList.remove('hidden');
    state.verifiedForCheckout = true;
    document.getElementById('step2').classList.add('active');
    document.getElementById('paymentForm').style.display = 'block';
  }, 1800);
}

function completePurchase() {
  if (!state.verifiedForCheckout) { alert('Please verify your identity first.'); return; }
  closeCheckoutModal();
  state.isPremium = true;
  state.likesLeft = Infinity;
  state.msgsLeft = Infinity;

  // Update UI for premium
  document.getElementById('premiumRing').classList.remove('hidden');
  document.getElementById('likesLeft').textContent = '∞';
  if (document.getElementById('premiumBadge')) document.getElementById('premiumBadge').classList.remove('hidden');
  if (document.getElementById('membershipStatus')) renderAccount();

  showToast('🎉 Welcome to Premium! Unlimited sparks unlocked!');
  showPage('discovery');
}

// ===== MATCH TOAST =====
function showMatchToast(user) {
  document.getElementById('matchToastText').textContent = `You and ${user.name} both liked each other!`;
  document.getElementById('matchToast').classList.remove('hidden');
}

function closeMatchToast() {
  document.getElementById('matchToast').classList.add('hidden');
  showPage('messages');
}

// ===== PHOTO PREVIEW (signup) =====
function previewPhoto(input, previewId, placeholderId) {
  if (!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById(previewId);
    const placeholder = document.getElementById(placeholderId);
    preview.src = e.target.result;
    preview.style.display = 'block';
    if (placeholder) placeholder.style.display = 'none';
  };
  reader.readAsDataURL(input.files[0]);
}

// ===== NAV MENU =====
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
}

// ===== TOAST NOTIFICATION =====
function showToast(msg) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1a1a2e;color:white;padding:12px 24px;border-radius:50px;font-size:14px;font-weight:600;z-index:9999;box-shadow:0 8px 30px rgba(0,0,0,0.25);transition:all .3s;white-space:nowrap;max-width:90vw';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.bottom = '24px';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.opacity = '0'; toast.style.bottom = '0px'; }, 3200);
}

// ===== SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 10);
});

// ===== ONLINE COUNT ANIMATION =====
function animateOnlineCount() {
  const el = document.getElementById('onlineCount');
  const base = 2841;
  setInterval(() => {
    const delta = Math.floor(Math.random() * 20) - 10;
    const newVal = base + delta + Math.floor(Math.random() * 40);
    el.textContent = newVal.toLocaleString();
  }, 4000);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  animateOnlineCount();
  showPage('home');
});
