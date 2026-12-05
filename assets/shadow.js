(() => {
  const root = document.getElementById('shadow-ui');
  const phone = root.querySelector('.sd-phone');
  const topbar = root.querySelector('.sd-topbar');
  const body = root.querySelector('#sd-body');
  const nav = root.querySelector('.sd-nav');
  const overlay = root.querySelector('.sd-overlay');
  const offlineMapArt = document.getElementById('offline-map-art');
  const toastEl = root.querySelector('.sd-toast');

  const icon = name => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const btn = (label, action, cls = '', glyph = '') => `<button type="button" class="${cls}" data-action="${action}">${glyph ? icon(glyph) : ''}${label}</button>`;

  const TOOLS = [
    { id: 'manual-numbers', name: 'Emergency numbers', icon: 'phone-call', cat: 'Manual', detail: 'Quick access to 999, 109 and 1098 with copyable numbers.', offline: 'Works without internet.', manual: 'Copy a number, then dial it from your phone.' },
    { id: 'manual-message', name: 'Message my circle', icon: 'message-circle', cat: 'Manual', detail: 'Prepares a help message or welfare check for a trusted contact.', offline: 'The preview works without internet.', manual: 'Preview an SMS or copy a welfare check.' },
    { id: 'manual-place', name: 'Where I am', icon: 'map-pin', cat: 'Manual', detail: 'Save a written location for messages when GPS is unavailable.', offline: 'Works without internet.', manual: 'Type a landmark or address. It is only used in messages you copy.' },
    { id: 'manual-checkin', name: 'Offline check-in', icon: 'timer', cat: 'Manual', detail: 'Shows a check-in prompt you can preview with no connection.', offline: 'Runs on this device.', manual: 'Preview it below; no network is needed.' },
    { id: 'journey', name: 'Safe Journey', icon: 'route', cat: 'Everyday', detail: 'Plan a journey with a check-in and a welfare step.', offline: 'Preview the plan offline and copy the proposed message yourself.', manual: 'Copy a journey message and send it when you have signal.' },
    { id: 'timer', name: 'Check-in Timer', icon: 'timer', cat: 'Everyday', detail: 'Preview the check-in and decide what you would do if it is missed.', offline: 'The sample check-in works without a connection.', manual: 'Use a phone alarm and message someone at that time.' },
    { id: 'fake', name: 'Fake Call', icon: 'phone-incoming', cat: 'Everyday', detail: 'Schedules a simulated incoming call to help you exit a situation.', offline: 'Works on this device.', manual: 'Ask someone to call you at a set time.' },
    { id: 'ride', name: 'Ride Safety', icon: 'bus', cat: 'Everyday', detail: 'Records vehicle details and prepares a shareable message.', offline: 'Details stay on this device.', manual: 'Write down the plate and send it to your circle.' },
    { id: 'places', name: 'Safe Places', icon: 'map-pinned', cat: 'Everyday', detail: 'Shows nearby police stations, hospitals and safe hubs.', offline: 'Saved places need to be downloaded first.', manual: 'Call 999 or go to a public staffed place.' },
    { id: 'maps', name: 'Offline Maps', icon: 'map', cat: 'Everyday', detail: 'Keeps a map area available without internet.', offline: 'Only after the area is downloaded.', manual: 'Save a written location and ask for directions by SMS.' },
    { id: 'shake', name: 'Shake-to-SOS', icon: 'vibrate', cat: 'Protection', detail: 'On Android, three deliberate shakes can trigger an SMS attempt to trusted contacts after setup.', offline: 'The gesture works without internet. Real SMS needs cellular service.', manual: 'Open SOS for emergency numbers and a copyable message.' },
    { id: 'sound', name: 'AI Threat Guard', icon: 'audio-lines', cat: 'Protection', detail: 'On Android, on-device YAMNet can flag possible distress sounds during an opted-in session.', offline: 'Android audio classification runs on-device.', manual: 'Open SOS review yourself if you need help.' },
    { id: 'siren', name: 'Siren & Light', icon: 'megaphone', cat: 'Protection', detail: 'Plays a loud alarm and flashes the screen.', offline: 'Works on this device.', manual: 'Use your phone alarm or shout for help.' },
    { id: 'quick', name: 'Quick SOS', icon: 'siren', cat: 'Protection', detail: 'Opens emergency options with one tap.', offline: 'Numbers and messages are always available.', manual: 'Use the red SOS button at the top.' },
    { id: 'mesh', name: 'Offline Relay', icon: 'radio', cat: 'Protection', detail: 'Relays an alert through nearby compatible devices.', offline: 'Needs Bluetooth and nearby people.', manual: 'Do not rely on it; call or message directly.' },
    { id: 'battery', name: 'Battery Alert', icon: 'battery-low', cat: 'Protection', detail: 'Prepares an alert when your battery gets low.', offline: 'Prepared locally; sending needs a signal.', manual: 'Send your location before the battery dies.' },
    { id: 'hide', name: 'Hide App', icon: 'calculator', cat: 'Protection', detail: 'Changes the launcher identity to a calculator.', offline: 'Works on this device.', manual: 'Learn how to reopen it before turning it on.' },
    { id: 'circle', name: 'Trusted Circle', icon: 'users', cat: 'People', detail: 'The people Shadow may ask for a welfare check.', offline: 'Editable offline.', manual: 'Keep one number written down or memorised.' },
    { id: 'community', name: 'Community', icon: 'messages-square', cat: 'People', detail: 'Local reports and community support.', offline: 'Last loaded posts only.', manual: 'Call someone you trust instead.' },
    { id: 'escort', name: 'Volunteer Escort', icon: 'handshake', cat: 'People', detail: 'Request someone to accompany you.', offline: 'This screen is an offline preview.', manual: 'Ask a trusted person directly.' },
    { id: 'lock', name: 'Lock Screen SOS', icon: 'smartphone', cat: 'People', detail: 'Adds an SOS entry to the lock screen.', offline: 'Works on this device.', manual: 'Use your phone’s emergency dialer.' },
    { id: 'history', name: 'Alert History', icon: 'history', cat: 'People', detail: 'Shows your check-ins and alerts.', offline: 'Stored on this device.', manual: 'Keep a written note if you need evidence.' },
    { id: 'map', name: 'Danger Map', icon: 'map-pin', cat: 'People', detail: 'Reported unsafe areas near you.', offline: 'Downloaded reports only.', manual: 'Ask someone local or avoid the area.' },
    { id: 'legal', name: 'Legal Support', icon: 'scale', cat: 'Help', detail: 'Legal helplines and reporting guidance.', offline: 'Saved guidance only.', manual: 'Call 109 or 999.' },
    { id: 'online', name: 'Online Safety', icon: 'shield-check', cat: 'Help', detail: 'Help with harassment, accounts and evidence.', offline: 'Saved guidance only.', manual: 'Keep evidence and call a verified helpline.' },
    { id: 'firstaid', name: 'First Aid', icon: 'briefcase-medical', cat: 'Help', detail: 'Short first-aid guidance for common emergencies.', offline: 'Available after download.', manual: 'Call 999 for urgent medical help.' },
    { id: 'wellbeing', name: 'Wellbeing', icon: 'heart-handshake', cat: 'Help', detail: 'Support for stress and recovery.', offline: 'Saved contacts only.', manual: 'Call someone you trust.' },
    { id: 'defense', name: 'Self Defense', icon: 'shield', cat: 'Help', detail: 'Escape-focused safety guidance.', offline: 'Saved guidance only.', manual: 'Prioritise leaving and calling for help.' },
    { id: 'guide', name: 'Safety Guide', icon: 'book-open', cat: 'Help', detail: 'Practical guides for common situations.', offline: 'Saved guides only.', manual: 'Ask Shadow or use manual tools.' }
  ];

  const PAGE_DETAILS = {
    home: { title: 'Home', rows: [
      ['sparkles', 'What Shadow does', 'Turns a request into a safety plan and watches only the signals you allow.'],
      ['timer', 'Check-ins', 'Shadow asks you first. It escalates only through a plan you approved.'],
      ['users', 'Your circle', 'The people you chose, contacted only for a welfare check.']
    ], limit: 'Shadow can be wrong. It never sends an emergency alert on its own.' },
    chat: { title: 'Chat', rows: [
      ['message-circle', 'Ask naturally', 'Try “take me home”, “start a check-in”, or “message Ma”.'],
      ['route', 'Plans, not guesses', 'Consequential actions appear as a plan you approve.'],
      ['wifi-off', 'Offline', 'Without a connection, Shadow can start local plans and prepare manual messages.']
    ], limit: 'Shadow only helps with safety tools, not general requests.' },
    tools: { title: 'Tools', rows: [
      ['grid-2x2', 'One place', 'Every safety tool, grouped by what you need.'],
      ['wifi-off', 'Manual first', 'The Manual group works without internet or GPS.'],
      ['info', 'Details', 'Explanations and limits live here, not on the tool tiles.']
    ], limit: 'Some tools need permissions or a connection; their Details say so.' },
    plans: { title: 'Plans', rows: [
      ['message-circle', 'Ask me', 'Shadow checks in with you privately.'],
      ['users', 'Ask circle', 'A welfare check with your last known location.'],
      ['siren', 'Emergency', 'Only your explicit action, or a plan you pre-approved.']
    ], limit: 'AI confidence can start a check-in. It cannot send an emergency alert alone.' },
    settings: { title: 'Settings', rows: [
      ['brain', 'Learning', 'On-device and optional. Pause or delete it here.'],
      ['wifi-off', 'Manual tools', 'Numbers, messages and a written location always available.'],
      ['shield-check', 'Privacy', 'No raw audio, message content or browsing history.']
    ], limit: 'You can reset what Shadow knows without losing your contacts.' }
  };

  const DEFAULTS = {
    screen: 'home', theme: 'light', sheet: null,
    messages: [{ from: 'shadow', text: 'What do you need?' }], typing: false,
    contacts: [
      { id: 'ma', name: 'Ma', relation: 'Mother', initial: 'M' },
      { id: 'ayesha', name: 'Ayesha', relation: 'Sister', initial: 'A' }
    ],
    plan: null, learning: { day: 4, total: 10, paused: false },
    voiceReplies: false, toolCat: 'Manual', toolQuery: '', manualLocation: '',
    offline: typeof navigator !== 'undefined' && navigator.onLine === false,
    fake: { delay: 15, caller: 'Ma', stage: 'idle' }
  };
  let S = JSON.parse(JSON.stringify(DEFAULTS));
  let replyTimer = null, voiceTimer = null, toastTimer = null, fakeTimer = null;
  let returnFocus = null, addingContact = false;

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }
  function refreshIcons() {
    if (globalThis.lucide) { globalThis.lucide.createIcons({ attrs: { width: 20, height: 20 } }); return; }
    setTimeout(() => { if (globalThis.lucide) globalThis.lucide.createIcons({ attrs: { width: 20, height: 20 } }); }, 80);
  }
  const themeKey = 'ramisa-shadow-theme';
  try {
    if (localStorage.getItem(themeKey) === 'dark') S.theme = 'dark';
  } catch {
    // Browser storage is optional.
  }
  function saveTheme() {
    try {
      localStorage.setItem(themeKey, S.theme);
    } catch {
      // Keep the selection in memory if storage is unavailable.
    }
  }

  const hasLocation = () => !!S.manualLocation.trim();
  const whereClause = () => hasLocation() ? ' I am at ' + S.manualLocation.trim() + '.' : '';
  const helpMessage = () => `I need help.${whereClause()} Please call me or come.`;
  const welfareMessage = (includeLocation = true) => `Are you able to check on me?${includeLocation ? whereClause() : ''} I have not replied to Shadow's check-in.`;
  const fakeCallMessage = () => `I am on my way.${whereClause()}`;

  async function copyText(text, message = 'Copied') {
    try {
      await navigator.clipboard.writeText(text);
      toast(message);
    } catch (_) {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); toast(message); } catch (__) { toast('Select and copy the text manually'); }
      area.remove();
    }
  }

  function detailsButton(key) {
    return `<button type="button" class="sd-details-link" data-action="details:${key}">${icon('info')}Details</button>`;
  }
  function heading(title, key) {
    return `<div class="sd-heading"><h2>${title}</h2>${detailsButton(key)}</div>`;
  }
  function offlineBanner() {
    if (!S.offline) return '';
    return `<div class="sd-offline">${icon('wifi-off')}<span class="sd-grow">Offline · manual tools still work</span><button type="button" data-action="manual">Manual</button></div>`;
  }
  function navItem(id, label, glyph) {
    return `<button type="button" data-action="nav:${id}" ${S.screen === id ? 'aria-current="page"' : ''}><span class="sd-nav-glyph">${icon(glyph)}</span><span>${label}</span></button>`;
  }
  function renderTopbar() {
    if (S.screen === 'settings') {
      topbar.innerHTML = `<button type="button" class="sd-icon-btn" data-action="back" aria-label="Back to home">${icon('arrow-left')}</button><strong style="font-size:13px;letter-spacing:.06em">SETTINGS</strong><button type="button" class="sd-sos-chip" data-action="sos">${icon('siren')}SOS</button>`;
      return;
    }
    topbar.innerHTML = `<div class="sd-brand"><span class="sd-logo">${icon('shield-check')}</span><div><strong>RAMISA</strong><span>Shadow</span></div></div><div class="sd-top-actions"><button type="button" class="sd-sos-chip" data-action="sos">${icon('siren')}SOS</button><button type="button" class="sd-icon-btn" data-action="nav:settings" aria-label="Open settings">${icon('settings')}</button></div>`;
  }
  function renderNav() {
    if (S.screen === 'settings') { nav.hidden = true; return; }
    nav.hidden = false;
    nav.innerHTML = `${navItem('home', 'Shadow', 'house')}${navItem('chat', 'Chat', 'message-circle')}${navItem('tools', 'Tools', 'grid-2x2')}${navItem('plans', 'Plans', 'route')}`;
  }

  function home() {
    const active = S.plan;
    return `${offlineBanner()}<div class="sd-hero"><div class="sd-ambient" aria-hidden="true"></div><div class="sd-topline"><span class="sd-eyebrow"><span class="sd-live-dot"></span>SHADOW</span>${detailsButton('home')}</div><h1>I'm here.</h1><p class="sd-lede">Your safety agent.</p><div class="sd-orb-stage"><div class="sd-orbit" aria-hidden="true"></div><button type="button" class="sd-orb" data-action="voice" aria-label="Talk to Shadow">${icon('mic')}<strong>SHADOW</strong><small>tap to talk</small></button></div><form class="sd-ask" data-form="ask"><input name="prompt" type="text" autocomplete="off" placeholder="${S.offline ? 'Offline — ask for a local plan' : 'Ask Shadow...'}" aria-label="Ask Shadow"/><button type="button" class="sd-mic" data-action="voice" aria-label="Voice">${icon('mic')}</button><button type="submit" class="sd-send" aria-label="Send">${icon('arrow-up')}</button></form><div class="sd-chips">${btn('Shake-to-SOS', 'tool:shake', 'sd-chip', 'vibrate')}${btn('AI Threat Guard', 'tool:sound', 'sd-chip', 'audio-lines')}${btn('Get me home', 'ask:home', 'sd-chip', 'route')}${btn('I feel unsafe', 'ask:unsafe', 'sd-chip', 'shield')}${btn('Start check-in', 'ask:checkin', 'sd-chip', 'timer')}${btn('Message Ma', 'share:ma', 'sd-chip', 'message-circle')}</div><button type="button" class="sd-manual-strip" data-action="manual">${icon('wifi-off')}<span class="sd-grow">Manual tools</span>${icon('chevron-right')}</button><button type="button" class="sd-learning" data-action="privacy"><span>${icon('brain')}</span><span class="sd-learn-text">Learning your normal · ${S.learning.day}/${S.learning.total}${S.learning.paused ? ' · paused' : ''}</span><span class="sd-learn-bar"><i style="width:${S.learning.day / S.learning.total * 100}%"></i></span>${icon('chevron-right')}</button></div><div class="sd-section sd-card sd-read"><div class="sd-read-head"><span class="sd-icon-disc">${icon('activity')}</span><div class="sd-read-copy"><h3>Check in?</h3><p>24 min past your usual time.</p></div></div><div class="sd-card-actions"><button type="button" class="sd-mini-btn" data-action="checkin">${icon('message-circle')}Preview</button><button type="button" class="sd-why" data-action="why">Why? ${icon('chevron-right')}</button></div></div>${active ? `<div class="sd-section sd-card sd-active-plan"><div class="sd-active-top"><span class="sd-pill">${icon('circle-check')}ACTIVE</span></div><div class="sd-active-title">${esc(active.title)}</div><div class="sd-active-sub">${esc(active.next)}</div><div class="sd-card-actions"><button type="button" class="sd-mini-btn" data-action="checkin">Preview check-in</button><button type="button" class="sd-why" data-action="end-plan">End</button></div></div>` : ''}<button type="button" class="sd-circle" data-action="circle"><span class="sd-avatars">${S.contacts.map(c => `<span class="sd-avatar">${esc(c.initial)}</span>`).join('')}</span><span class="sd-circle-copy"><strong>Your circle</strong><span>${S.contacts.length ? S.contacts.map(c => esc(c.name)).join(' + ') : 'No one yet'}</span></span>${icon('chevron-right')}</button></div>`;
  }

  function planCard(kind) {
    const data = kind === 'checkin'
      ? { title: 'Stay in touch', steps: ['Check in with you', 'Wait 5 minutes', 'Ask Ma if you go quiet'] }
      : { title: 'Get home safely', steps: ['Safe journey to Home', 'Check in at 9:05 PM', 'Ask Ma if you go quiet'] };
    return `<div class="sd-plan-card"><div class="sd-plan-top"><span class="sd-icon-disc">${icon(kind === 'checkin' ? 'timer' : 'route')}</span><div><strong>${data.title}</strong><small>Preview this plan</small></div></div><ul class="sd-plan-steps">${data.steps.map(step => `<li>${icon('check')}<span>${step}</span></li>`).join('')}</ul><div class="sd-plan-actions"><button type="button" class="sd-start" data-action="plan:${kind}">Start plan</button><button type="button" data-action="plan:${kind}">Adjust</button></div></div>`;
  }
  function renderMessage(m) {
    if (m.from === 'user') return `<div class="sd-msg user"><div class="sd-bubble"><p>${esc(m.text)}</p></div></div>`;
    return `<div class="sd-msg shadow"><span class="sd-ai-mark">${icon('sparkles')}</span><div class="sd-bubble"><p>${esc(m.text)}</p>${m.plan ? planCard(m.plan) : ''}${m.actions && m.actions.length ? `<div class="sd-msg-actions">${m.actions.map(a => `<button type="button" class="${a.primary ? 'sd-primary-small' : ''}" data-action="${a.action}">${a.label}</button>`).join('')}</div>` : ''}</div></div>`;
  }
  function chat() {
    return `${heading('Chat', 'chat')}${offlineBanner()}<div class="sd-chat"><div class="sd-thread" id="sd-thread">${S.messages.map(renderMessage).join('')}${S.typing ? `<div class="sd-typing" aria-label="Shadow is thinking"><i></i><i></i><i></i></div>` : ''}</div><div class="sd-quick-row">${btn('Get me home', 'ask:home')}${btn('I feel unsafe', 'ask:unsafe')}${btn('Start check-in', 'ask:checkin')}</div><form class="sd-composer" data-form="chat"><input name="prompt" type="text" autocomplete="off" placeholder="Tell Shadow what you need..." aria-label="Message Shadow"/><button type="button" class="sd-mic" data-action="voice" aria-label="Voice">${icon('mic')}</button><button type="submit" class="sd-send" aria-label="Send message">${icon('arrow-up')}</button></form></div>`;
  }

  function toolListHTML() {
    const q = S.toolQuery.trim().toLowerCase();
    const matches = TOOLS.filter(tool => q ? (tool.name + ' ' + tool.cat).toLowerCase().includes(q) : tool.cat === S.toolCat);
    if (!matches.length) return `<div class="sd-empty">${icon('search')}No tools here.</div>`;
    return `<div class="sd-tool-grid">${matches.map(tool => `<button type="button" class="sd-tool" data-action="tool:${tool.id}"><span class="sd-tool-icon">${icon(tool.icon)}</span><span>${tool.name}</span></button>`).join('')}</div>`;
  }
  function tools() {
    const cats = ['Manual', 'Everyday', 'Protection', 'People', 'Help'];
    return `${heading('Tools', 'tools')}${offlineBanner()}<div class="sd-tool-search">${icon('search')}<input type="search" data-tool-search placeholder="Search tools" aria-label="Search tools" value="${esc(S.toolQuery)}"/></div><div class="sd-cats" aria-label="Tool categories">${cats.map(c => `<button type="button" class="sd-cat" data-action="cat:${c}" aria-pressed="${S.toolCat === c && !S.toolQuery}">${c}</button>`).join('')}</div><div class="sd-tool-head"><span>${S.toolQuery ? 'RESULTS' : S.toolCat.toUpperCase()}</span><span>${S.toolQuery ? TOOLS.filter(x => (x.name + ' ' + x.cat).toLowerCase().includes(S.toolQuery.toLowerCase())).length : TOOLS.filter(x => x.cat === S.toolCat).length} tools</span></div><div id="sd-tool-list">${toolListHTML()}</div>`;
  }

  function plans() {
    return `${heading('Plans', 'plans')}${offlineBanner()}${S.plan ? `<div class="sd-card sd-active-plan"><div class="sd-active-top"><span class="sd-pill">${icon('circle-check')}ACTIVE</span><span class="sd-details-link">${esc(S.plan.next)}</span></div><div class="sd-active-title">${esc(S.plan.title)}</div><div class="sd-card-actions"><button type="button" class="sd-mini-btn" data-action="checkin">Preview</button><button type="button" class="sd-why" data-action="end-plan">End plan</button></div></div>` : ''}<div class="sd-section sd-escalation"><h3>How Shadow escalates</h3><div class="sd-path"><div class="sd-path-node"><span class="sd-node-icon">${icon('message-circle')}</span><b>Ask me</b></div><div class="sd-path-arrow">${icon('chevron-right')}</div><div class="sd-path-node"><span class="sd-node-icon">${icon('users')}</span><b>Ask circle</b></div><div class="sd-path-arrow">${icon('chevron-right')}</div><div class="sd-path-node"><span class="sd-node-icon">${icon('siren')}</span><b>Emergency</b></div></div><p style="font-size:10px;margin-top:8px">AI can ask. Only your plan can escalate.</p></div><div class="sd-section"><div class="sd-plan-list"><button type="button" class="sd-plan-row" data-action="plan:home"><span class="sd-icon-disc">${icon('route')}</span><span class="sd-plan-copy"><strong>Get home safely</strong></span><span class="sd-plan-state">${S.plan?.id === 'home' ? 'ACTIVE' : 'READY'}</span>${icon('chevron-right')}</button><button type="button" class="sd-plan-row" data-action="plan:checkin"><span class="sd-icon-disc">${icon('timer')}</span><span class="sd-plan-copy"><strong>Stay in touch</strong></span><span class="sd-plan-state">${S.plan?.id === 'checkin' ? 'ACTIVE' : 'READY'}</span>${icon('chevron-right')}</button><button type="button" class="sd-plan-row" data-action="plan:local"><span class="sd-icon-disc">${icon('wifi-off')}</span><span class="sd-plan-copy"><strong>Offline check-in</strong></span><span class="sd-plan-state off">LOCAL</span>${icon('chevron-right')}</button></div></div><button type="button" class="sd-wide-btn" data-action="ask:plan">${icon('sparkles')}Create a plan with Shadow</button>`;
  }

  function settings() {
    return `${heading('Settings', 'settings')}<div class="sd-settings-sec"><h3>Shadow</h3><div class="sd-setting-card"><button type="button" class="sd-setting-row" data-action="privacy"><span class="sd-icon-disc">${icon('brain')}</span><span class="sd-setting-copy"><strong>Memory & learning</strong></span><span class="sd-setting-value">${S.learning.day}/${S.learning.total}</span>${icon('chevron-right')}</button><div style="padding:10px 12px"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><strong style="font-size:12px">Learning</strong><span class="sd-switch"><input type="checkbox" data-setting="learning" ${S.learning.paused ? '' : 'checked'} aria-label="Learning your normal"/><span></span></span></div><div class="sd-progress"><i style="width:${S.learning.day / S.learning.total * 100}%"></i></div></div><div class="sd-setting-row"><span class="sd-icon-disc">${icon('volume-2')}</span><span class="sd-setting-copy"><strong>Speak replies</strong></span><span class="sd-switch"><input type="checkbox" data-setting="voice" ${S.voiceReplies ? 'checked' : ''} aria-label="Speak replies"/><span></span></span></div></div></div><div class="sd-settings-sec"><h3>Theme</h3><div class="sd-setting-card"><div class="sd-setting-row"><span class="sd-icon-disc">${icon('sun')}</span><span class="sd-setting-copy"><strong>Appearance</strong></span><span class="sd-seg"><button type="button" data-action="theme:light" aria-pressed="${S.theme === 'light'}">Light</button><button type="button" data-action="theme:dark" aria-pressed="${S.theme === 'dark'}">Dark</button></span></div></div></div><div class="sd-settings-sec"><h3>Always available</h3><div class="sd-setting-card"><button type="button" class="sd-setting-row" data-action="manual"><span class="sd-icon-disc">${icon('wifi-off')}</span><span class="sd-setting-copy"><strong>Manual tools</strong></span><span class="sd-setting-value">Offline</span>${icon('chevron-right')}</button><button type="button" class="sd-setting-row" data-action="details:settings"><span class="sd-icon-disc">${icon('info')}</span><span class="sd-setting-copy"><strong>How Shadow works</strong></span>${icon('chevron-right')}</button></div></div>`;
  }

  function render() {
    phone.dataset.theme = S.theme;
    body.classList.toggle('is-chat', S.screen === 'chat');
    renderTopbar();
    const screens = { home, chat, tools, plans, settings };
    body.innerHTML = screens[S.screen]();
    renderNav();
    renderSheet();
    refreshIcons();
    if (S.screen === 'chat') requestAnimationFrame(scrollThread);
  }
  function scrollThread() {
    const thread = document.getElementById('sd-thread');
    if (thread) thread.scrollTop = thread.scrollHeight;
  }

  function openSheet(sheet) {
    returnFocus = document.activeElement;
    S.sheet = sheet;
    renderSheet();
    refreshIcons();
    requestAnimationFrame(() => overlay.querySelector('.sd-sheet')?.focus());
  }
  function closeSheet() {
    const refreshPage = S.sheet?.type === 'contact' || S.sheet?.type === 'privacy';
    S.sheet = null;
    renderSheet();
    if (refreshPage) render();
    if (returnFocus && returnFocus.isConnected) returnFocus.focus();
    else topbar.querySelector('button')?.focus();
  }
  function setInert(state) {
    for (const el of [topbar, body, nav]) if (el) el.inert = state;
  }
  function sheetFrame(title, content, extra = '') {
    return `<section class="sd-sheet" role="dialog" aria-modal="true" aria-labelledby="sd-sheet-title" tabindex="-1"><div class="sd-grab" aria-hidden="true"></div><div class="sd-sheet-head"><h2 id="sd-sheet-title">${title}</h2><button type="button" class="sd-close" data-action="close-sheet" aria-label="Close">${icon('x')}</button></div>${content}${extra}</section>`;
  }

  function toolById(id) { return TOOLS.find(tool => tool.id === id); }
  function detailFor(key) {
    if (key.startsWith('tool:')) {
      const tool = toolById(key.slice(5));
      if (!tool) return PAGE_DETAILS.home;
      return {
        title: tool.name,
        rows: [
          ['info', 'What it does', tool.detail],
          ['wifi-off', 'Offline', tool.offline],
          ['hand', 'Manual fallback', tool.manual]
        ],
        limit: 'Needs the permissions and services available on your phone.'
      };
    }
    return PAGE_DETAILS[key] || PAGE_DETAILS.home;
  }
  function detailBody(data) {
    return `<div>${data.rows.map(([glyph, title, text]) => `<div class="sd-detail-row"><span class="sd-icon-disc">${icon(glyph)}</span><div><b>${esc(title)}</b><p>${esc(text)}</p></div></div>`).join('')}</div><p class="sd-limit">${esc(data.limit)}</p><div class="sd-sheet-actions"><button type="button" class="sd-soft-btn" data-action="close-sheet">Close</button></div>`;
  }

  function manualSheetContent() {
    return `<p>Works without internet or GPS.</p><div class="sd-form-row"><label for="sd-manual-location">Where I am</label><input id="sd-manual-location" data-manual-location type="text" maxlength="80" placeholder="Landmark, road, or area" value="${esc(S.manualLocation)}"/></div><h3>Emergency numbers</h3><div class="sd-card" style="box-shadow:none;background:var(--surface-2)"><div class="sd-num-row"><span class="sd-num">999</span><span class="sd-num-copy"><b>Emergency</b><span>National emergency service</span></span><button type="button" class="sd-copy-btn" data-action="copy:999">Copy</button></div><div class="sd-num-row"><span class="sd-num">109</span><span class="sd-num-copy"><b>Violence against women and children</b><span>Support and referral</span></span><button type="button" class="sd-copy-btn" data-action="copy:109">Copy</button></div><div class="sd-num-row"><span class="sd-num">1098</span><span class="sd-num-copy"><b>Child helpline</b><span>Support for children</span></span><button type="button" class="sd-copy-btn" data-action="copy:1098">Copy</button></div></div><h3>Message Ma</h3><div class="sd-msg-preview"><small>SMS PREVIEW</small>${esc(helpMessage())}</div><div class="sd-sheet-actions"><button type="button" class="sd-primary-btn" data-action="preview-sms">${icon('message-square')}Send SMS</button><button type="button" class="sd-soft-btn" data-action="copy:welfare">${icon('copy')}Copy welfare check</button></div><p class="sd-footer-note">${icon('info')}SMS dispatch is simulated in this prototype.</p>`;
  }

  function protectionPreview(sheet) {
    const shake = sheet.toolId === 'shake';
    const tool = toolById(sheet.toolId);
    const details = btn('Details', `details:tool:${tool.id}`, 'sd-link-btn', 'info');
    const previewNote = '<p class="sd-footer-note">Frontend simulation · no sensor or microphone is used. No SMS is sent.</p>';
    if (sheet.stage === 'result') {
      if (shake) {
        return sheetFrame(tool.name, `<span class="sd-pill">Simulated SMS attempt</span><div class="sd-msg-preview"><small>TRUSTED CONTACT · MA (SAMPLE)</small>I need help. I’m near the campus library. Please call me.</div><p>On Android, this gesture can trigger SMS when Shake-to-SOS is enabled and trusted contacts, SMS permission and cellular service are available.</p><div class="sd-sheet-actions">${btn('Done', 'close-sheet', 'sd-primary-btn')}${details}</div>${previewNote}`);
      }
      return sheetFrame(tool.name, `<span class="sd-pill">Possible distress sound</span><p>On Android, YAMNet can flag a sound for review. Here you can choose whether to open SOS review.</p><div class="sd-sheet-actions">${btn('Review SOS', 'sos', 'sd-primary-btn', 'siren')}${btn('Dismiss', 'close-sheet', 'sd-soft-btn')}${details}</div>${previewNote}`);
    }
    const description = shake
      ? 'Three deliberate shakes can trigger an emergency SMS on Android after you enable the gesture and set up trusted contacts.'
      : 'The Android app can flag possible distress sounds on-device during an opted-in session, then ask whether you want SOS review.';
    const label = shake ? 'Simulate three shakes' : 'Simulate distress sound';
    return sheetFrame(tool.name, `<p>${description}</p><div class="sd-sheet-actions">${btn(label, 'simulate-protection', 'sd-primary-btn', tool.icon)}${details}</div>${previewNote}`);
  }

  function renderSheet() {
    const restoreFocus = overlay.contains(document.activeElement);
    const sheet = S.sheet;
    overlay.hidden = !sheet;
    setInert(!!sheet);
    if (!sheet) { overlay.innerHTML = ''; return; }
    let html = '';
    if (sheet.type === 'details') {
      const data = detailFor(sheet.key);
      html = sheetFrame(esc(data.title), detailBody(data));
    } else if (sheet.type === 'voice') {
      html = sheetFrame('Talk to Shadow',
        `<div class="sd-voice-orb">${icon('mic')}</div><div class="sd-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><p class="sd-voice-status">${sheet.stage === 'listening' ? 'Previewing speech…' : 'Sample transcript'}</p>${sheet.stage === 'heard' ? `<div class="sd-transcript">“${esc(sheet.transcript)}”</div><div class="sd-sheet-actions"><button type="button" class="sd-primary-btn" data-action="voice-send">${icon('arrow-up')}Send to Shadow</button><button type="button" class="sd-link-btn" data-action="voice-again">Try again</button></div>` : `<p style="text-align:center;font-size:9px;margin-top:6px">Or type instead.</p><button type="button" class="sd-link-btn" style="width:100%" data-action="voice-type">Type a message</button>`}`);
    } else if (sheet.type === 'checkin') {
      const { wait, share, welfare } = S.plan ?? { wait: 5, share: false, welfare: true };
      if (sheet.stage === 'safe') {
        html = sheetFrame('Good.', `<p>I’ll give you space. Your plan stays active.</p><div class="sd-sheet-actions"><button type="button" class="sd-primary-btn" data-action="close-sheet">Back to Shadow</button></div>`);
      } else if (sheet.stage === 'help') {
        html = sheetFrame('I’m with you.', `<p>Who should I ask?</p><div class="sd-sheet-actions"><button type="button" class="sd-danger-btn" data-action="share:ma">${icon('message-circle')}Message Ma</button><button type="button" class="sd-soft-btn" data-action="share:ayesha">${icon('user-round')}Message Ayesha</button><button type="button" class="sd-soft-btn" data-action="manual">${icon('wifi-off')}Manual options</button><button type="button" class="sd-link-btn" data-action="close-sheet">Stay with Shadow</button></div>`);
      } else if (sheet.stage === 'escalated' && !welfare) {
        html = sheetFrame('No reply', `<p>This check-in stays private. No welfare message was prepared.</p><div class="sd-sheet-actions"><button type="button" class="sd-mint-btn" data-action="checkin-stop">I’m safe — stop</button></div>`);
      } else if (sheet.stage === 'escalated') {
        html = sheetFrame('Welfare check ready', `<p>No reply for ${wait} minutes. Review the sample message for Ma.</p><div class="sd-msg-preview"><small>TO MA</small>${esc(welfareMessage(share))}</div><div class="sd-timeline"><div class="sd-tl-item done"><span class="sd-tl-dot"></span><b>Asked you</b><span>8:41 PM</span></div><div class="sd-tl-item done"><span class="sd-tl-dot"></span><b>No reply · ${wait} min</b></div><div class="sd-tl-item now"><span class="sd-tl-dot"></span><b>Ask Ma</b><span>Sample message · nothing sent</span></div></div><div class="sd-sheet-actions"><button type="button" class="sd-mint-btn" data-action="checkin-stop">${icon('check')}I’m safe — stop</button><button type="button" class="sd-danger-btn" data-action="manual">${icon('wifi-off')}Manual options</button><button type="button" class="sd-link-btn" data-action="close-sheet">Close</button></div>`);
      } else {
        html = sheetFrame('Are you okay?', `<p>You’re <strong>24 minutes past</strong> your usual time.</p><div class="sd-sheet-actions"><button type="button" class="sd-mint-btn" data-action="checkin-safe">${icon('check')}I’m okay</button><button type="button" class="sd-danger-btn" data-action="checkin-help">${icon('message-circle')}I need help</button><button type="button" class="sd-soft-btn" data-action="checkin-unsure">Not sure — stay with me</button></div><p class="sd-footer-note">${icon('clock')} ${welfare ? `After ${wait} min, preview a welfare message for Ma.` : 'This check-in stays private.'}</p><div style="display:flex;gap:2px;flex-wrap:wrap"><button type="button" class="sd-link-btn" data-action="why">Why this check-in</button><button type="button" class="sd-link-btn" data-action="checkin-noreply">Preview no reply</button></div>`);
      }
    } else if (sheet.type === 'why') {
      html = sheetFrame('Why a check-in?', `<p>Three signals. Not a verdict.</p><div class="sd-card" style="margin-top:8px;box-shadow:none;background:var(--surface-2)"><div class="sd-signal"><span class="sd-icon-disc">${icon('clock')}</span><div><b>24 min past usual time</b><span>Your route normally ends at 8:17 PM.</span></div></div><div class="sd-signal"><span class="sd-icon-disc">${icon('map-pin')}</span><div><b>No movement</b><span>Near the end of your route.</span></div></div><div class="sd-signal"><span class="sd-icon-disc">${icon('message-circle')}</span><div><b>No reply</b><span>5 minutes since the nudge.</span></div></div></div><div class="sd-sheet-actions"><button type="button" class="sd-primary-btn" data-action="why-normal">${icon('check')}That’s normal — teach Shadow</button><button type="button" class="sd-soft-btn" data-action="checkin">See the check-in</button></div><p class="sd-footer-note">${icon('brain')} Shadow can be wrong. Correct it, pause learning, or delete patterns.</p>`);
    } else if (sheet.type === 'plan') {
      const p = sheet.plan;
      html = sheetFrame(p.title, `<div class="sd-timeline"><div class="sd-tl-item done"><span class="sd-tl-dot"></span><b>Check in with you</b><span>Today · 9:05 PM</span></div><div class="sd-tl-item"><span class="sd-tl-dot"></span><b>Wait</b><span>Grace period</span></div><div class="sd-tl-item"><span class="sd-tl-dot"></span><b>${p.welfare ? 'Ask Ma' : 'Stay private'}</b><span>${p.welfare && p.share ? 'Review a draft with your written location' : p.welfare ? 'Review a draft without location' : 'No welfare draft'}</span></div></div><h3>Grace period</h3><div class="sd-choice-row">${[2, 5, 10].map(n => `<button type="button" class="sd-choice" data-action="wait:${n}" aria-pressed="${p.wait === n}">${n} min</button>`).join('')}</div><label class="sd-setting-row" style="padding-left:0;padding-right:0;margin-top:8px"><span class="sd-icon-disc">${icon('map-pin')}</span><span class="sd-setting-copy"><strong>Share last location</strong></span><span class="sd-switch"><input type="checkbox" data-setting="share" ${p.id === 'local' ? 'disabled' : ''} ${p.share ? 'checked' : ''} aria-label="Share last location"/><span></span></span></label><label class="sd-setting-row" style="padding-left:0;padding-right:0"><span class="sd-icon-disc">${icon('users')}</span><span class="sd-setting-copy"><strong>Ask Ma first</strong></span><span class="sd-switch"><input type="checkbox" data-setting="welfare" ${p.id === 'local' ? 'disabled' : ''} ${p.welfare ? 'checked' : ''} aria-label="Ask Ma first"/><span></span></span></label><div class="sd-sheet-actions"><button type="button" class="sd-primary-btn" data-action="start-plan">${icon('play')}Start plan</button><button type="button" class="sd-link-btn" data-action="close-sheet">Not now</button></div><p class="sd-footer-note">${icon('info')} AI confidence alone never triggers SOS.</p>`);
    } else if (sheet.type === 'sos') {
      html = sheetFrame('Emergency', `<p>Use these manually if you cannot use the app.</p><div class="sd-card" style="box-shadow:none;background:var(--surface-2);margin-top:6px"><div class="sd-num-row"><span class="sd-num">999</span><span class="sd-num-copy"><b>Emergency</b></span><button type="button" class="sd-copy-btn" data-action="copy:999">Copy</button></div><div class="sd-num-row"><span class="sd-num">109</span><span class="sd-num-copy"><b>Violence against women and children</b></span><button type="button" class="sd-copy-btn" data-action="copy:109">Copy</button></div><div class="sd-num-row"><span class="sd-num">1098</span><span class="sd-num-copy"><b>Child helpline</b></span><button type="button" class="sd-copy-btn" data-action="copy:1098">Copy</button></div></div><div class="sd-msg-preview"><small>MESSAGE MA</small>${esc(helpMessage())}</div><div class="sd-sheet-actions"><button type="button" class="sd-danger-btn" data-action="preview-sms">${icon('message-square')}Send SMS</button><button type="button" class="sd-soft-btn" data-action="manual">${icon('wifi-off')}Manual tools</button><button type="button" class="sd-link-btn" data-action="close-sheet">Stay with Shadow</button></div><p class="sd-footer-note">${icon('info')} Dial emergency numbers from your phone. SMS dispatch is simulated here.</p>`);
    } else if (sheet.type === 'share') {
      const who = sheet.who === 'ayesha' ? 'Ayesha' : 'Ma';
      html = sheetFrame(`Message ${who}`, `<p>This is a welfare check, not live tracking.</p><div class="sd-msg-preview"><small>TO ${who.toUpperCase()}</small>${esc(welfareMessage())}</div><div class="sd-sheet-actions"><button type="button" class="sd-primary-btn" data-action="preview-sms">${icon('message-square')}Send SMS</button><button type="button" class="sd-soft-btn" data-action="manual">${icon('pencil')}Add my location</button><button type="button" class="sd-link-btn" data-action="close-sheet">Cancel</button></div><p class="sd-footer-note">${icon('info')} SMS dispatch is simulated in this prototype.</p>`);
    } else if (sheet.type === 'offline-map') {
      const back = sheet.fromRide ? btn('Back to Ride Safety', 'tool:ride', 'sd-soft-btn', 'arrow-left') : '';
      html = sheetFrame('Offline Map', `<figure class="sd-map-figure"><figcaption>Sample campus route · Campus gate to Library</figcaption></figure><p>Illustrative map saved with this prototype.</p><div class="sd-sheet-actions">${back}${btn('Done', 'close-sheet', 'sd-primary-btn')}</div>`);
    } else if (sheet.type === 'manual') {
      html = sheetFrame('Manual tools', manualSheetContent());
    } else if (sheet.type === 'privacy') {
      html = sheetFrame('What Shadow knows', `<div class="sd-card" style="box-shadow:none;background:var(--surface-2)"><div class="sd-signal"><span class="sd-icon-disc">${icon('house')}</span><div><b>Places</b><span>Home · University · usual route</span></div></div><div class="sd-signal"><span class="sd-icon-disc">${icon('users')}</span><div><b>People</b><span>Ma · Ayesha</span></div></div><div class="sd-signal"><span class="sd-icon-disc">${icon('clock')}</span><div><b>Patterns</b><span>Travel time · check-in rhythm</span></div></div><div class="sd-signal"><span class="sd-icon-disc">${icon('shield-check')}</span><div><b>Never</b><span>Audio · message content · browsing</span></div></div></div><div class="sd-sheet-actions"><button type="button" class="sd-soft-btn" data-action="pause-learning">${S.learning.paused ? 'Resume learning' : 'Pause learning'}</button><button type="button" class="sd-soft-btn" data-action="delete-patterns">${icon('trash-2')}Delete learned patterns</button><button type="button" class="sd-link-btn" data-action="close-sheet">Done</button></div><p class="sd-footer-note">${icon('info')} Keep routine learning on-device. In this concept, no signals are collected.</p>`);
    } else if (sheet.type === 'circle') {
      html = sheetFrame('Your circle', `<p>Shadow asks for a welfare check — not a live feed.</p><div class="sd-card" style="margin-top:8px;box-shadow:none;background:var(--surface-2)">${S.contacts.map(c => `<div class="sd-contact"><span class="sd-avatar">${esc(c.initial)}</span><span class="sd-contact-copy"><strong>${esc(c.name)}</strong><span>${esc(c.relation)}</span></span><span class="sd-role">${c.id === 'ma' ? 'PRIMARY' : 'BACKUP'}</span></div>`).join('')}</div>${addingContact ? `<form data-form="contact" class="sd-form-row"><label for="sd-new-contact">Name</label><input id="sd-new-contact" name="name" type="text" maxlength="30" placeholder="Name" required autocomplete="off"/><button type="submit" class="sd-primary-btn" style="min-height:44px">${icon('plus')}Add person</button></form>` : `<button type="button" class="sd-wide-btn" data-action="add-contact">${icon('plus')}Add someone</button>`}<div class="sd-sheet-actions"><button type="button" class="sd-soft-btn" data-action="share:ma">${icon('message-circle')}Message Ma</button><button type="button" class="sd-link-btn" data-action="close-sheet">Done</button></div>`);
    } else if (sheet.type === 'tool' && (sheet.toolId === 'shake' || sheet.toolId === 'sound')) {
      html = protectionPreview(sheet);
    } else if (sheet.type === 'tool') {
      const tool = toolById(sheet.toolId);
      let primary = '';
      if (tool?.id === 'journey') primary = `<button type="button" class="sd-primary-btn" data-action="plan:home">${icon('route')}Start journey</button>`;
      else if (tool?.id === 'timer' || tool?.id === 'manual-checkin') primary = `<button type="button" class="sd-primary-btn" data-action="plan:${tool.id === 'manual-checkin' ? 'local' : 'checkin'}">${icon('timer')}Start check-in</button>`;
      else if (tool?.id === 'fake') primary = `<button type="button" class="sd-primary-btn" data-action="fake">${icon('phone-incoming')}Schedule call</button>`;
      else if (tool?.id === 'circle') primary = `<button type="button" class="sd-primary-btn" data-action="circle">${icon('users')}Open circle</button>`;
      else if (tool?.id === 'manual-numbers' || tool?.id === 'manual-message' || tool?.id === 'manual-place') primary = `<button type="button" class="sd-primary-btn" data-action="manual">${icon('wifi-off')}Open manual tools</button>`;
      else primary = `<button type="button" class="sd-primary-btn" data-action="ask-tool:${tool?.id}">${icon('sparkles')}Ask Shadow to set up</button>`;
      const alternative = tool?.id === 'ride'
        ? btn('View offline map', 'offline-map', 'sd-soft-btn', 'map')
        : btn('Manual alternative', 'manual', 'sd-soft-btn', 'wifi-off');
      html = sheetFrame(tool ? esc(tool.name) : 'Tool', `<div class="sd-sheet-actions" style="margin-top:2px">${primary}${alternative}<button type="button" class="sd-link-btn" data-action="details:tool:${tool?.id}">${icon('info')}Details</button></div>`);
    } else if (sheet.type === 'fake') {
      const f = S.fake;
      if (f.stage === 'ringing') {
        html = sheetFrame('Incoming call', `<div class="sd-voice-orb" style="width:96px;height:96px">${icon('user-round')}</div><p style="text-align:center;font-size:18px;color:var(--ink);font-weight:700">${esc(f.caller)}</p><p style="text-align:center">${esc(fakeCallMessage())}</p><div class="sd-sheet-actions"><button type="button" class="sd-mint-btn" data-action="fake-answer">${icon('phone')}Answer</button><button type="button" class="sd-danger-btn" data-action="fake-end">${icon('phone-off')}Decline</button></div>`);
      } else if (f.stage === 'connected') {
        html = sheetFrame('Call connected', `<p style="text-align:center;font-size:18px;color:var(--ink);font-weight:700">${esc(f.caller)}</p><p style="text-align:center">Use this to step away.</p><div class="sd-sheet-actions"><button type="button" class="sd-danger-btn" data-action="fake-end">${icon('phone-off')}End call</button></div>`);
      } else {
        html = sheetFrame('Schedule a call', `<p>Pick a delay.</p><div class="sd-choice-row">${[5, 15, 30, 60].map(n => `<button type="button" class="sd-choice" data-action="fake-delay:${n}" aria-pressed="${f.delay === n}">${n === 60 ? '1 min' : n + ' sec'}</button>`).join('')}</div><div class="sd-sheet-actions"><button type="button" class="sd-primary-btn" data-action="fake-start">${icon('phone')}Schedule</button><button type="button" class="sd-link-btn" data-action="close-sheet">Cancel</button></div>`);
      }
    }
    overlay.innerHTML = html;
    const mapFigure = overlay.querySelector('.sd-map-figure');
    if (mapFigure) {
      offlineMapArt.hidden = false;
      mapFigure.prepend(offlineMapArt);
    }
    if (restoreFocus) overlay.querySelector('.sd-sheet')?.focus();
  }

  function addShadowMessage(text, actions = [], plan = null) {
    S.messages.push({ from: 'shadow', text, actions, plan });
  }
  function replyFor(text) {
    const l = text.toLowerCase();
    if (S.offline) {
      return { text: 'I’m offline. I can still start a local check-in or prepare a message.', actions: [{ label: 'Offline check-in', action: 'plan:local', primary: true }, { label: 'Manual tools', action: 'manual' }] };
    }
    if (/(create|make|build).*(plan|safety)/.test(l)) return { text: 'Tell me the situation. I’ll turn it into a plan you approve.', actions: [{ label: 'See plans', action: 'nav:plans', primary: true }] };
    if (/(home|journey|route|walk|rickshaw|cng|bus)/.test(l)) return { text: 'I can set up a safe journey with a check-in.', plan: 'home' };
    if (/(check|timer|late|quiet)/.test(l)) return { text: 'Preview a check-in and review what you could send to Ma if you miss it.', plan: 'checkin' };
    if (/(unsafe|scared|afraid|not safe|help me|emergency)/.test(l)) return { text: 'I’m with you. You choose the next step.', actions: [{ label: 'Stay with me', action: 'checkin', primary: true }, { label: 'Message Ma', action: 'share:ma' }, { label: 'Manual tools', action: 'manual' }] };
    if (/(share|location|ma|mother|circle|family)/.test(l)) return { text: 'I’ll prepare a welfare message with your location.', actions: [{ label: 'Message Ma', action: 'share:ma', primary: true }, { label: 'Your circle', action: 'circle' }] };
    if (/(sos|danger)/.test(l)) return { text: 'Use SOS for numbers and a ready message.', actions: [{ label: 'Open SOS', action: 'sos', primary: true }] };
    if (/(fake|call me|phone)/.test(l)) return { text: 'I can schedule a simulated call.', actions: [{ label: 'Schedule call', action: 'fake', primary: true }] };
    if (/(offline|internet|network|signal)/.test(l)) return { text: 'Manual tools work without internet or GPS.', actions: [{ label: 'Manual tools', action: 'manual', primary: true }] };
    return { text: 'I help with safety tools. Try one of these.', actions: [{ label: 'Get me home', action: 'ask:home', primary: true }, { label: 'I feel unsafe', action: 'ask:unsafe' }, { label: 'Manual tools', action: 'manual' }] };
  }
  function askShadow(text) {
    if (!text.trim()) return;
    S.messages.push({ from: 'user', text: text.trim() });
    S.typing = true;
    S.sheet = null;
    S.screen = 'chat';
    render();
    clearTimeout(replyTimer);
    replyTimer = setTimeout(() => {
      const reply = replyFor(text);
      S.typing = false;
      addShadowMessage(reply.text, reply.actions || [], reply.plan || null);
      render();
    }, 650);
  }
  function answerQuick(kind) {
    const prompts = {
      home: 'Get me home safely and check on me.',
      unsafe: 'I feel unsafe.',
      checkin: 'Start a check-in.',
      plan: 'Help me create a safety plan.'
    };
    if (prompts[kind]) askShadow(prompts[kind]);
  }
  function openVoice() {
    clearTimeout(voiceTimer);
    openSheet({ type: 'voice', stage: 'listening', transcript: '' });
    voiceTimer = setTimeout(() => {
      if (S.sheet?.type !== 'voice') return;
      S.sheet.stage = 'heard';
      S.sheet.transcript = 'Take me home safely and check on me.';
      renderSheet();
      refreshIcons();
      requestAnimationFrame(() => overlay.querySelector('[data-action="voice-send"]')?.focus());
    }, 1500);
  }
  function openPlan(id) {
    const title = id === 'checkin' ? 'Stay in touch' : id === 'local' ? 'Offline check-in' : 'Get home safely';
    openSheet({ type: 'plan', plan: { id, title, wait: 5, share: id !== 'local', welfare: id !== 'local' } });
  }
  function startPlan() {
    if (!S.sheet || S.sheet.type !== 'plan') return;
    const p = S.sheet.plan;
    S.plan = { ...p, next: p.id === 'local' ? 'Local check-in preview' : 'Next check-in · 9:05 PM' };
    closeSheet();
    render();
    toast('Plan active');
  }
  function openManual() { openSheet({ type: 'manual' }); }
  function startFakeTimer() {
    clearTimeout(fakeTimer);
    const delay = S.fake.delay;
    toast(`Call in ${delay} sec`);
    fakeTimer = setTimeout(() => {
      S.fake.stage = 'ringing';
      openSheet({ type: 'fake' });
    }, delay * 1000);
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    const parts = el.dataset.action.split(':');
    const kind = parts[0];
    const value = parts.slice(1).join(':');
    if (kind === 'nav') { S.screen = value; S.sheet = null; render(); return; }
    if (kind === 'ask') { answerQuick(value); return; }
    if (kind === 'theme') { S.theme = value; saveTheme(); render(); renderSheet(); refreshIcons(); return; }
    if (kind === 'cat') { S.toolCat = value; S.toolQuery = ''; render(); return; }
    if (kind === 'tool') {
      openSheet(value === 'maps' ? { type: 'offline-map' } : { type: 'tool', toolId: value });
      return;
    }
    if (kind === 'plan') { openPlan(value); return; }
    if (kind === 'details') { openSheet({ type: 'details', key: value }); return; }
    if (kind === 'share') { openSheet({ type: 'share', who: value }); return; }
    if (kind === 'copy') {
      if (value === 'welfare') copyText(welfareMessage(), 'Welfare message copied');
      else copyText(value, value + ' copied');
      return;
    }
    if (kind === 'wait') { if (S.sheet?.type === 'plan') { S.sheet.plan.wait = Number(value); renderSheet(); refreshIcons(); } return; }
    if (kind === 'fake-delay') { S.fake.delay = Number(value); renderSheet(); refreshIcons(); return; }
    if (kind === 'ask-tool') {
      const tool = toolById(value);
      closeSheet();
      askShadow(`Set up ${tool?.name || 'this tool'} for me.`);
      return;
    }
    switch (el.dataset.action) {
      case 'back': S.screen = 'home'; render(); break;
      case 'sos': openSheet({ type: 'sos' }); break;
      case 'offline-map': openSheet({ type: 'offline-map', fromRide: true }); break;
      case 'preview-sms': toast('SMS preview only. No message sent.'); break;
      case 'simulate-protection': S.sheet.stage = 'result'; renderSheet(); refreshIcons(); break;
      case 'voice': openVoice(); break;
      case 'voice-again': openVoice(); break;
      case 'voice-type': closeSheet(); S.screen = 'chat'; render(); break;
      case 'voice-send': {
        const transcript = S.sheet?.transcript || 'Take me home safely.';
        closeSheet();
        askShadow(transcript);
        break;
      }
      case 'checkin': openSheet({ type: 'checkin', stage: 'ask' }); break;
      case 'checkin-safe': S.sheet.stage = 'safe'; renderSheet(); refreshIcons(); break;
      case 'checkin-help': S.sheet.stage = 'help'; renderSheet(); refreshIcons(); break;
      case 'checkin-unsure': S.sheet.stage = 'help'; renderSheet(); refreshIcons(); break;
      case 'checkin-noreply': S.sheet.stage = 'escalated'; renderSheet(); refreshIcons(); break;
      case 'checkin-stop': closeSheet(); toast('Check-in stopped'); break;
      case 'why': openSheet({ type: 'why' }); break;
      case 'why-normal': closeSheet(); toast('Noted — that pattern is normal'); break;
      case 'manual': openManual(); break;
      case 'privacy': openSheet({ type: 'privacy' }); break;
      case 'circle': openSheet({ type: 'circle' }); break;
      case 'add-contact': addingContact = true; renderSheet(); refreshIcons(); break;
      case 'close-sheet': closeSheet(); break;
      case 'start-plan': startPlan(); break;
      case 'end-plan': S.plan = null; render(); toast('Plan ended'); break;
      case 'pause-learning': S.learning.paused = !S.learning.paused; renderSheet(); render(); break;
      case 'delete-patterns': S.learning.day = 0; renderSheet(); refreshIcons(); break;
      case 'fake': openSheet({ type: 'fake' }); break;
      case 'fake-start': closeSheet(); startFakeTimer(); break;
      case 'fake-answer': S.fake.stage = 'connected'; renderSheet(); refreshIcons(); break;
      case 'fake-end': clearTimeout(fakeTimer); S.fake.stage = 'idle'; closeSheet(); toast('Call ended'); break;
      default: break;
    }
  });

  root.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.target;
    if (form.dataset.form === 'ask' || form.dataset.form === 'chat') {
      const input = form.querySelector('input[name="prompt"]');
      const value = input?.value?.trim();
      if (value) askShadow(value);
    }
    if (form.dataset.form === 'contact') {
      const input = form.querySelector('input[name="name"]');
      const name = input?.value?.trim();
      if (!name || name.length < 2) { input?.setCustomValidity('Enter a name'); input?.reportValidity(); return; }
      if (S.contacts.length >= 7) { toast('Circle is full'); return; }
      S.contacts.push({ id: 'person-' + Date.now(), name, relation: 'Trusted person', initial: name.slice(0, 1).toUpperCase() });
      addingContact = false;
      renderSheet();
      refreshIcons();
      toast('Person added');
    }
  });

  root.addEventListener('input', event => {
    if (event.target.matches('[data-tool-search]')) {
      S.toolQuery = event.target.value;
      const list = document.getElementById('sd-tool-list');
      if (list) { list.innerHTML = toolListHTML(); refreshIcons(); }
    }
    if (event.target.matches('[data-manual-location]')) {
      S.manualLocation = event.target.value;
      const preview = overlay.querySelector('.sd-msg-preview');
      if (preview) preview.innerHTML = '<small>SMS PREVIEW</small>' + esc(helpMessage());
    }
  });

  root.addEventListener('change', event => {
    const setting = event.target.dataset.setting;
    if (!setting) return;
    if (setting === 'learning') { S.learning.paused = !event.target.checked; render(); toast(S.learning.paused ? 'Learning paused' : 'Learning resumed'); }
    if (setting === 'voice') { S.voiceReplies = event.target.checked; toast(S.voiceReplies ? 'Voice replies on' : 'Voice replies off'); }
    if (S.sheet?.type === 'plan' && (setting === 'share' || setting === 'welfare')) {
      S.sheet.plan[setting] = event.target.checked;
      renderSheet();
      refreshIcons();
      overlay.querySelector(`[data-setting="${setting}"]`)?.focus();
    }
  });

  root.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (S.sheet) { event.preventDefault(); closeSheet(); }
      return;
    }
    if (event.key === 'Tab' && S.sheet) {
      const focusables = [...overlay.querySelectorAll('button, input, select, textarea')].filter(x => !x.disabled && x.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  globalThis.addEventListener('online', () => { S.offline = false; render(); });
  globalThis.addEventListener('offline', () => { S.offline = true; render(); });

  render();
  requestAnimationFrame(refreshIcons);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refreshIcons);
  globalThis.addEventListener('load', refreshIcons);
})();
