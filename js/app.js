/* ============================================================
   Arctic Flow — app dashboard logic
   ------------------------------------------------------------
   Depends on js/data.js (AFData). Pure vanilla JS, no deps.
   ============================================================ */
(function () {
  'use strict';

  var D = window.AFData;
  var state = D.load();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- helpers ---------- */
  function save() { D.save(state); }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.hidden = true; }, 2400);
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pill(status) {
    var map = {
      'scheduled': 'blue', 'in-progress': 'amber', 'done': 'green',
      'priority': 'rose', 'paid': 'green', 'partial': 'amber', 'draft': 'blue',
      'approved': 'green', 'pending': 'amber'
    };
    var p = map[status] || 'blue';
    return '<span class="pill ' + p + '">' + esc(status.replace(/-/g, ' ')) + '</span>';
  }
  function invTotal(inv) {
    return (inv.items || []).reduce(function (sum, it) { return sum + (parseFloat(it.qty) || 0) * (parseFloat(it.unit) || 0); }, 0);
  }
  function statusLabel(s) {
    return ({ 'scheduled': 'Scheduled', 'in-progress': 'In progress', 'done': 'Completed' })[s] || s;
  }

  /* ---------- views ---------- */
  function setView(name) {
    $$('.app-tab').forEach(function (t) { t.classList.toggle('active', t.dataset.view === name); });
    $$('.app-view').forEach(function (v) { v.classList.toggle('active', v.dataset.viewPanel === name); });
    renderAll();
  }

  function renderAll() {
    renderSchedule();
    renderJobs();
    renderInvoices();
    renderExtras();
  }

  /* ---------- schedule ---------- */
  function renderSchedule() {
    var d = new Date();
    var dateStr = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    $('#scheduleDate').textContent = dateStr + ' · ' + state.jobs.filter(function (j) { return j.status !== 'done'; }).length + ' active jobs';

    var sorted = state.jobs.slice().sort(function (a, b) { return a.time.localeCompare(b.time); });
    var board = $('#scheduleBoard');
    if (!sorted.length) {
      board.innerHTML = '<div class="empty"><strong>No jobs scheduled</strong>Add your first job to get rolling.</div>';
      return;
    }
    board.innerHTML = sorted.map(function (j) {
      return '<div class="job-row">' +
        '<span class="sched-time">' + esc(j.time) + '</span>' +
        '<div class="jb-main"><h4>' + esc(j.client) + '</h4>' +
        '<div class="jb-tags"><span>' + esc(j.type) + '</span><span>·</span><span>' + esc(j.site) + '</span></div></div>' +
        '<div class="jb-actions">' + pill(j.status) +
        '<button class="icon-btn" data-act="edit" data-id="' + esc(j.id) + '" title="Edit">' + pencil() + '</button>' +
        '</div></div>';
    }).join('');
  }

  /* ---------- jobs ---------- */
  function renderJobs() {
    var list = $('#jobsList');
    if (!state.jobs.length) {
      list.innerHTML = '<div class="empty"><strong>No jobs yet</strong>Click "+ New job" to book your first one.</div>';
      return;
    }
    list.innerHTML = state.jobs.slice().sort(function (a, b) { return a.time.localeCompare(b.time); }).map(function (j) {
      return '<div class="job-row">' +
        '<div class="jb-main"><h4>' + esc(j.client) + '</h4>' +
        '<div class="jb-tags"><span>' + esc(j.type) + '</span><span>·</span><span>' + esc(j.site) + '</span>' +
        '<span>·</span><span>[ ' + esc(j.time) + ' ]</span></div>' +
        (j.note ? '<div class="jb-tags"><span style="color:var(--ice)">' + esc(j.note) + '</span></div>' : '') +
        '</div>' +
        '<div class="jb-actions">' + pill(j.status) +
        '<button class="icon-btn" data-act="edit" data-id="' + esc(j.id) + '" title="Edit">' + pencil() + '</button>' +
        '<button class="icon-btn danger" data-act="del" data-id="' + esc(j.id) + '" title="Delete">' + trash() + '</button>' +
        '<button class="icon-btn" data-act="status" data-id="' + esc(j.id) + '" title="Advance status">' + nextIcon() + '</button>' +
        '</div></div>';
    }).join('');
  }

  /* ---------- invoices ---------- */
  function renderInvoices() {
    var list = $('#invoiceList');
    if (!state.invoices.length) {
      list.innerHTML = '<div class="empty"><strong>No invoices</strong>Create one from the list or start fresh.</div>';
      return;
    }
    list.innerHTML = state.invoices.map(function (inv) {
      var label = { 'paid': 'Paid', 'partial': 'Partially paid', 'draft': 'Draft' }[inv.status] || inv.status;
      return '<div class="inv-row-item">' +
        '<div class="ir-main"><h4>Invoice #' + esc(inv.number) + ' — ' + esc(inv.client) + '</h4>' +
        '<div class="ir-meta">' + (inv.items || []).length + ' line item(s)</div></div>' +
        '<div class="inv-total-big">' + D.money(invTotal(inv)) + '</div>' +
        '<span class="inv-status ' + inv.status + '">' + label + '</span>' +
        '<div class="jb-actions"><button class="icon-btn" data-act="inv-edit" data-id="' + esc(inv.id) + '" title="Edit">' + pencil() + '</button>' +
        '<button class="icon-btn" data-act="inv-view" data-id="' + esc(inv.id) + '" title="View">' + eye() + '</button></div>' +
        '</div>';
    }).join('');
  }

  /* ---------- extras ---------- */
  function renderExtras() {
    var list = $('#expenseList');
    if (!state.extras.length) {
      list.innerHTML = '<div class="empty"><strong>No extras yet</strong>Add post-job extra charges here.</div>';
      return;
    }
    list.innerHTML = state.extras.map(function (e) {
      var inv = state.invoices.find(function (i) { return i.id === e.invoiceId; });
      return '<div class="job-row">' +
        '<div class="jb-main"><h4>' + esc(e.desc) + '</h4>' +
        '<div class="jb-tags"><span>' + D.money(e.amount) + '</span><span>·</span><span>' + (inv ? 'Invoice #' + esc(inv.number) : 'No invoice') + '</span></div></div>' +
        '<div class="jb-actions">' + pill(e.status) +
        '<button class="icon-btn danger" data-act="del-extra" data-id="' + esc(e.id) + '" title="Delete">' + trash() + '</button></div>' +
        '</div>';
    }).join('');
  }

  /* ---------- svg icons ---------- */
  function pencil() { return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>'; }
  function trash() { return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>'; }
  function nextIcon() { return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'; }
  function eye() { return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>'; }
  function plusIcon() { return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'; }

  /* ---------- modal helpers ---------- */
  var modalEl = $('#modalBackdrop');
  var modalBody = $('#modalBody');
  var modalTitle = $('#modalTitle');
  var openModal = false;
  function showModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalEl.hidden = false;
    openModal = true;
    var first = modalBody.querySelector('input,select,textarea');
    if (first) first.focus();
  }
  function hideModal() { modalEl.hidden = true; openModal = false; }

  /* ---------- job form ---------- */
  function jobFormHTML(job) {
    job = job || {};
    var crewOpts = state.crew.map(function (c) {
      return '<option value="' + esc(c) + '"' + (job.crew === c ? ' selected' : '') + '>' + esc(c) + '</option>';
    }).join('');
    return '<div class="field"><label>Client / business</label><input id="f-client" value="' + esc(job.client || '') + '" placeholder="e.g. Central Plaza Tower"></div>' +
      '<div class="field"><label>Site / unit</label><input id="f-site" value="' + esc(job.site || '') + '" placeholder="e.g. Tower B, Unit 4"></div>' +
      '<div class="form-row">' +
      '<div class="field"><label>Job type</label><input id="f-type" value="' + esc(job.type || '') + '" placeholder="e.g. AC installation"></div>' +
      '<div class="field"><label>Time</label><input id="f-time" type="time" value="' + esc(job.time || '09:00') + '"></div>' +
      '</div>' +
      '<div class="form-row">' +
      '<div class="field"><label>Crew / technician</label><select id="f-crew">' + crewOpts + '</select></div>' +
      '<div class="field"><label>Status</label><select id="f-status">' +
      '<option value="scheduled"' + (job.status === 'scheduled' ? ' selected' : '') + '>Scheduled</option>' +
      '<option value="in-progress"' + (job.status === 'in-progress' ? ' selected' : '') + '>In progress</option>' +
      '<option value="done"' + (job.status === 'done' ? ' selected' : '') + '>Completed</option>' +
      '</select></div></div>' +
      '<div class="field"><label>Notes</label><textarea id="f-note">' + esc(job.note || '') + '</textarea></div>' +
      '<div class="form-actions"><button class="btn btn-ghost" data-act="cancel">Cancel</button><button class="btn btn-primary" data-act="save-job">Save job</button></div>';
  }

  /* ---------- invoice form ---------- */
  function invFormHTML(inv) {
    inv = inv || {};
    var items = inv.items && inv.items.length ? inv.items : [{ desc: '', qty: 1, unit: 0 }];
    var rows = items.map(function (it, i) {
      return '<div class="line-item" data-line="' + i + '">' +
        '<input class="li-desc" placeholder="Description" value="' + esc(it.desc) + '">' +
        '<input class="li-qty" type="number" min="1" value="' + esc(it.qty) + '" style="max-width:64px" placeholder="Qty">' +
        '<input class="li-amount" type="number" min="0" step="0.01" value="' + esc(it.unit) + '" placeholder="$">' +
        (items.length > 1 ? '<button class="line-item-remove" type="button" data-act="li-del" data-line="' + i + '">&times;</button>' : '') +
        '</div>';
    }).join('');
    var clientOpts = state.jobs.map(function (j) { return j.client; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    var clientSel = '<option value="">— Select client —</option>' + clientOpts.map(function (c) {
      return '<option value="' + esc(c) + '"' + (inv.client === c ? ' selected' : '') + '>' + esc(c) + '</option>';
    }).join('');
    return '<div class="field"><label>Client</label><select id="f-inv-client">' + clientSel + '</select></div>' +
      '<div class="field"><label>Status</label><select id="f-inv-status">' +
      '<option value="draft"' + (inv.status === 'draft' ? ' selected' : '') + '>Draft</option>' +
      '<option value="partial"' + (inv.status === 'partial' ? ' selected' : '') + '>Partially paid</option>' +
      '<option value="paid"' + (inv.status === 'paid' ? ' selected' : '') + '>Paid</option>' +
      '</select></div>' +
      '<div class="field"><label>Line items</label><div class="line-items" id="line-items">' + rows + '</div>' +
      '<button class="add-line" type="button" data-act="li-add">+ Add line item</button></div>' +
      '<div class="total-preview">Total <span id="inv-total">' + D.money(invTotal(inv)) + '</span></div>' +
      '<div class="form-actions"><button class="btn btn-ghost" data-act="cancel">Cancel</button><button class="btn btn-primary" data-act="save-invoice">Save invoice</button></div>';
  }

  function invoiceLineTotal() {
    var t = 0;
    $$('.line-item').forEach(function (row) {
      var u = parseFloat($('.li-amount', row).value) || 0;
      var q = parseFloat($('.li-qty', row).value) || 1;
      t += u * q;
    });
    var el = $('#inv-total');
    if (el) el.textContent = D.money(t);
  }
  function collectLines() {
    return $$('.line-item').map(function (row) {
      return { desc: $('.li-desc', row).value, qty: parseFloat($('.li-qty', row).value) || 0, unit: parseFloat($('.li-amount', row).value) || 0 };
    }).filter(function (l) { return l.desc; });
  }

  /* ---------- invoice view ---------- */
  function invViewHTML(inv) {
    var rows = (inv.items || []).map(function (it) {
      var sub = (parseFloat(it.qty) || 0) * (parseFloat(it.unit) || 0);
      return '<div class="row"><span>' + esc(it.desc) + ' <small style="color:var(--muted)">× ' + esc(it.qty) + '</small></span><b>' + D.money(sub) + '</b></div>';
    }).join('');
    var label = { 'paid': 'Paid', 'partial': 'Partially paid', 'draft': 'Draft' }[inv.status] || inv.status;
    return '<div class="invoice-detail"><div class="inv-head"><div><p class="inv-label">Invoice #' + esc(inv.number) + '</p><strong>' + esc(inv.client) + '</strong></div>' +
      '<span class="inv-status ' + inv.status + '">' + label + '</span></div>' +
      rows +
      '<div class="divider"></div>' +
      '<div class="grand"><span>Total</span><span style="color:var(--ice)">' + D.money(invTotal(inv)) + '</span></div></div>' +
      '<div class="form-actions"><button class="btn btn-ghost" data-act="cancel">Close</button>' +
      '<button class="btn btn-primary" data-act="inv-edit" data-id="' + esc(inv.id) + '">Edit</button></div>';
  }

  /* ---------- actions ---------- */
  function openJob(job) {
    showModal(job ? 'Edit job' : 'New job', jobFormHTML(job));
    var id = job ? job.id : null;
    modalBody._jobId = id;
  }
  function openInv(inv) {
    showModal(inv ? 'Edit invoice' : 'New invoice', invFormHTML(inv));
    modalBody._invId = inv ? inv.id : null;
    refreshInvTotal();
  }

  /* ---- invoice line-item total: recalculated via delegation ---- */
  function refreshInvTotal() {
    var el = $('#inv-total');
    if (el && modalBody.querySelector('.line-item')) invoiceLineTotal();
  }

  /* delegated input handler so we never stack duplicate listeners */
  document.addEventListener('input', function (e) {
    if (e.target.closest && e.target.closest('.line-item')) invoiceLineTotal();
  });

  document.addEventListener('click', function (e) {
    var act = e.target.closest('[data-act]');
    if (!act) return;
    var a = act.dataset.act;
    var id = act.dataset.id;

    /* ----- global (non-modal) actions ----- */
    if (a === 'edit') {
      var job = state.jobs.find(function (j) { return j.id === id; });
      if (job) openJob(job);
    } else if (a === 'del') {
      state.jobs = state.jobs.filter(function (j) { return j.id !== id; });
      save(); renderAll(); toast('Job deleted');
    } else if (a === 'status') {
      var j = state.jobs.find(function (x) { return x.id === id; });
      if (j) { j.status = j.status === 'scheduled' ? 'in-progress' : j.status === 'in-progress' ? 'done' : 'scheduled'; }
      save(); renderAll();
    } else if (a === 'inv-edit') {
      var inv = state.invoices.find(function (x) { return x.id === id; });
      if (inv) openInv(inv);
    } else if (a === 'inv-view') {
      var inv2 = state.invoices.find(function (x) { return x.id === id; });
      if (inv2) showModal('Invoice #' + inv2.number, invViewHTML(inv2));
    } else if (a === 'del-extra') {
      state.extras = state.extras.filter(function (x) { return x.id !== id; });
      save(); renderAll(); toast('Extra removed');
    } else if (a === 'cancel') {
      hideModal();
    }

    /* ----- modal actions ----- */
    if (a === 'save-job') {
      var client = $('#f-client').value.trim();
      if (!client) { toast('Client is required'); return; }
      var mk = { client: client, site: $('#f-site').value.trim(), type: $('#f-type').value.trim(), time: $('#f-time').value || '09:00', crew: $('#f-crew').value, status: $('#f-status').value, note: $('#f-note').value.trim() };
      var editId = modalBody._jobId;
      if (editId) {
        var ex = state.jobs.find(function (x) { return x.id === editId; });
        if (ex) Object.assign(ex, mk);
        toast('Job updated');
      } else {
        state.jobs.push(Object.assign({ id: D.uid('j') }, mk));
        toast('Job added');
      }
      save(); hideModal(); renderAll();
    } else if (a === 'save-invoice') {
      var lines = collectLines();
      var iclient = $('#f-inv-client').value.trim();
      if (!iclient || !lines.length) { toast('Client + at least one line item required'); return; }
      var editId = modalBody._invId;
      if (editId) {
        var ex = state.invoices.find(function (x) { return x.id === editId; });
        if (ex) { ex.client = iclient; ex.status = $('#f-inv-status').value; ex.items = lines; }
        toast('Invoice updated');
      } else {
        var maxNum = state.invoices.reduce(function (m, i) { return Math.max(m, parseInt(i.number, 10) || 0); }, 2840) + 1;
        state.invoices.push({ id: D.uid('i'), number: String(maxNum), client: iclient, status: $('#f-inv-status').value, items: lines });
        toast('Invoice #' + maxNum + ' created');
      }
      save(); hideModal(); renderAll();
    } else if (a === 'li-add') {
      var box = $('#line-items');
      var line = box.children.length;
      box.insertAdjacentHTML('beforeend', '<div class="line-item" data-line="' + line + '">' +
        '<input class="li-desc" placeholder="Description"><input class="li-qty" type="number" min="1" value="1" style="max-width:64px"><input class="li-amount" type="number" min="0" step="0.01" placeholder="$">' +
        '<button class="line-item-remove" type="button" data-act="li-del" data-line="' + line + '">&times;</button></div>');
      invoiceLineTotal();
    } else if (a === 'li-del') {
      var row = act.closest('.line-item');
      if (row) { row.remove(); invoiceLineTotal(); }
    }
  });

  /* toolbar buttons */
  $('#scheduleAddJob').addEventListener('click', function () { openJob(null); });
  $('#jobsAdd').addEventListener('click', function () { openJob(null); });
  $('#invoiceNew').addEventListener('click', function () { openInv(null); });
  $('#expenseAdd').addEventListener('click', function () {
    showModal('Add extra charge',
      '<div class="field"><label>Description</label><input id="e-desc" placeholder="e.g. R-410A top-up"></div>' +
      '<div class="field"><label>Amount ($)</label><input id="e-amount" type="number" min="0" step="0.01" placeholder="0.00"></div>' +
      '<div class="field"><label>Link to invoice</label><select id="e-inv">' +
      state.invoices.map(function (i) { return '<option value="' + esc(i.id) + '">#' + esc(i.number) + ' — ' + esc(i.client) + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="form-actions"><button class="btn btn-ghost" data-act="cancel">Cancel</button><button class="btn btn-primary" data-act="save-extra">Add extra</button></div>');
  });

  $('#modalClose').addEventListener('click', hideModal);
  modalEl.addEventListener('click', function (e) { if (e.target === modalEl) hideModal(); });

  /* extra save inside modal */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-act]');
    if (!a || a.dataset.act !== 'save-extra') return;
    var desc = $('#e-desc').value.trim();
    var amount = parseFloat($('#e-amount').value) || 0;
    if (!desc || amount <= 0) { toast('Description + amount required'); return; }
    state.extras.push({ id: D.uid('e'), invoiceId: $('#e-inv').value, desc: desc, amount: amount, status: 'pending' });
    save(); hideModal(); renderAll(); toast('Extra added');
  });

  /* tab switching */
  $$('.app-tab').forEach(function (t) {
    t.addEventListener('click', function () { setView(t.dataset.view); });
  });

  /* export */
  var doExport = function () {
    var payload = JSON.stringify(state, null, 2);
    var blob = new Blob([payload], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'arcticflow-export.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
    toast('Exported JSON');
  };
  var eb = $('#exportBtn');
  if (eb) eb.addEventListener('click', doExport);
  var eb2 = $('#exportBtn2');
  if (eb2) eb2.addEventListener('click', doExport);

  /* reset */
  var rb = $('#resetBtn');
  if (rb) {
    rb.addEventListener('click', function () {
      if (confirm('This restores the sample demo data. Continue?')) {
        state = D.reset();
        renderAll();
        toast('Demo data restored');
      }
    });
  }

  /* clear all data (empty account) */
  var clearBtn = $('#clearAllBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (confirm('This permanently removes ALL jobs, invoices and extras in this browser. Continue?')) {
        state = {
          jobs: [],
          crew: (D.SEED && D.SEED.crew) || ['Marcus Kane', 'Lena Sato', 'Diego Park', 'Rosa Torres'],
          invoices: [],
          extras: []
        };
        try { window.localStorage.setItem('arcticflow.onboarded.v1', '1'); } catch (e) {}
        save();
        renderAll();
        toast('All data cleared');
      }
    });
  }

  /* keyboard: escape closes modal */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openModal) hideModal();
  });

  /* demo banner dismiss */
  var dbClose = $('#demoBannerClose');
  var db = $('#demoBanner');
  if (dbClose && db) {
    dbClose.addEventListener('click', function () { db.classList.add('hide'); });
  }

  /* first-run onboarding hint (dismissable, remembered) */
  var HINT_KEY = 'arcticflow.onboarded.v1';
  function showOnboard() {
    if (document.getElementById('onboardHint')) return;
    var hint = document.createElement('div');
    hint.className = 'onboard-hint';
    hint.id = 'onboardHint';
    hint.innerHTML =
      '<h4>Welcome to the demo</h4>' +
      '<p>Sample jobs, invoices and extras are already loaded. Click any row to edit, use <b>+ New job</b> to book one, and open <b>Invoices</b> to build one. All changes stay in your browser.</p>' +
      '<button class="btn btn-primary" type="button" data-hint="close">Got it</button>';
    hint.addEventListener('click', function (e) {
      if (e.target.closest('[data-hint=close]')) { hint.remove(); markOnboarded(); }
    });
    document.body.appendChild(hint);
  }
  function markOnboarded() {
    try { window.localStorage.setItem(HINT_KEY, '1'); } catch (e) {}
  }
  try {
    if (window.localStorage.getItem(HINT_KEY) !== '1') showOnboard();
  } catch (e) {
    showOnboard();
  }

  /* init — wrapped so a partial failure never leaves the UI stuck */
  try {
    renderAll();
  } catch (err) {
    /* worst case: show the demo banner and a readable error instead of freezing */
    if (db) db.classList.remove('hide');
    var msg = 'The demo could not load completely. Try “Reset demo data” in Settings.';
    toast(msg);
    if (window.console && console.error) console.error('Arctic Flow init error:', err);
  }
})();
