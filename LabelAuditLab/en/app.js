(async () => {
  const pick = document.getElementById('lang'), shots = ['01', '02', '03', '04', '06', '08'];
  let all;
  try { all = await (await fetch('assets/locales.json')).json(); } catch { return; }
  const el = (tag, text) => { const x = document.createElement(tag); if (text) x.textContent = text; return x; };
  const find = (code) => {
    if (!code) return null;
    const keys = Object.keys(all), low = code.toLowerCase();
    if (/^zh/.test(low)) return /hant|tw|hk|mo/.test(low) ? 'zh-Hant' : 'zh-Hans';
    if (/^(nb|nn|no)\b/.test(low)) return 'no';
    if (low === 'en') return 'en-US';
    return keys.find(k => k.toLowerCase() === low) || keys.find(k => k.split('-')[0].toLowerCase() === low.split('-')[0]) || null;
  };
  const show = (code) => {
    const d = all[code];
    document.documentElement.lang = code;
    document.documentElement.dir = /^(ar|he|ur)/.test(code) ? 'rtl' : 'ltr';
    pick.value = code;
    document.getElementById('slogan').textContent = d.slogan;
    document.getElementById('lead').replaceChildren(...d.lead.map(x => el('p', x)));
    const row = document.getElementById('shots');
    row.replaceChildren(...shots.map((n, i) => {
      const x = el('img'); x.width = 440; x.height = 956; x.alt = d.alt[i]; if (i > 2) x.loading = 'lazy';
      x.src = `assets/shots/${code}_${n}.webp`; return x;
    }));
    row.scrollLeft = 0;
    document.getElementById('sections').replaceChildren(...d.sections.map(([title, ...rows]) => {
      const box = el('section'); box.append(el('h2', title));
      const steps = /^\d+\./.test(rows[0]), dots = rows[0].startsWith('•');
      if (steps || dots) {
        const list = el(steps ? 'ol' : 'ul');
        rows.forEach(x => list.append(el('li', x.replace(steps ? /^\d+\.\s*/ : /^•\s*/, ''))));
        box.append(list);
      } else rows.forEach(x => box.append(el('p', x)));
      return box;
    }));
  };
  pick.addEventListener('change', () => { show(pick.value); history.replaceState(null, '', '?language=' + pick.value); });
  const asked = new URLSearchParams(location.search).get('language');
  show(find(asked) || (navigator.languages || []).map(find).find(Boolean) || 'en-US');
})();
