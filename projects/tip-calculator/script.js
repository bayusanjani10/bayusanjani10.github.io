// elements
const billInput = document.getElementById('bill');
const tipSlider = document.getElementById('tip');
const tipDisplay = document.getElementById('tip-display');
const peopleInput = document.getElementById('people');
const tipAmountEl = document.getElementById('tip-amount');
const totalEl = document.getElementById('total');
const perPersonEl = document.getElementById('per-person');
const saveBtn = document.getElementById('save-btn');
const historyList = document.getElementById('history-list');
const clearBtn = document.getElementById('clear-btn');
const quickBtns = document.querySelectorAll('.quick-tips button');

const STORAGE_KEY = 'tip-history-v1';

// ---- calc ----
function calculate() {
  const bill = parseFloat(billInput.value) || 0;
  const tipPct = parseInt(tipSlider.value, 10);
  const people = Math.max(1, parseInt(peopleInput.value, 10) || 1);

  const tip = bill * (tipPct / 100);
  const total = bill + tip;
  const perPerson = total / people;

  tipDisplay.textContent = tipPct + '%';
  tipAmountEl.textContent = formatMoney(tip);
  totalEl.textContent = formatMoney(total);
  perPersonEl.textContent = formatMoney(perPerson);
}

function formatMoney(n) {
  // avoid weird float artefacts like 0.1+0.2
  return '$' + n.toFixed(2);
}

// bill / people / slider all recompute live
billInput.addEventListener('input', calculate);
peopleInput.addEventListener('input', calculate);
tipSlider.addEventListener('input', calculate);

// quick tip buttons sync the slider
quickBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tipSlider.value = btn.dataset.tip;
    calculate();
  });
});

// people +/-
document.getElementById('more-people').addEventListener('click', () => {
  peopleInput.value = (parseInt(peopleInput.value, 10) || 1) + 1;
  calculate();
});
document.getElementById('less-people').addEventListener('click', () => {
  const cur = parseInt(peopleInput.value, 10) || 1;
  peopleInput.value = Math.max(1, cur - 1);
  calculate();
});

// ---- save to history ----
saveBtn.addEventListener('click', () => {
  const bill = parseFloat(billInput.value);
  if (!bill || bill <= 0) {
    saveBtn.textContent = 'Enter a bill first';
    setTimeout(() => saveBtn.textContent = 'Save to history', 1500);
    return;
  }

  const entry = {
    date: new Date().toLocaleString(),
    bill: bill.toFixed(2),
    tipPct: tipSlider.value,
    tip: (bill * (tipSlider.value / 100)).toFixed(2),
    total: (bill * (1 + tipSlider.value / 100)).toFixed(2)
  };

  const history = loadHistory();
  history.unshift(entry);
  // cap it so localStorage doesn't grow forever
  if (history.length > 20) history.length = 20;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  renderHistory();
});

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function renderHistory() {
  const history = loadHistory();
  if (history.length === 0) {
    historyList.innerHTML = '<li class="history-empty">No saved tips yet.</li>';
    return;
  }

  historyList.innerHTML = history.map(h => `
    <li>
      <span class="hist-date">${h.date}<br>Bill $${h.bill} · ${h.tipPct}%</span>
      <span class="hist-amt">+$${h.tip}<br><small>Total $${h.total}</small></span>
    </li>
  `).join('');
}

clearBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  renderHistory();
});

// init
calculate();
renderHistory();
