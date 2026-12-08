const customerData = {
  'Sharma Electricals': { copy: 'This account is the clearest opportunity to unlock cash today.', confidence: 94, reasons: [['₹', 'red', '₹2,40,000', 'is now 18 days overdue'], ['⌁', 'amber', 'Usually responds on WhatsApp', 'last reply was in Hindi'], ['✓', 'teal', 'No active dispute found', 'from 7 related conversations']] },
  'Maya Retail': { copy: 'A small nudge now can prevent this invoice from slipping.', confidence: 86, reasons: [['₹', 'red', '₹86,400 due tomorrow', 'payment window is closing'], ['⌁', 'amber', 'Promised payment on Friday', 'from the latest conversation'], ['✓', 'teal', 'Order is fully delivered', 'no fulfilment issue found']] },
  'Navrang Foods': { copy: 'The payment looks blocked by one missing delivery confirmation.', confidence: 81, reasons: [['₹', 'red', '₹62,800 is 9 days overdue', 'amount is above your review threshold'], ['□', 'amber', 'Delivery receipt not found', 'in the uploaded documents'], ['✓', 'teal', 'Customer is responsive', 'replied twice this week']] },
  'Kohli Hardware': { copy: 'This account is healthy; a friendly reminder keeps it that way.', confidence: 73, reasons: [['₹', 'red', '₹38,200 due in 3 days', 'still within payment terms'], ['⌁', 'amber', 'Usually pays on time', 'average delay is 1.2 days'], ['✓', 'teal', 'No risk signals found', 'across recent activity']] }
};

const STORAGE_KEY = 'indiflow-workspace-v1';
const CONTEXT_KEY = 'indiflow-context-v1';
const activityList = document.getElementById('activityList');
const baseActivityMarkup = activityList.innerHTML;
const fileInput = document.getElementById('fileInput');
const queueUpdated = document.getElementById('queueUpdated');

const rows = document.querySelectorAll('.queue-row');
const insightName = document.getElementById('insightName');
const insightCopy = document.getElementById('insightCopy');
const reasonList = document.getElementById('reasonList');
const confidenceValue = document.getElementById('confidenceValue');
const confidenceBar = document.getElementById('confidenceBar');
const modal = document.getElementById('modalBackdrop');
const toast = document.getElementById('toast');
const workspaceBtn = document.getElementById('workspaceBtn');
const workspaceMenu = document.getElementById('workspaceMenu');
const profileMenuBtn = document.getElementById('profileMenuBtn');
const profileMenu = document.getElementById('profileMenu');
const settingsBackdrop = document.getElementById('settingsBackdrop');
document.getElementById('modalClose').setAttribute('aria-label', 'Close follow-up draft');
document.getElementById('settingsClose').setAttribute('aria-label', 'Close account settings');
document.getElementById('sieStatusTitle').textContent = window.IndiFlowSIE.enabled ? 'SIE connected' : 'SIE adapter ready';
document.getElementById('sieStatusText').textContent = window.IndiFlowSIE.enabled ? 'Remote inference live' : 'Local fallback active';
let activeCustomer = 'Sharma Electricals';

const customerMessages = {
  'Sharma Electricals': ['Namaste Sharma ji,', '₹2,40,000 ka invoice <strong>INV-1023</strong> 18 din se pending hai. Agar payment process ho gaya ho to transaction details share kar dijiye. Agar koi issue hai, to hum payment schedule discuss kar sakte hain.'],
  'Maya Retail': ['Hello Maya ji,', '₹86,400 ka invoice <strong>INV-1018</strong> kal due hai. Kya payment Friday schedule ke hisaab se process ho jayega? Agar kisi document ki zaroorat ho to bata dijiye.'],
  'Navrang Foods': ['Namaste Navrang team,', '₹62,800 ka invoice <strong>INV-1009</strong> 9 din se pending hai. Kya aap delivery receipt confirm kar sakte hain? Uske baad hum payment ko close kar denge.'],
  'Kohli Hardware': ['Hello Kohli ji,', '₹38,200 ka invoice <strong>INV-0998</strong> 3 din mein due hai. Ek friendly reminder bhej raha hoon taaki payment schedule par rahe.']
};

