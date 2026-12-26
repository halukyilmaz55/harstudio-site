// Progressive enhancement: show a copy button only where the Clipboard API works.
document.querySelectorAll('button[data-copy]').forEach(function (b) {
  if (!navigator.clipboard) return;
  b.hidden = false;
  var label = b.textContent;
  b.addEventListener('click', function () {
    navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () {
      b.textContent = b.getAttribute('data-done');
      setTimeout(function () { b.textContent = label; }, 2000);
    });
  });
});
