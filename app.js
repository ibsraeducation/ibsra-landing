(function () {
  'use strict';

  // Cursor light: follows a mouse/pen while it moves, fades out after it stops.
  var light = document.getElementById('light');
  var lightTimer;
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    light.style.transform = 'translate(' + e.clientX + 'px, ' + e.clientY + 'px)';
    document.body.classList.add('moving');
    clearTimeout(lightTimer);
    lightTimer = setTimeout(function () { document.body.classList.remove('moving'); }, 900);
  });

  // Signup: stores name + email in Supabase table "signups". A database webhook
  // then triggers the notify-signup function, which emails hello@ibsra.com.
  var form = document.getElementById('signup');
  var note = document.getElementById('note');
  var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  function say(text, isError) {
    note.textContent = text;
    note.classList.toggle('error', !!isError);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Honeypot: real visitors never fill this hidden field, bots usually do.
    if (form.website.value) { say('Thanks, we will be in touch.'); form.reset(); return; }

    var cfg = window.IBSRA_CONFIG || {};
    var name = form.name.value.trim();
    var email = form.email.value.trim().toLowerCase();

    if (!name || name.length > 100) { say('Please enter your name.', true); return; }
    if (!EMAIL_RE.test(email) || email.length > 254) { say('Please enter a valid email address.', true); return; }
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) { say('Signup is not available yet. Please try again later.', true); return; }

    var btn = form.querySelector('button');
    var controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 10000);
    btn.disabled = true;
    say('');

    fetch(cfg.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/signups', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        apikey: cfg.SUPABASE_ANON_KEY,
        Authorization: 'Bearer ' + cfg.SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({ name: name, email: email })
    }).then(function (res) {
      if (res.ok) { say('Thanks, we will be in touch.'); form.reset(); }
      else if (res.status === 409) { say('You are already on the list.'); form.reset(); }
      else { say('Something went wrong. Please try again.', true); }
    }).catch(function () {
      say('Network error. Please try again.', true);
    }).finally(function () {
      clearTimeout(timeout);
      btn.disabled = false;
    });
  });
})();
