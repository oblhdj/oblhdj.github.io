/* ---------------------------------------------------------
   Oussema Ben Elhadj — personal site

   Each tab's content is a separate file in sections/.
   This script loads one when its tab is opened, then keeps it.
   No dependencies, no build step.
   --------------------------------------------------------- */

(function () {
  'use strict';

  var tabs = document.getElementById('tabs');
  var content = document.getElementById('content');
  var buttons = tabs ? Array.prototype.slice.call(tabs.querySelectorAll('button')) : [];
  var names = buttons.map(function (b) { return b.dataset.tab; });

  var cache = {};     // name -> html string, so a section is fetched once
  var current = null;

  /* --------------------- loading sections ------------------ */

  function render(name, html) {
    content.innerHTML = '<section id="' + name + '">' + html + '</section>';
  }

  function failed(name, err) {
    content.innerHTML =
      '<section id="' + name + '">' +
      '<div class="card"><h3>Could not load this section</h3>' +
      '<p>Tried <code>sections/' + name + '.html</code> and got: ' + err + '</p>' +
      '<p>If you opened this page straight from the file system, the browser blocks ' +
      'those requests. Serve the folder over HTTP instead, for example ' +
      '<code>py -m http.server 8099</code> in this directory, then open ' +
      '<code>http://localhost:8099</code>.</p></div></section>';
  }

  function load(name) {
    if (cache[name]) { render(name, cache[name]); return Promise.resolve(); }

    return fetch('sections/' + name + '.html', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (html) {
        cache[name] = html;
        if (current === name) render(name, html);
      })
      .catch(function (err) {
        if (current === name) failed(name, err.message);
      });
  }

  /* -------------------------- tabs ------------------------- */

  function show(name, focus) {
    if (names.indexOf(name) === -1) name = names[0];
    current = name;

    buttons.forEach(function (b) {
      var on = b.dataset.tab === name;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });

    load(name);

    if (window.history && history.replaceState) {
      history.replaceState(null, '', '#' + name);
    }
  }

  if (tabs && content) {
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b && b.dataset.tab) show(b.dataset.tab);
    });

    /* Arrows move between tabs; Home and End jump to the ends. */
    tabs.addEventListener('keydown', function (e) {
      var i = buttons.findIndex(function (b) {
        return b.getAttribute('aria-selected') === 'true';
      });
      if (i < 0) return;

      var next;
      if (e.key === 'ArrowRight') next = (i + 1) % buttons.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = buttons.length - 1;
      else return;

      e.preventDefault();
      show(buttons[next].dataset.tab, true);
    });

    window.addEventListener('hashchange', function () {
      show(location.hash.replace('#', ''));
    });

    show(location.hash.replace('#', '') || names[0]);

    /* Quietly warm the other sections once the first one is on screen. */
    window.addEventListener('load', function () {
      names.forEach(function (n) {
        if (n !== current && !cache[n]) {
          fetch('sections/' + n + '.html')
            .then(function (r) { return r.ok ? r.text() : null; })
            .then(function (html) { if (html) cache[n] = html; })
            .catch(function () { /* the real attempt will report it */ });
        }
      });
    });
  }

  /* ------------------------ copy email --------------------- */

  var copyBtn = document.getElementById('copymail');

  if (copyBtn && navigator.clipboard) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(copyBtn.dataset.mail).then(function () {
        var original = copyBtn.textContent;
        copyBtn.textContent = 'copied';
        setTimeout(function () { copyBtn.textContent = original; }, 1400);
      }).catch(function () {
        copyBtn.textContent = 'press Ctrl+C';
      });
    });
  }
})();