function setInsight(name) {
  const data = customerData[name];
  activeCustomer = name;
  rows.forEach(row => row.classList.toggle('selected', row.dataset.customer === name));
  insightName.textContent = `Why ${name}?`;
  insightCopy.textContent = data.copy;
  confidenceValue.textContent = `${data.confidence}%`;
  confidenceBar.style.width = `${data.confidence}%`;
  reasonList.innerHTML = data.reasons.map(([icon, color, title, sub]) => `<div><span class="reason-icon ${color}">${icon}</span><p><strong>${title}</strong><small>${sub}</small></p></div>`).join('');
}

rows.forEach(row => row.addEventListener('click', () => setInsight(row.dataset.customer)));

function showModal() {
  const [greeting, body] = customerMessages[activeCustomer];
  document.getElementById('modalIntro').textContent = `Personalized for ${activeCustomer} using invoice terms and recent conversation context.`;
  document.getElementById('messagePreview').innerHTML = `${greeting}<br/><br/>${body}<br/><br/>Dhanyavaad,<br/>Arora Supplies`;
  modal.hidden = false;
  document.getElementById('modalClose').focus();
}
function closeModal() { modal.hidden = true; }
document.getElementById('draftBtn').addEventListener('click', showModal);
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function showToast(message) { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800); }
function togglePopover(button, popover) {
  const willOpen = popover.hidden;
  workspaceMenu.hidden = true;
  profileMenu.hidden = true;
  workspaceBtn.setAttribute('aria-expanded', 'false');
  profileMenuBtn.setAttribute('aria-expanded', 'false');
  popover.hidden = !willOpen;
  button.setAttribute('aria-expanded', String(willOpen));
}
workspaceBtn.addEventListener('click', () => togglePopover(workspaceBtn, workspaceMenu));
profileMenuBtn.addEventListener('click', () => togglePopover(profileMenuBtn, profileMenu));
document.getElementById('newWorkspaceBtn').addEventListener('click', () => { workspaceMenu.hidden = true; workspaceBtn.setAttribute('aria-expanded', 'false'); showToast('Workspace creation will be available in the next release'); });
document.getElementById('settingsBtn').addEventListener('click', () => { const settings = JSON.parse(localStorage.getItem('indiflow-settings-v1') || '{}'); document.getElementById('workspaceName').value = settings.workspaceName || 'Arora Supplies'; document.getElementById('preferredLanguage').value = settings.language || 'Hindi'; document.getElementById('followupWindow').value = settings.followupWindow || 'Same day'; profileMenu.hidden = true; profileMenuBtn.setAttribute('aria-expanded', 'false'); settingsBackdrop.hidden = false; document.getElementById('workspaceName').focus(); });
function closeSettings() { settingsBackdrop.hidden = true; }
document.getElementById('settingsClose').addEventListener('click', closeSettings);
document.getElementById('cancelSettings').addEventListener('click', closeSettings);
settingsBackdrop.addEventListener('click', event => { if (event.target === settingsBackdrop) closeSettings(); });
document.getElementById('saveSettings').addEventListener('click', () => { const settings = { workspaceName: document.getElementById('workspaceName').value.trim() || 'Arora Supplies', language: document.getElementById('preferredLanguage').value, followupWindow: document.getElementById('followupWindow').value }; localStorage.setItem('indiflow-settings-v1', JSON.stringify(settings)); closeSettings(); showToast('Settings saved'); });
document.getElementById('exportBtn').addEventListener('click', () => { const blob = new Blob([JSON.stringify({ ...readWorkspace(), context: getContext(), invoices: getInvoices() }, null, 2)], { type: 'application/json' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'indiflow-workspace.json'; link.click(); URL.revokeObjectURL(link.href); showToast('Workspace data exported'); });
document.addEventListener('click', event => { if (!workspaceBtn.contains(event.target) && !workspaceMenu.contains(event.target)) { workspaceMenu.hidden = true; workspaceBtn.setAttribute('aria-expanded', 'false'); } if (!profileMenuBtn.contains(event.target) && !profileMenu.contains(event.target)) { profileMenu.hidden = true; profileMenuBtn.setAttribute('aria-expanded', 'false'); } });
function readWorkspace() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { activities: [] }; } catch { return { activities: [] }; } }
function saveWorkspace(data) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function getContext() { try { return JSON.parse(localStorage.getItem(CONTEXT_KEY)) || { documents: [], conversations: [] }; } catch { return { documents: [], conversations: [] }; } }
function saveContext(data) { localStorage.setItem(CONTEXT_KEY, JSON.stringify(data)); }
function timeLabel(date = new Date()) { return `Today, ${date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`; }
function addActivity(icon, color, title, detail, status, statusClass = '') {
  const data = readWorkspace();
  data.activities.unshift({ icon, color, title, detail, status, statusClass, at: new Date().toISOString() });
  data.activities = data.activities.slice(0, 8);
  saveWorkspace(data);
  renderActivities();
}
function renderActivities() {
  const data = readWorkspace();
  const generated = data.activities.map(item => `<div class="activity"><span class="activity-mark ${item.color}">${item.icon}</span><p><strong>${item.title}</strong><small>${item.detail} · ${timeLabel(new Date(item.at))}</small></p><span class="activity-status ${item.statusClass}">${item.status}</span></div>`).join('');
  activityList.innerHTML = generated + baseActivityMarkup;
}

