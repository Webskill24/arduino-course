// Кнопка «Копіювати код» для кожного блоку .codebox
document.querySelectorAll('.codebox').forEach(function (box) {
  var btn = box.querySelector('.copy');
  var code = box.querySelector('code');
  if (!btn || !code) return;
  btn.addEventListener('click', function () {
    var text = code.innerText.replace(/ /g, ' ');
    var done = function () {
      var old = btn.textContent;
      btn.textContent = 'Скопійовано ✓';
      btn.classList.add('ok');
      setTimeout(function () { btn.textContent = old; btn.classList.remove('ok'); }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    } else {
      fallback(text); done();
    }
  });
});

function fallback(text) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}
