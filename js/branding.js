/* ============================================================
   Arctic Flow — auto-branding
   ------------------------------------------------------------
   Reads window.AF_CONFIG (set in js/config.js) and applies it
   to the document: title, meta tags, links, theme colors, hero
   copy and stats. Runs automatically on every page.

   Load AFTER <body> content and AFTER js/config.js.
   ============================================================ */
(function () {
  'use strict';

  var C = (window.AF_CONFIG || {});
  var D = window.location.origin || '';
  var domain = C.defaultDomain || 'www.arcticflow.app';

  function setProp(el, prop, value) {
    if (el && value) el.setAttribute(prop, value);
  }

  /* meta helpers */
  function meta(name, content) {
    var el = document.querySelector('meta[name="' + name + '"]');
    if (el && content) el.setAttribute('content', content);
  }
  function metaProp(prop, content) {
    var el = document.querySelector('meta[property="' + prop + '"]');
    if (el && content) el.setAttribute('content', content);
  }

  /* ---- Head: title + description + canonical + OG ---- */
  var title = document.title;
  if (C.brandName && title.indexOf('Arctic Flow') === 0) {
    document.title = title.replace(/Arctic Flow/, C.brandName);
  }

  var canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    var path = canonical.getAttribute('href') || '/';
    if (domain) canonical.setAttribute('href', 'https://' + domain + path.split(domain).pop());
  }

  /* ---- Brand name (nav + footer) ---- */
  var brandNames = document.querySelectorAll('.brand-name');
  if (C.brandName) {
    brandNames.forEach(function (el) {
      var em = el.querySelector('em');
      if (em) {
        /* keep the emphasised second word if it still makes sense */
        em.textContent = '';
        var parts = C.brandName.split(' ');
        if (parts.length > 1) {
          el.childNodes.forEach(function (n) {
            if (n.nodeType === 3) n.nodeValue = '';
          });
          em.parentNode.insertBefore(document.createTextNode(parts.slice(0, -1).join(' ') + ' '), em);
          em.textContent = parts[parts.length - 1];
        } else {
          em.textContent = '';
          el.childNodes.forEach(function (n) {
            if (n.nodeType === 3) n.nodeValue = '';
          });
          em.parentNode.insertBefore(document.createTextNode(parts[0]), em);
        }
      } else {
        el.textContent = C.brandName;
      }
    });
  }

  /* ---- OG / social share ---- */
  if (C.tagline) {
    /* hero headline "Your AC business, in perfect flow." */
    var h1 = document.querySelector('.hero h1');
    if (h1) {
      var firstLine = h1.querySelector('br');
      if (firstLine) {
        var first = firstLine.previousSibling ? firstLine.previousSibling.nodeValue : null;
        if (first) firstLine.previousSibling.nodeValue = 'Your ' + C.tagline + ',';
      }
    }
  }

  if (C.brandName) metaProp('og:site_name', C.brandName);

  /* ---- Theme colors (meta) ---- */
  var th = C.theme || {};
  if (th.accent || th.accent2) {
    var root = document.documentElement;
    var applyVar = function (varName, rgb) {
      if (rgb) root.style.setProperty(varName, 'rgb(' + rgb.map(String).join(',') + ')');
    };
    /* accent -> ice, accent2 -> blue */
    applyVar('--ice', th.accent);
    applyVar('--cyan', th.accent);
    applyVar('--blue', th.accent2);
    if (th.accent && th.accent2) {
      root.style.setProperty('--grad', 'linear-gradient(135deg,rgb(' + th.accent.join(',') + '),rgb(' + th.accent2.join(',') + '))');
    }
  }

  /* ---- Store links ---- */
  document.querySelectorAll('a[href*="apps.apple.com"]').forEach(function (a) {
    if (C.appStoreUrl) a.setAttribute('href', C.appStoreUrl);
  });
  document.querySelectorAll('a[href*="play.google.com"]').forEach(function (a) {
    if (C.googlePlayUrl) a.setAttribute('href', C.googlePlayUrl);
  });

  /* ---- Social links ---- */
  var socialMap = {
    'x.com': C.socialX,
    'linkedin.com': C.socialLinkedIn,
    'instagram.com': C.socialInstagram
  };
  Object.keys(socialMap).forEach(function (key) {
    var href = socialMap[key];
    if (!href) return;
    document.querySelectorAll('.socials a').forEach(function (a) {
      if (a.getAttribute('href') && a.getAttribute('href').indexOf(key) !== -1) {
        a.setAttribute('href', href);
      }
    });
  });

  /* ---- Emails ---- */
  function replaceEmail(from, to) {
    if (!to) return;
    document.querySelectorAll('a[href^="mailto:' + from + '"]').forEach(function (a) {
      a.setAttribute('href', 'mailto:' + to);
    });
    document.body.innerHTML = document.body.innerHTML.split(from).join(to);
  }
  replaceEmail('support@arcticflow.app', C.supportEmail);
  replaceEmail('privacy@arcticflow.app', C.privacyEmail);
  replaceEmail('legal@arcticflow.app', C.legalEmail);

  /* ---- Company / copyright ---- */
  document.querySelectorAll('.legal-body, .page-meta').forEach(function (el) {
    if (C.companyName) el.innerHTML = el.innerHTML.split('Arctic Flow Inc.').join(C.companyName);
    if (C.jurisdiction) el.innerHTML = el.innerHTML.split('State of Delaware, USA').join(C.jurisdiction);
  });
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Waitlist form ---- */
  var form = document.querySelector('.waitlist');
  if (form) {
    if (C.formEndpoint) {
      form.setAttribute('action', C.formEndpoint);
    } else {
      /* fallback: mailto so the form stays useful with no backend */
      var email = C.supportEmail || 'support@example.com';
      form.setAttribute('action', 'mailto:' + email);
      form.setAttribute('method', 'get');
    }
  }
})();