function mockWhatsAppSend(customer, message) { return { id: `wa_${Date.now()}`, channel: 'whatsapp', customer, message, status: 'queued', at: new Date().toISOString() }; }
function mockPaymentCheck(invoiceId) { return { id: `pay_${Date.now()}`, invoiceId, provider: 'mock-payment-api', status: 'scheduled', nextCheck: 'tomorrow at 10:00 AM' }; }
document.getElementById('approveMessage').addEventListener('click', () => { const outbound = mockWhatsAppSend(activeCustomer, document.getElementById('messagePreview').innerText); const payment = mockPaymentCheck(customerMessages[activeCustomer]?.[1].match(/INV-\d+/)?.[0] || 'invoice'); addActivity('⌁', 'blue', 'WhatsApp follow-up queued', `${activeCustomer} · ${outbound.id}`, 'Mock sent'); addActivity('₹', 'amber', 'Payment status check scheduled', `${payment.invoiceId} · ${payment.nextCheck}`, 'Mock API'); addActivity('✓', 'green', 'Follow-up approved and scheduled', `${activeCustomer} · 11:30 AM`, 'Scheduled', 'done'); closeModal(); showToast(`Follow-up for ${activeCustomer} queued`); });
document.getElementById('editMessage').addEventListener('click', () => showToast('Message editor is coming next')); 
document.getElementById('uploadBtn').addEventListener('click', () => fileInput.click());
function parseInvoiceDocument(rawText, fileName = '') {
  let data = {};
  try { const parsed = JSON.parse(rawText); data = Array.isArray(parsed) ? parsed[0] || {} : parsed; } catch { /* CSV and plain text use the patterns below. */ }
  const source = `${fileName}\n${rawText}`;
  const id = String(data.invoiceNumber || data.invoice_number || data.invoice || data.id || source.match(/INV[-\s]?[0-9]+/i)?.[0] || '').replace(/\s/g, '').toUpperCase();
  const customer = String(data.customer || data.customerName || data.customer_name || source.match(/(?:customer|client)\s*[:,-]\s*([^\n,]+)/i)?.[1] || '').trim();
  const amountRaw = data.amount || data.total || data.invoiceAmount || source.match(/(?:amount|total|grand total)\s*[:₹$\s]*([0-9,]+(?:\.\d+)?)/i)?.[1] || '';
  const amount = Number(String(amountRaw).replace(/[^0-9.]/g, ''));
  const due = String(data.dueDate || data.due_date || data.due || source.match(/(?:due date|due)\s*[:,-]\s*(\d{4}-\d{2}-\d{2})/i)?.[1] || '').trim();
  if (!id || !customer || !Number.isFinite(amount) || amount <= 0 || !due) return null;
  return { id, customer, amount, due, date: new Date().toISOString().slice(0, 10), status: 'due', note: `Extracted from ${fileName || 'document'}` };
}
fileInput.addEventListener('change', async () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  const text = file.type.startsWith('text/') || /json|csv/.test(file.type) ? await file.text() : '';
  const looksLikeInvoice = /invoice|inv-|amount|due|gst|payment/i.test(`${file.name} ${text}`);
  const extracted = looksLikeInvoice ? parseInvoiceDocument(text, file.name) : null;
  const context = getContext();
  context.documents.unshift({ name: file.name, importedAt: new Date().toISOString(), extracted: Boolean(extracted) });
  if (text) context.conversations.unshift({ source: file.name, excerpt: text.slice(0, 280), importedAt: new Date().toISOString() });
  context.documents = context.documents.slice(0, 20); context.conversations = context.conversations.slice(0, 20); saveContext(context);
  if (extracted) addInvoiceRecord(extracted);
  addActivity('□', 'blue', 'New document imported', `${file.name} · ${extracted ? `${extracted.id} fields extracted` : looksLikeInvoice ? 'invoice fields detected' : 'ready for review'}`, 'Processed');
  queueUpdated.textContent = 'Updated just now';
  showToast(extracted ? `${extracted.id} extracted and added to invoices` : `${file.name} imported. IndiFlow is ready to review it.`);
  fileInput.value = '';
});
document.getElementById('viewActions').addEventListener('click', () => document.getElementById('customers').scrollIntoView({ behavior: 'smooth' }));
document.getElementById('viewAllBtn').addEventListener('click', () => { rows[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); showToast('Showing your highest-priority customers first'); });
document.getElementById('seeAllActivity').addEventListener('click', () => showToast('Activity history is stored in this workspace')); 

