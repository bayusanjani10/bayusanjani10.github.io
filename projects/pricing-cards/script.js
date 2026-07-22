// billing toggle + price swap
const switchEl = document.getElementById('billing-switch');
const amounts = document.querySelectorAll('.amount');
const saveBadge = document.getElementById('save-badge');
const labelMonthly = document.getElementById('label-monthly');
const labelYearly = document.getElementById('label-yearly');

function updateBilling() {
  const yearly = switchEl.checked;
  amounts.forEach(el => {
    const val = yearly ? el.dataset.yearly : el.dataset.monthly;
    // little fade so the number swap doesn't jump
    el.style.opacity = '0.3';
    setTimeout(() => {
      el.textContent = val;
      el.style.opacity = '1';
    }, 90);
  });

  saveBadge.classList.toggle('show', yearly);
  labelMonthly.classList.toggle('active', !yearly);
  labelYearly.classList.toggle('active', yearly);
}

switchEl.addEventListener('change', updateBilling);

// start in monthly
labelMonthly.classList.add('active');
