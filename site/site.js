(function () {
  var dialog = document.getElementById('contact');
  if (!dialog) return;

  var opener = null;

  document.querySelectorAll('[data-contact-open]').forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      event.preventDefault();
      opener = btn;
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    });
  });

  dialog.addEventListener('close', function () {
    var target = opener;
    opener = null;
    if (target && typeof target.focus === 'function') {
      target.focus({ preventScroll: true });
    }
  });

  // Escape is handled natively by <dialog>; a click on the backdrop lands on the dialog itself.
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });

  var copyBtn = dialog.querySelector('[data-copy]');
  var status = dialog.querySelector('[data-copy-status]');
  if (!copyBtn || !status) return;

  copyBtn.addEventListener('click', function () {
    var email = copyBtn.getAttribute('data-copy');
    var done = function (ok) {
      status.textContent = ok
        ? copyBtn.getAttribute('data-copied')
        : copyBtn.getAttribute('data-failed');
    };
    if (!email || !navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      done(false);
      return;
    }
    navigator.clipboard.writeText(email).then(function () {
      done(true);
    }, function () {
      done(false);
    });
  });
})();