const askInput = document.getElementById('askInput');
const askResponse = document.getElementById('askResponse');
document.getElementById('askBtn').setAttribute('aria-label', 'Ask IndiFlow');
function answerQuestion(question) {
  const q = question.toLowerCase();
  if (q.includes('risk') || q.includes('delayed')) askResponse.textContent = 'Sharma Electricals is the highest-value risk: ₹2,40,000 overdue by 18 days, with no active dispute.';
  else askResponse.textContent = 'Start with Sharma Electricals, then Maya Retail. I ranked them using amount, timing and conversation context.';
}
document.getElementById('askBtn').addEventListener('click', () => answerQuestion(askInput.value));
askInput.addEventListener('keydown', e => { if (e.key === 'Enter') answerQuestion(askInput.value); });
document.querySelectorAll('.suggestions button').forEach(button => button.addEventListener('click', () => { askInput.value = button.textContent; answerQuestion(button.textContent); }));
renderActivities();

const SESSION_KEY = 'indiflow-session-v1';
const USERS_KEY = 'indiflow-users-v1';
const INVOICE_KEY = 'indiflow-invoices-v1';
const authScreen = document.getElementById('authScreen');
const appShell = document.getElementById('appShell');
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginError = document.getElementById('loginError');
const signupForm = document.getElementById('signupForm');
const signupName = document.getElementById('signupName');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const signupConfirm = document.getElementById('signupConfirm');
const signupError = document.getElementById('signupError');
const authEyebrow = document.getElementById('authEyebrow');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const authSwitch = document.getElementById('authSwitch');
const invoiceView = document.getElementById('invoices');
const overviewView = document.getElementById('overview');
const invoiceRows = document.getElementById('invoiceRows');
const invoiceEmpty = document.getElementById('invoiceEmpty');
const invoiceSearch = document.getElementById('invoiceSearch');
const invoiceFilter = document.getElementById('invoiceFilter');
const invoiceBackdrop = document.getElementById('invoiceBackdrop');
const invoiceError = document.getElementById('invoiceError');

const starterInvoices = [
  { id: 'INV-1023', customer: 'Sharma Electricals', date: '2026-11-20', due: '2026-11-20', amount: 240000, status: 'overdue', note: 'Hindi WhatsApp follow-up recommended' },
  { id: 'INV-1018', customer: 'Maya Retail', date: '2026-11-25', due: '2026-12-09', amount: 86400, status: 'due', note: 'Customer promised payment on Friday' },
  { id: 'INV-1009', customer: 'Navrang Foods', date: '2026-11-15', due: '2026-11-29', amount: 62800, status: 'overdue', note: 'Delivery receipt needs confirmation' },
  { id: 'INV-0998', customer: 'Kohli Hardware', date: '2026-11-28', due: '2026-12-11', amount: 38200, status: 'due', note: 'Usually pays on time' },
  { id: 'INV-0991', customer: 'Vardhman Traders', date: '2026-11-05', due: '2026-11-19', amount: 54000, status: 'paid', note: 'Payment received' }
];

