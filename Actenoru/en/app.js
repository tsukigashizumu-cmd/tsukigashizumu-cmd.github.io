(() => {
  "use strict";
  const picker = document.getElementById("lang");
  const rtl = new Set(["ar-SA", "he", "ur-PK"]);
  const sharedShots = { "en-AU": "en-US", "en-CA": "en-US", "en-GB": "en-US" };
  let locales = null;

  function match(wanted) {
    if (!wanted) return null;
    const codes = Object.keys(locales);
    const lower = wanted.toLowerCase();
    if (/^zh/.test(lower)) return /hant|tw|hk|mo/.test(lower) ? "zh-Hant" : "zh-Hans";
    if (/^(nb|nn)/.test(lower)) return "no";
    if (lower === "en") return "en-US";
    return codes.find(c => c.toLowerCase() === lower)
      || codes.find(c => c.toLowerCase().split("-")[0] === lower.split("-")[0]) || null;
  }

  function render(code) {
    const text = locales[code];
    document.documentElement.lang = code;
    document.documentElement.dir = rtl.has(code) ? "rtl" : "ltr";
    document.title = text.name;
    document.getElementById("name").textContent = text.name;
    document.getElementById("subtitle").textContent = text.subtitle;
    const box = document.getElementById("description");
    box.replaceChildren();
    text.description.split("\n\n").map(b => b.trim()).filter(Boolean).forEach(block => {
      const lines = block.split("\n");
      if (lines[0].startsWith("■")) {
        const h = document.createElement("h2");
        h.textContent = lines.shift().slice(1).trim();
        box.append(h);
      }
      if (lines.length) {
        const p = document.createElement("p");
        p.textContent = lines.join("\n");
        box.append(p);
      }
    });
    const shots = sharedShots[code] || code;
    document.querySelectorAll("#shots img").forEach((img, i) => {
      img.src = "assets/shots/" + shots + "_0" + (i + 1) + ".webp";
    });
    picker.value = code;
  }

  fetch("assets/locales.json").then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(data => {
    locales = data;
    const url = new URL(location.href);
    const code = match(url.searchParams.get("language"))
      || (navigator.languages || []).map(match).find(Boolean) || "en-US";
    render(code);
    picker.addEventListener("change", () => {
      url.searchParams.set("language", picker.value);
      history.replaceState(null, "", url);
      render(picker.value);
    });
  }).catch(() => { picker.parentElement.hidden = true; });
})();
