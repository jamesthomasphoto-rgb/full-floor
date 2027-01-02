/* One form for every company site. Answers go to James's own Google Form "Website requests"; the OS reads them into Spine > Requests.
   No key in here: the form address is public by design and only accepts answers, it cannot read any. */
(function () {
  var URL_ = 'https://docs.google.com/forms/d/e/1FAIpQLSeP9Si5iI7aMYpj6MH3IKhC5GjbLA9qp_efWCPFxA3FS63kTA/formResponse';
  var ID = { company: 2117717061, name: 1535372183, phone: 1971698970, email: 419418201, city: 648345787, need: 1282221248, day: 650517219, time: 1852822521, note: 1410539766, page: 1994620216, ref: 1824728709 };
  document.querySelectorAll('form[data-lead]').forEach(function (f) {
    var out = f.querySelector('[data-lead-status]'), b = f.querySelector('[type=submit],button:not([type])'), started = Date.now(), say = function (t, bad) { if (!out) return; out.textContent = t; out.toggleAttribute('data-bad', !!bad); };
    var day = f.elements.day; if (day && !day.min) { var d = new Date(); day.min = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    f.noValidate = true;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = function (n) { var x = f.elements[n]; return x && x.value != null ? String(x.value).trim().slice(0, 1500) : ''; }, c = raw('contact');
      var more = [].map.call(f.elements, function (x) { if (!x.name || ID[x.name] || /^(site|contact)$/.test(x.name) || (/radio|checkbox/.test(x.type) && !x.checked) || !x.value.trim()) return ''; return (x.dataset.l || x.name) + ': ' + x.value.trim(); }).filter(Boolean).join('\n');
      var v = function (n) { return n === 'email' && /@/.test(c) ? c : n === 'phone' && c && !/@/.test(c) ? c : n === 'note' ? [raw('note'), more].filter(Boolean).join('\n').slice(0, 2500) : raw(n); };
      var bad = function (n, t) { say(t, 1); var x = f.elements[n]; if (x) { x.setAttribute('aria-invalid', 'true'); x.focus(); } };
      [].forEach.call(f.elements, function (x) { x.removeAttribute('aria-invalid'); });
      if (!v('name')) return bad('name', 'Add your name.');
      if (!v('phone') && !v('email')) return bad(f.elements.contact ? 'contact' : f.elements.phone ? 'phone' : 'email', 'Add a phone number or an email so we can reply.');
      if (v('phone') && v('phone').replace(/\D/g, '').length < 10) return bad(f.elements.phone ? 'phone' : 'contact', 'That phone number looks short.');
      if (v('email') && !/^\S+@\S+\.\S{2,}$/.test(v('email'))) return bad(f.elements.email ? 'email' : 'contact', 'That email does not look right.');
      var done = function () { f.setAttribute('data-sent', ''); say('Thank you, ' + v('name').split(/\s+/)[0] + '. We have it, and we will reply soon.'); if (b) b.disabled = true; };
      if (v('site') || Date.now() - started < 1500) return done(); /* a robot filled it */
      var p = new URLSearchParams(), ref = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      Object.keys(ID).forEach(function (n) { p.set('entry.' + ID[n], n === 'company' ? f.dataset.lead : n === 'page' ? location.host + location.pathname : n === 'ref' ? ref : v(n)); });
      if (b) b.disabled = true; say('Sending.');
      fetch(URL_, { method: 'POST', mode: 'no-cors', body: p }).then(done, function () { if (b) b.disabled = false; say('It did not send. Check your connection and press the button again.', 1); });
    });
  });
})();
