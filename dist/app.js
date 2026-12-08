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

function setInsight(name) {
  const data = customerData[name];
  rows.forEach(row => row.classList.toggle('selected', row.dataset.customer === name));
  insightName.textContent = `Why ${name}?`;
  insightCopy.textContent = data.copy;
  confidenceValue.textContent = `${data.confidence}%`;
  confidenceBar.style.width = `${data.confidence}%`;
  reasonList.innerHTML = data.reasons.map(([icon, color, title, sub]) => `<div><span class="reason-icon ${color}">${icon}</span><p><strong>${title}</strong><small>${sub}</small></p></div>`).join('');
}

rows.forEach(row => row.addEventListener('click', () => setInsight(row.dataset.customer)));

function showModal() { modal.hidden = false; document.getElementById('modalClose').focus(); }
function closeModal() { modal.hidden = true; }
document.getElementById('draftBtn').addEventListener('click', showModal);
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function showToast(message) { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800); }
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

document.getElementById('approveMessage').addEventListener('click', () => { addActivity('✓', 'green', 'Follow-up approved and scheduled', 'Sharma Electricals · 11:30 AM', 'Scheduled', 'done'); closeModal(); showToast('Follow-up approved and scheduled for 11:30 AM'); });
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
