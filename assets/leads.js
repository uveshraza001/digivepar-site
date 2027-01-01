/* Lead tools: offer bar, floating WhatsApp, mobile call bar, free preview form, callback request, exit offer.
   Form entries go to your email through Web3Forms when DV.formKey is set. Without it, they open WhatsApp. */
(function () {
  const D = window.DV || {}, $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const wa = text => "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(text);
  const rs = n => "\u20B9" + n.toLocaleString("en-IN");
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* Where did this visitor come from? Add ?src=instagram to any link you share. */
  const srcParam = new URLSearchParams(location.search).get("src");
  if (srcParam) store.set("dv-src", srcParam.slice(0, 30));
  const source = store.get("dv-src") || (document.referrer ? new URL(document.referrer).hostname : "direct");

  const live = Date.now() <= new Date(D.offerEnds + "T23:59:59+05:30").getTime();
  const days = Math.max(0, Math.ceil((new Date(D.offerEnds + "T23:59:59+05:30").getTime() - Date.now()) / 864e5));

  /* 1. Launch offer, shown in the top utility strip with the real days left */
  const slot = $(".utility .wrap > span");
  if (live && slot) {
    slot.textContent = "";
    slot.classList.add("promo");
    const b = el("b", "", "Launch offer"), t = el("span", "", ` ${rs(D.launch.setup)} setup + ${rs(D.launch.monthly)}/month`), d = el("span", "days", `${days} ${days === 1 ? "day" : "days"} left`);
    const a = el("a", "", "Get a free preview"); a.href = (document.body.dataset.home ? "" : "index.html") + "#free-preview";
    slot.append(b, t, d, a);
  }

  /* 2. Floating WhatsApp button (desktop) */
  const fab = el("a", "wafab"); fab.href = wa("Hello Digi Vepar, I want a free sample website for my business. (from: " + source + ")");
  fab.target = "_blank"; fab.rel = "noopener"; fab.setAttribute("aria-label", "Chat on WhatsApp");
  fab.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg><span>Chat with us</span>';
  document.body.append(fab);

  /* 3. Sticky call bar (phones) */
  const mb = el("div", "mobbar");
  const call = el("a", "btn plain small", "Call us"); call.href = "tel:+" + D.whatsapp;
  const free = el("a", "btn gold small", "Free preview"); free.href = (document.body.dataset.home ? "" : "index.html") + "#free-preview";
  mb.append(call, free); document.body.append(mb); document.body.classList.add("hasbar");

  /* Sending a lead: email through Web3Forms if configured */
  async function send(kind, fields) {
    const payload = Object.assign({ subject: "Digi Vepar lead: " + kind, from_name: "Digi Vepar website", source, page: location.pathname, botcheck: "" }, fields);
    if (!D.formKey) return false;
    try {
      const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(Object.assign({ access_key: D.formKey }, payload)) });
      const j = await r.json(); return !!j.success;
    } catch (e) { return false; }
  }
  const cleanPhone = v => { const d = String(v).replace(/\D/g, ""); const n = d.length === 12 && d.startsWith("91") ? d.slice(2) : d; return /^[6-9]\d{9}$/.test(n) ? n : ""; };
  const demoLink = (name, area, type) => new URL("demo.html?" + new URLSearchParams({ n: name, a: area || "Surat", t: type || "shop", c: "" }), location.href).href;

  /* 4. Free preview form on the home page */
  const fp = $("#fpForm");
  if (fp) {
    const IND = window.DVIndustries, sel = fp.elements.type;
    if (IND) Object.entries(IND.groups).forEach(([g, title]) => { const og = document.createElement("optgroup"); og.label = title; IND.list.filter(x => x.g === g).forEach(x => og.append(new Option(x.n, x.k))); sel.append(og); });
    fp.addEventListener("submit", async e => {
      e.preventDefault();
      const f = new FormData(fp), phone = cleanPhone(f.get("phone")), msg = $("#fpMsg"), btn = fp.querySelector("button[type=submit]");
      if (f.get("botcheck")) return;
      if (!phone) { msg.textContent = "Please enter a 10-digit mobile number, for example 98765 43210."; msg.className = "bad"; fp.elements.phone.focus(); return; }
      btn.disabled = true; btn.textContent = "Sending\u2026"; msg.textContent = ""; msg.className = "";
      const typeName = sel.options[sel.selectedIndex].text, name = String(f.get("business")).trim(), area = String(f.get("area")).trim();
      const ok = await send("free preview", { name: f.get("name"), business: name, business_type: typeName, area, phone: "+91" + phone, note: f.get("need") || "" });
      const link = demoLink(name, area, sel.value);
      const text = `Hello Digi Vepar,\nI want a free sample website.\nName: ${f.get("name")}\nBusiness: ${name} (${typeName})\nArea: ${area || "-"}\nPhone: +91 ${phone}\nSample link: ${link}`;
      fp.hidden = true;
      const done = $("#fpDone"); done.hidden = false;
      $("#fpDoneTitle").textContent = ok ? "Request received. We will call you." : "One more step: send it on WhatsApp";
      $("#fpDoneText").textContent = ok ? "We will contact you on +91 " + phone + " with your free sample website. You can also look at it right now." : "Press the green button so your request reaches us. Your sample website is ready below.";
      $("#fpSample").href = link; $("#fpWa").href = wa(text);
      if (!ok) window.open(wa(text), "_blank", "noopener");
    });
    $("#fpAgain").addEventListener("click", () => { fp.hidden = false; $("#fpDone").hidden = true; fp.querySelector("button[type=submit]").disabled = false; fp.querySelector("button[type=submit]").textContent = "Get my free preview"; });
  }

  /* 5. Existing contact form also reaches your email */
  const enq = $("#enquiry");
  if (enq && D.formKey) enq.addEventListener("submit", () => {
    const f = new FormData(enq);
    send("contact form", { name: f.get("name"), business: f.get("business"), business_type: f.get("type"), area: f.get("area") || "", note: f.get("need") || "" });
  });

  /* 6. Callback request (also shown once when a desktop visitor is about to leave) */
  const dlg = el("dialog", "cb"); dlg.setAttribute("aria-labelledby", "cbTitle");
  dlg.innerHTML = `<form method="dialog" class="cbhead"><h2 id="cbTitle">Request a call back</h2><button class="x" aria-label="Close">\u2715</button></form>
  <p id="cbLead">Leave your number. We call you at the time you choose. No pressure to buy.</p>
  <form id="cbForm"><label>Your name<input name="name" required autocomplete="name"></label>
  <label>Mobile number<input name="phone" required inputmode="tel" autocomplete="tel" placeholder="98765 43210"></label>
  <label>Business name (optional)<input name="business" autocomplete="organization"></label>
  <label>Best time to call<select name="slot"><option>Morning, 10 am to 12 pm</option><option>Afternoon, 12 pm to 4 pm</option><option>Evening, 5 pm to 8 pm</option></select></label>
  <input type="text" name="botcheck" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
  <button class="btn" type="submit">Call me back</button><p id="cbMsg" role="status"></p></form>`;
  document.body.append(dlg);
  const openCb = (title, lead) => { $("#cbTitle", dlg).textContent = title || "Request a call back"; $("#cbLead", dlg).textContent = lead || "Leave your number. We call you at the time you choose. No pressure to buy."; if (!dlg.open) dlg.showModal(); };
  document.addEventListener("click", e => { const t = e.target.closest("[data-callback]"); if (t) { e.preventDefault(); openCb(); } });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  $("#cbForm", dlg).addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(e.target), phone = cleanPhone(f.get("phone")), msg = $("#cbMsg", dlg), btn = e.target.querySelector("button[type=submit]");
    if (f.get("botcheck")) return;
    if (!phone) { msg.textContent = "Please enter a 10-digit mobile number."; msg.className = "bad"; return; }
    btn.disabled = true; const ok = await send("call back", { name: f.get("name"), business: f.get("business") || "", phone: "+91" + phone, best_time: f.get("slot") });
    const text = `Hello Digi Vepar, please call me back.\nName: ${f.get("name")}\nPhone: +91 ${phone}\nBest time: ${f.get("slot")}`;
    if (ok) { msg.className = "good"; msg.textContent = "Done. We will call you on +91 " + phone + "."; setTimeout(() => dlg.close(), 2600); }
    else { msg.className = ""; msg.textContent = ""; const a = el("a", "btn wa-btn", "Send this request on WhatsApp"); a.href = wa(text); a.target = "_blank"; a.rel = "noopener"; msg.append("Almost done. ", a); window.open(wa(text), "_blank", "noopener"); }
    btn.disabled = false;
  });

  let shown = store.get("dv-exit");
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    setTimeout(() => document.addEventListener("mouseout", e => {
      if (shown || e.relatedTarget || e.clientY > 8 || document.querySelector("dialog[open]")) return;
      shown = "1"; store.set("dv-exit", "1");
      openCb("Before you go", "Want a free sample website for your business? Leave your number and we will call you.");
    }), 12000);
  }
})();
