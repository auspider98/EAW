/* Shared helpers for the Evan & Auburn wedding tools (vanilla JS, no build step). */
(function () {
  const EA = {};
  const KEY = 'ea-wedding-tools:';
  EA.embedded = window.self !== window.top;
  if (EA.embedded) document.documentElement.classList.add('embedded');

  EA.esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  EA.num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : 0; };
  EA.money = (n, cents) => (n < 0 ? '−$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
  EA.int = n => Math.round(n).toLocaleString('en-US');
  EA.ref = (p, label) => `<a class="ref" href="../binder/page.html?p=${p}" target="_blank" rel="noopener">${label || 'p. ' + p}</a>`;

  // Remember inputs on this device only (localStorage). Never shared, never uploaded.
  EA.load = (id, fallback) => { try { const v = JSON.parse(localStorage.getItem(KEY + id) || 'null'); return v == null ? fallback : v; } catch (e) { return fallback; } };
  EA.save = (id, val) => { try { localStorage.setItem(KEY + id, JSON.stringify(val)); return true; } catch (e) { return false; } };
  EA.clear = id => { try { localStorage.removeItem(KEY + id); } catch (e) {} };

  // Bind every [name] field inside root: restore saved values, save + call onChange on input.
  EA.bindForm = (root, id, defaults, onChange) => {
    const saved = EA.load(id, {});
    const vals = Object.assign({}, defaults, saved);
    root.querySelectorAll('[name]').forEach(el => {
      const k = el.name;
      if (!(k in vals)) return;
      if (el.type === 'checkbox') el.checked = !!vals[k]; else el.value = vals[k];
    });
    const read = () => { const o = {}; root.querySelectorAll('[name]').forEach(el => { o[el.name] = el.type === 'checkbox' ? el.checked : el.value; }); return o; };
    const go = () => { const v = read(); EA.save(id, v); onChange(v); };
    root.addEventListener('input', go);
    root.addEventListener('change', go);
    onChange(read());
    return { read, reset: () => { EA.clear(id); root.querySelectorAll('[name]').forEach(el => { const d = defaults[el.name]; if (el.type === 'checkbox') el.checked = !!d; else el.value = d == null ? '' : d; }); go(); } };
  };

  EA.download = (name, text, type) => {
    const blob = new Blob([text], { type: type || 'text/plain' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  // Header: "Open full screen" when embedded in the website; Print + Reset buttons.
  EA.header = (opts) => {
    const bar = document.querySelector('[data-ea-bar]');
    if (!bar) return;
    let h = '';
    if (EA.embedded) h += `<a class="btn ghost sm" href="${location.pathname.split('/').pop()}" target="_blank" rel="noopener">Open full screen ↗</a>`;
    if (opts && opts.print !== false) h += '<button class="btn ghost sm" type="button" data-ea-print>Print</button>';
    if (opts && opts.reset) h += '<button class="btn ghost sm" type="button" data-ea-reset>Start over</button>';
    bar.insertAdjacentHTML('beforeend', h);
    const p = bar.querySelector('[data-ea-print]'); if (p) p.onclick = () => (opts.onPrint ? opts.onPrint() : window.print());
    const r = bar.querySelector('[data-ea-reset]');
    if (r) r.onclick = () => { if (r.dataset.sure) { opts.reset(); r.textContent = 'Start over'; delete r.dataset.sure; } else { r.dataset.sure = 1; r.textContent = 'Tap again to clear'; setTimeout(() => { r.textContent = 'Start over'; delete r.dataset.sure; }, 3000); } };
  };

  // Tell a parent page how tall we are (for auto-sizing embeds). Message: {type:'sw-embed-height', height, src}
  EA.reportHeight = () => {
    if (!EA.embedded) return;
    let last = 0;
    const send = () => { const h = Math.ceil(document.documentElement.scrollHeight); if (Math.abs(h - last) > 2) { last = h; try { window.parent.postMessage({ type: 'sw-embed-height', height: h, src: location.pathname }, '*'); } catch (e) {} } };
    try { new ResizeObserver(send).observe(document.body); } catch (e) { setInterval(send, 1000); }
    window.addEventListener('load', send); send();
  };


  // Guest Manager counts (same browser), for calculators that need headcounts.
  EA.gmCounts = () => {
    const M = EA.load('guest-manager', null);
    if (!M || !Array.isArray(M.guests) || !M.guests.length) return null;
    const ap = M.guests.filter(g => g.approval === 'Approved'), exp = ap.filter(g => g.rsvp !== 'Declined');
    const kid = g => g.age === 'Child';
    return { approved: ap.length, kids: ap.filter(kid).length, expected: exp.length, expAdults: exp.filter(g => !kid(g)).length, expKids: exp.filter(kid).length,
      attending: ap.filter(g => g.rsvp === 'Attending').length, declined: ap.filter(g => g.rsvp === 'Declined').length, awaiting: ap.filter(g => g.rsvp === 'Awaiting').length };
  };
  // Offer to fill fields from the Guest Manager. fill(counts) → { text, set: { fieldName: value } }
  EA.gmOffer = fill => {
    const top = document.querySelector('.top'); if (!top) return;
    const c = EA.gmCounts(), box = document.createElement('div');
    box.className = 'write'; box.style.margin = '0 0 14px';
    if (!c) box.innerHTML = 'Once your guests are in the <a href="guests.html">Guest Manager</a>, this tool can fill in the counts for you.';
    else {
      const f = fill(c);
      box.innerHTML = `<b>From the Guest Manager:</b> ${f.text} <button class="btn sm" type="button" style="margin-left:6px">Use these numbers</button>`;
      box.querySelector('button').onclick = () => {
        Object.entries(f.set).forEach(([k, v]) => { const el = document.querySelector(`[name="${k}"]`); if (el) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); } });
        box.querySelector('button').textContent = 'Filled in ✓';
      };
    }
    top.after(box);
  };
  EA.wedding = { date: '2028-06-03', a: 'Evan', b: 'Auburn' };
  window.EA = EA;
  document.addEventListener('DOMContentLoaded', EA.reportHeight);
})();
