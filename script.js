const status = document.querySelector('#status');
if (status) {
  const now = new Date();
  status.textContent = `Mars is online · ${now.toLocaleDateString('zh-Hant', { month: 'short', day: 'numeric' })}`;
}
