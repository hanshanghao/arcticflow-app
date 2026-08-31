/* ============================================================
   Arctic Flow — demo data + storage layer
   ------------------------------------------------------------
   Provides a small localStorage data layer so the white-label
   app is genuinely functional out of the box (jobs, invoices
   and extras all persist in the browser).
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'arcticflow.data.v1';

  var SEED = {
    jobs: [
      { id: 'j1', client: 'Central Plaza Tower', site: 'Tower B, Unit 4', type: 'AC installation', time: '08:30', crew: 'Marcus Kane', status: 'in-progress', note: 'Check compressor relay on unit 4.' },
      { id: 'j2', client: 'Marina Bay Apartments', site: 'Block C', type: 'Maintenance visit', time: '11:00', crew: 'Lena Sato', status: 'scheduled', note: '' },
      { id: 'j3', client: 'Northgate Mall', site: 'Rooftop units 1-6', type: 'Gas refill', time: '14:00', crew: 'Diego Park', status: 'scheduled', note: 'R-410A top-up approved by facilities.' },
      { id: 'j4', client: 'Cedar Dental Clinic', site: 'Main building', type: 'Emergency repair', time: '16:30', crew: 'Rosa Torres', status: 'scheduled', note: 'VRF system — priority.' },
      { id: 'j5', client: 'Harbor View Hotel', site: 'Chiller plant', type: 'Quarterly service', time: '18:00', crew: 'Marcus Kane', status: 'done', note: '' }
    ],
    crew: ['Marcus Kane', 'Lena Sato', 'Diego Park', 'Rosa Torres'],
    invoices: [
      {
        id: 'i1', number: '2841', client: 'Central Plaza Tower', status: 'paid',
        items: [ { desc: 'Diagnostic & service call', qty: 1, unit: 120 },
                 { desc: 'Compressor relay (part)', qty: 1, unit: 240 },
                 { desc: 'R-410A refrigerant top-up', qty: 1, unit: 85 } ]
      },
      {
        id: 'i2', number: '2842', client: 'Marina Bay Apartments', status: 'partial',
        items: [ { desc: 'Maintenance visit — Block C', qty: 1, unit: 95 },
                 { desc: 'Filter replacement (x3)', qty: 3, unit: 22 } ]
      },
      {
        id: 'i3', number: '2843', client: 'Northgate Mall', status: 'draft',
        items: [ { desc: 'R-410A top-up (5kg)', qty: 2, unit: 120 } ]
      }
    ],
    extras: [
      { id: 'e1', invoiceId: 'i1', desc: 'Compressor relay (part)', amount: 240, status: 'approved' },
      { id: 'e2', invoiceId: 'i1', desc: 'R-410A refrigerant top-up', amount: 85, status: 'approved' }
    ]
  };

  function valid(data) {
    return !!data &&
      Array.isArray(data.jobs) &&
      Array.isArray(data.invoices) &&
      Array.isArray(data.extras) &&
      Array.isArray(data.crew) &&
      data.crew.length > 0;
  }

  function seed() {
    return JSON.parse(JSON.stringify(SEED));
  }

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (valid(parsed)) {
          /* normalise any missing sub-fields so render never throws */
          parsed.jobs.forEach(function (j) {
            j.id = j.id || uid('j');
            j.time = j.time || '09:00';
            j.status = j.status || 'scheduled';
          });
          parsed.invoices.forEach(function (i) {
            i.id = i.id || uid('i');
            i.items = Array.isArray(i.items) ? i.items : [];
          });
          parsed.extras = Array.isArray(parsed.extras) ? parsed.extras : [];
          return parsed;
        }
      }
    } catch (e) { /* corrupt or unavailable -> use seed */ }
    return seed();
  }

  function save(data) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (e) { return false; }
  }

  function reset() {
    try {
      window.localStorage.removeItem(KEY);
    } catch (e) { /* ignore */ }
    return seed();
  }

  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  window.AFData = {
    KEY: KEY,
    SEED: SEED,
    load: load,
    save: save,
    reset: reset,
    uid: uid,
    money: function (n) {
      return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    }
  };
})();
