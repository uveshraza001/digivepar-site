(function () {
  const D = window.DV, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rs = n => "₹" + n.toLocaleString("en-IN");
  const wa = text => "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(text);
  const open = text => window.open(wa(text), "_blank", "noopener");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  // Offer dates and prices (offer ends at midnight India time)
  const live = Date.now() <= new Date(D.offerEnds + "T23:59:59+05:30").getTime();
  const plan = live ? D.launch : D.regular;
  const prices = { setup: plan.setup, monthly: plan.monthly, nsetup: D.regular.setup, nmonthly: D.regular.monthly };
  $$("[data-price]").forEach(e => e.textContent = rs(prices[e.dataset.price]));
  $$("[data-offer]").forEach(e => e.hidden = !live);
  $$("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });

  const menu = $("#menu"), nav = $("#nav");
  if (menu) {
    const set = o => { nav.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); };
    menu.addEventListener("click", () => set(!nav.classList.contains("open")));
    nav.addEventListener("click", e => e.target.closest("a") && set(false));
    addEventListener("keydown", e => e.key === "Escape" && set(false));
  }

  // Add-ons and estimate builder
  const list = $("#addonList");
  if (list) {
    const picked = new Set();
    try { JSON.parse(localStorage.getItem("dv-addons") || "[]").forEach(i => D.addons.some(a => a[0] === i) && picked.add(i)); } catch (e) {}
    const filter = $("#filter");
    Object.entries(D.types).forEach(([k, v]) => filter.append(new Option(v, k)));
    const priceText = a => a[4] == null ? "Custom quote" : a[4] === 0 && a[5] ? rs(a[5]) + "/month" : rs(a[4]) + (a[5] ? " + " + rs(a[5]) + "/month" : " setup");
    const total = () => {
      const sel = D.addons.filter(a => picked.has(a[0]));
      const once = plan.setup + sel.reduce((s, a) => s + (a[4] || 0), 0), month = plan.monthly + sel.reduce((s, a) => s + a[5], 0);
      $("#once").textContent = rs(once); $("#month").textContent = rs(month);
      $("#chosen").replaceChildren(...sel.map(a => el("li", "", a[2] + ": " + priceText(a))));
      $("#none").hidden = sel.length > 0;
      $("#customNote").hidden = !sel.some(a => a[4] == null);
      $("#send").href = wa(["Hello Digi Vepar, I am interested in the Business Booster Package.",
        sel.length ? "Add-ons:\n" + sel.map(a => "- " + a[2] + " (" + priceText(a) + ")").join("\n") : "No add-ons yet.",
        "Estimate: " + rs(once) + " one-time + " + rs(month) + " per month" + (sel.some(a => a[4] == null) ? " (custom items extra)" : "")].join("\n\n"));
      $("#send2").href = $("#send").href;
      $("#jump").textContent = rs(once) + " + " + rs(month) + "/mo";
      try { localStorage.setItem("dv-addons", JSON.stringify([...picked])); } catch (e) {}
    };
    const draw = () => {
      const f = filter.value; list.replaceChildren();
      Object.entries(D.groups).forEach(([g, title]) => {
        const items = D.addons.filter(a => a[1] === g && (!f || !a[6] || a[6].split(" ").includes(f)));
        if (!items.length) return;
        const sec = el("section", "group"), ul = el("ul", "rows"); sec.append(el("h2", "", title), ul);
        items.forEach(a => {
          const li = el("li"), lab = el("label", "row"), box = el("input"), body = el("span", "what");
          box.type = "checkbox"; box.checked = picked.has(a[0]);
          box.addEventListener("change", () => { box.checked ? picked.add(a[0]) : picked.delete(a[0]); total(); });
          body.append(el("strong", "", a[2]), el("span", "", a[3]));
          lab.append(box, body, el("span", "cost", priceText(a))); li.append(lab); ul.append(li);
        });
        list.append(sec);
      });
    };
    filter.addEventListener("change", draw);
    $("#clear").addEventListener("click", () => { picked.clear(); draw(); total(); });
    draw(); total();
  }

  // Enquiry form opens WhatsApp
  const form = $("#enquiry");
  if (form) {
    const sel = form.elements.type;
    Object.values(D.types).forEach(v => sel.append(new Option(v, v)));
    form.addEventListener("submit", e => {
      e.preventDefault(); const f = new FormData(form);
      open(`Hello Digi Vepar,\nName: ${f.get("name")}\nBusiness: ${f.get("business")}\nType: ${f.get("type")}\nArea: ${f.get("area") || "-"}\nI need: ${f.get("need") || "A free demo"}`);
      $("#sent").hidden = false;
    });
  }

  // Quotation generator
  const q = $("#qform");
  if (q) {
    const rows = $("#qrows");
    const money = n => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const paint = () => {
      $$("[data-q]").forEach(o => { const v = q.elements[o.dataset.q].value.trim(); o.textContent = v || o.dataset.empty || ""; });
      const d = q.elements.date.value; $("#qdate").textContent = d ? d.split("-").reverse().join("/") : "";
      let sub = 0, n = 0; const body = $("#qbody"); body.replaceChildren();
      $$(".qrow", rows).forEach(r => {
        const [item, qty, rate] = $$("input", r), a = Math.max(0, +qty.value || 0) * Math.max(0, +rate.value || 0);
        if (!item.value.trim() && !a) return; sub += a;
        const tr = el("tr"); [++n, item.value, qty.value || "0", money(Math.max(0, +rate.value || 0)), money(a)].forEach(v => tr.append(el("td", "", v))); body.append(tr);
      });
      const disc = Math.min(sub, Math.max(0, +q.elements.discount.value || 0));
      $("#qsub").textContent = money(sub); $("#qdisc").textContent = money(disc); $("#qtotal").textContent = money(sub - disc);
    };
    const add = (i = "", n = "", r = "") => {
      const d = el("div", "qrow");
      [["Item", "text", i], ["Qty", "number", n], ["Rate (₹)", "number", r]].forEach(([label, t, v]) => {
        const l = el("label", "", label), x = el("input"); x.type = t; x.value = v; if (t === "number") { x.min = 0; x.step = "any"; x.inputMode = "decimal"; } l.append(x); d.append(l);
      });
      const b = el("button", "remove", "Remove"); b.type = "button"; b.addEventListener("click", () => { d.remove(); paint(); }); d.append(b); rows.append(d);
    };
    const now = new Date(); q.elements.date.value = new Date(now - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    add("Sample product A", 10, 250); add("Sample product B", 2, 1200);
    $("#addRow").addEventListener("click", () => { add(); paint(); $(".qrow:last-child input", rows).focus(); });
    q.addEventListener("input", paint); q.addEventListener("submit", e => { e.preventDefault(); window.print(); }); paint();
  }
})();