function getInvoices() { try { return JSON.parse(localStorage.getItem(INVOICE_KEY)) || starterInvoices; } catch { return starterInvoices; } }
function saveInvoices(data) { localStorage.setItem(INVOICE_KEY, JSON.stringify(data)); }
function addInvoiceRecord(record) {
  const existing = getInvoices();
  if (existing.some(item => item.id.toLowerCase() === record.id.toLowerCase())) return false;
  saveInvoices([record, ...existing]);
  if (invoiceRows && !invoiceView.hidden) renderInvoices();
  return true;
}
function money(value) { return `₹${new Intl.NumberFormat('en-IN').format(value)}`; }
function prettyDate(value) { return new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
function invoiceStatusLabel(status) { return status === 'overdue' ? 'Overdue' : status === 'due' ? 'Due soon' : 'Paid'; }
function renderInvoices() {
  const query = invoiceSearch.value.trim().toLowerCase();
  const filter = invoiceFilter.value;
  const all = getInvoices();
  const filtered = all.filter(item => (filter === 'all' || item.status === filter) && `${item.id} ${item.customer}`.toLowerCase().includes(query));
  invoiceRows.innerHTML = filtered.map(item => `<div class="invoice-row"><div class="invoice-number"><strong>${item.id}</strong><small>Issued ${prettyDate(item.date)}</small></div><div class="invoice-customer"><strong>${item.customer}</strong><small>${item.note}</small></div><div class="invoice-due"><strong>${prettyDate(item.due)}</strong><small>${item.status === 'overdue' ? 'Payment overdue' : item.status === 'paid' ? 'Settled' : 'Payment expected'}</small></div><strong class="invoice-amount">${money(item.amount)}</strong><span class="invoice-status ${item.status}">${invoiceStatusLabel(item.status)}</span><button class="invoice-actions" data-invoice-action="${item.status === 'paid' ? 'view' : 'paid'}" data-invoice-id="${item.id}" aria-label="${item.status === 'paid' ? 'View' : 'Mark paid'} ${item.id}">${item.status === 'paid' ? '⌁' : '✓'}</button></div>`).join('');
  invoiceEmpty.hidden = filtered.length !== 0;
  const open = all.filter(item => item.status !== 'paid');
  document.getElementById('openInvoiceCount').textContent = open.length;
  document.getElementById('overdueInvoiceCount').textContent = all.filter(item => item.status === 'overdue').length;
  document.getElementById('paidInvoiceCount').textContent = 18 + all.filter(item => item.status === 'paid').length - 1;
}
function showView(name) {
  const isInvoices = name === 'invoices';
  overviewView.hidden = isInvoices;
  invoiceView.hidden = !isInvoices;
  document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.getAttribute('href') === `#${name}` || (!isInvoices && item.getAttribute('href') === '#overview')));
  if (isInvoices) renderInvoices();
}
document.querySelectorAll('.nav-item').forEach(item => item.addEventListener('click', event => {
  const href = item.getAttribute('href');
  if (href === '#invoices') { event.preventDefault(); showView('invoices'); }
  else if (href === '#overview' || href === '#customers' || href === '#conversations' || href === '#agent' || href === '#documents') { event.preventDefault(); showView('overview'); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  else if (href === '#settings') { event.preventDefault(); document.getElementById('settingsBtn').click(); }
}));
invoiceSearch.addEventListener('input', renderInvoices);
invoiceFilter.addEventListener('change', renderInvoices);
invoiceRows.addEventListener('click', event => {
  const button = event.target.closest('[data-invoice-action]');
  if (!button) return;
  const id = button.dataset.invoiceId;
  if (button.dataset.invoiceAction === 'paid') {
    const next = getInvoices().map(item => item.id === id ? { ...item, status: 'paid' } : item);
    saveInvoices(next); addActivity('✓', 'green', 'Invoice marked as paid', `${id} · ${next.find(item => item.id === id).customer}`, 'Completed', 'done'); renderInvoices(); showToast(`${id} marked as paid`);
  } else showToast(`${id} is already settled`);
});
function openInvoiceModal() { invoiceError.textContent = ''; invoiceBackdrop.hidden = false; document.getElementById('newInvoiceNumber').focus(); }
function closeInvoiceModal() { invoiceBackdrop.hidden = true; }
document.getElementById('addInvoiceBtn').addEventListener('click', openInvoiceModal);
document.getElementById('invoiceClose').addEventListener('click', closeInvoiceModal);
document.getElementById('invoiceCancel').addEventListener('click', closeInvoiceModal);
invoiceBackdrop.addEventListener('click', event => { if (event.target === invoiceBackdrop) closeInvoiceModal(); });
document.getElementById('invoiceForm').addEventListener('submit', event => {
  event.preventDefault();
  const record = { id: document.getElementById('newInvoiceNumber').value.trim().toUpperCase(), customer: document.getElementById('newInvoiceCustomer').value.trim(), date: new Date().toISOString().slice(0, 10), due: document.getElementById('newInvoiceDue').value, amount: Number(document.getElementById('newInvoiceAmount').value), status: 'due', note: 'Newly added invoice' };
  const existing = getInvoices();
  if (!record.id || !record.customer || !Number.isFinite(record.amount) || record.amount <= 0 || !record.due) { invoiceError.textContent = 'Add a valid invoice number, customer, amount and due date.'; return; }
  if (existing.some(item => item.id.toLowerCase() === record.id.toLowerCase())) { invoiceError.textContent = `${record.id} already exists in this workspace.`; return; }
  saveInvoices([record, ...existing]); addActivity('□', 'blue', 'Invoice added to workspace', `${record.id} · ${record.customer}`, 'Processed'); event.target.reset(); closeInvoiceModal(); renderInvoices(); showToast(`${record.id} added to invoices`);
});
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || [{ name: 'Demo owner', email: 'demo@indiflow.in', password: 'indiflow123' }]; }
  catch { return [{ name: 'Demo owner', email: 'demo@indiflow.in', password: 'indiflow123' }]; }
}
function saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
function setAuthMode(mode) {
  const isSignup = mode === 'signup';
  loginForm.hidden = isSignup;
  signupForm.hidden = !isSignup;
  document.getElementById('demoLogin').hidden = isSignup;
  authEyebrow.textContent = isSignup ? 'Start with IndiFlow' : 'Welcome back';
  authTitle.textContent = isSignup ? 'Create your workspace' : 'Sign in to IndiFlow';
  authSubtitle.textContent = isSignup ? 'Set up your account and start organising collections.' : 'Use your work email to open your workspace.';
  authSwitch.innerHTML = isSignup ? 'Already have an account? <button type="button" id="showLogin">Sign in</button>' : 'New to IndiFlow? <button type="button" id="showSignup">Create an account</button>';
  document.getElementById(isSignup ? 'showLogin' : 'showSignup').addEventListener('click', () => setAuthMode(isSignup ? 'login' : 'signup'));
  (isSignup ? signupName : loginEmail).focus();
}
function showApp() {
  const session = JSON.parse(localStorage.getItem(SESSION_KEY) || '{}');
  const name = session.name || 'Workspace owner';
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase() || 'IO';
  document.getElementById('profileName').textContent = name;
  document.getElementById('profileAvatar').textContent = initials;
  document.getElementById('topAvatar').textContent = initials;
  authScreen.hidden = true; appShell.hidden = false; renderInvoices();
}
function showLogin() { authScreen.hidden = false; appShell.hidden = true; setAuthMode('login'); }
function signIn(email, password) {
  const user = getUsers().find(item => item.email.toLowerCase() === email.toLowerCase());
  if (!email.includes('@') || password.length < 6) { loginError.textContent = 'Enter a valid work email and a 6-character password.'; return; }
  if (!user || user.password !== password) { loginError.textContent = 'We could not match those details. Create an account or use the demo account.'; return; }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email, signedInAt: new Date().toISOString() })); loginError.textContent = ''; showApp();
}
loginForm.addEventListener('submit', event => { event.preventDefault(); signIn(loginEmail.value.trim(), loginPassword.value); });
document.getElementById('demoLogin').addEventListener('click', () => { loginEmail.value = 'demo@indiflow.in'; loginPassword.value = 'indiflow123'; signIn(loginEmail.value, loginPassword.value); });
signupForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = signupName.value.trim(); const email = signupEmail.value.trim().toLowerCase(); const password = signupPassword.value;
  if (name.length < 2 || !email.includes('@') || password.length < 6) { signupError.textContent = 'Add your name, a valid email and a 6-character password.'; return; }
  if (password !== signupConfirm.value) { signupError.textContent = 'Passwords do not match.'; return; }
  if (getUsers().some(user => user.email.toLowerCase() === email)) { signupError.textContent = 'An account with this email already exists. Sign in instead.'; return; }
  saveUsers([...getUsers(), { name, email, password }]); localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email, signedInAt: new Date().toISOString() })); signupError.textContent = ''; showApp(); showToast(`Welcome to IndiFlow, ${name.split(' ')[0]}`);
});
document.getElementById('signOutBtn').addEventListener('click', () => { localStorage.removeItem(SESSION_KEY); profileMenu.hidden = true; profileMenuBtn.setAttribute('aria-expanded', 'false'); showLogin(); showToast('Signed out of IndiFlow'); });
if (!localStorage.getItem(USERS_KEY)) saveUsers([{ name: 'Demo owner', email: 'demo@indiflow.in', password: 'indiflow123' }]);
if (localStorage.getItem(SESSION_KEY)) showApp(); else showLogin();
