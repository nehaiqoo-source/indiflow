const customerData = {
  'Sharma Electricals': { copy: 'This account is the clearest opportunity to unlock cash today.', confidence: 94, reasons: [['₹', 'red', '₹2,40,000', 'is now 18 days overdue'], ['⌁', 'amber', 'Usually responds on WhatsApp', 'last reply was in Hindi'], ['✓', 'teal', 'No active dispute found', 'from 7 related conversations']] },
  'Maya Retail': { copy: 'A small nudge now can prevent this invoice from slipping.', confidence: 86, reasons: [['₹', 'red', '₹86,400 due tomorrow', 'payment window is closing'], ['⌁', 'amber', 'Promised payment on Friday', 'from the latest conversation'], ['✓', 'teal', 'Order is fully delivered', 'no fulfilment issue found']] },
  'Navrang Foods': { copy: 'The payment looks blocked by one missing delivery confirmation.', confidence: 81, reasons: [['₹', 'red', '₹62,800 is 9 days overdue', 'amount is above your review threshold'], ['□', 'amber', 'Delivery receipt not found', 'in the uploaded documents'], ['✓', 'teal', 'Customer is responsive', 'replied twice this week']] },
  'Kohli Hardware': { copy: 'This account is healthy; a friendly reminder keeps it that way.', confidence: 73, reasons: [['₹', 'red', '₹38,200 due in 3 days', 'still within payment terms'], ['⌁', 'amber', 'Usually pays on time', 'average delay is 1.2 days'], ['✓', 'teal', 'No risk signals found', 'across recent activity']] }
};

const STORAGE_KEY = 'indiflow-workspace-v1';
const activityList = document.getElementById('activityList');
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
document.getElementById('settingsBtn').addEventListener('click', () => { profileMenu.hidden = true; profileMenuBtn.setAttribute('aria-expanded', 'false'); settingsBackdrop.hidden = false; document.getElementById('workspaceName').focus(); });
function closeSettings() { settingsBackdrop.hidden = true; }
document.getElementById('settingsClose').addEventListener('click', closeSettings);
document.getElementById('cancelSettings').addEventListener('click', closeSettings);
settingsBackdrop.addEventListener('click', event => { if (event.target === settingsBackdrop) closeSettings(); });
document.getElementById('saveSettings').addEventListener('click', () => { const settings = { workspaceName: document.getElementById('workspaceName').value.trim() || 'Arora Supplies', language: document.getElementById('preferredLanguage').value, followupWindow: document.getElementById('followupWindow').value }; localStorage.setItem('indiflow-settings-v1', JSON.stringify(settings)); closeSettings(); showToast('Settings saved'); });
document.getElementById('exportBtn').addEventListener('click', () => { const blob = new Blob([JSON.stringify(readWorkspace(), null, 2)], { type: 'application/json' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'indiflow-workspace.json'; link.click(); URL.revokeObjectURL(link.href); showToast('Workspace activity exported'); });
document.addEventListener('click', event => { if (!workspaceBtn.contains(event.target) && !workspaceMenu.contains(event.target)) { workspaceMenu.hidden = true; workspaceBtn.setAttribute('aria-expanded', 'false'); } if (!profileMenuBtn.contains(event.target) && !profileMenu.contains(event.target)) { profileMenu.hidden = true; profileMenuBtn.setAttribute('aria-expanded', 'false'); } });
function readWorkspace() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { activities: [] }; } catch { return { activities: [] }; } }
function saveWorkspace(data) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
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
  if (!data.activities.length) return;
  const existing = activityList.innerHTML;
  const generated = data.activities.map(item => `<div class="activity"><span class="activity-mark ${item.color}">${item.icon}</span><p><strong>${item.title}</strong><small>${item.detail} · ${timeLabel(new Date(item.at))}</small></p><span class="activity-status ${item.statusClass}">${item.status}</span></div>`).join('');
  activityList.innerHTML = generated + existing;
}

document.getElementById('approveMessage').addEventListener('click', () => { addActivity('✓', 'green', 'Follow-up approved and scheduled', `${activeCustomer} · 11:30 AM`, 'Scheduled', 'done'); closeModal(); showToast(`Follow-up for ${activeCustomer} scheduled for 11:30 AM`); });
document.getElementById('editMessage').addEventListener('click', () => showToast('Message editor is coming next')); 
document.getElementById('uploadBtn').addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', async () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  const text = file.type.startsWith('text/') || /json|csv/.test(file.type) ? await file.text() : '';
  const looksLikeInvoice = /invoice|inv-|amount|due|gst|payment/i.test(`${file.name} ${text}`);
  addActivity('□', 'blue', 'New document imported', `${file.name} · ${looksLikeInvoice ? 'invoice fields detected' : 'ready for review'}`, 'Processed');
  queueUpdated.textContent = 'Updated just now';
  showToast(`${file.name} imported. IndiFlow is ready to extract fields.`);
  fileInput.value = '';
});
document.getElementById('viewActions').addEventListener('click', () => document.getElementById('customers').scrollIntoView({ behavior: 'smooth' }));
document.getElementById('viewAllBtn').addEventListener('click', () => { rows[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); showToast('Showing your highest-priority customers first'); });
document.getElementById('seeAllActivity').addEventListener('click', () => showToast('Activity history is stored in this workspace')); 

const askInput = document.getElementById('askInput');
const askResponse = document.getElementById('askResponse');
function answerQuestion(question) {
  const q = question.toLowerCase();
  if (q.includes('risk') || q.includes('delayed')) askResponse.textContent = 'Sharma Electricals is the highest-value risk: ₹2,40,000 overdue by 18 days, with no active dispute.';
  else askResponse.textContent = 'Start with Sharma Electricals, then Maya Retail. I ranked them using amount, timing and conversation context.';
}
document.getElementById('askBtn').addEventListener('click', () => answerQuestion(askInput.value));
askInput.addEventListener('keydown', e => { if (e.key === 'Enter') answerQuestion(askInput.value); });
document.querySelectorAll('.suggestions button').forEach(button => button.addEventListener('click', () => { askInput.value = button.textContent; answerQuestion(button.textContent); }));
renderActivities();
