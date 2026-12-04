(function () {
  const D = window.DV || {}, $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  if (D.analyticsToken) {
    const s = document.createElement("script");
    s.defer = true; s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: D.analyticsToken }));
    document.head.append(s);
  }
  const note = $("#analyticsNote"); if (note) note.hidden = !D.analyticsToken;

  const list = $("footer .cols > div:nth-child(2) ul");
  if (D.email && list) {
    const li = el("li"), a = el("a", "", D.email); a.href = "mailto:" + D.email; li.append(a); list.append(li);
    const big = $("#contact .big");
    if (big) { const a2 = el("a", "", D.email); a2.href = "mailto:" + D.email; big.append(document.createElement("br"), a2); }
    const ld = $('script[type="application/ld+json"]');
    if (ld) { try { const j = JSON.parse(ld.textContent); j.email = D.email; ld.textContent = JSON.stringify(j); } catch (e) {} }
  }
  if (D.reviewUrl && list) {
    const li = el("li"), a = el("a", "", "Review us on Google"); a.href = D.reviewUrl; a.target = "_blank"; a.rel = "noopener"; li.append(a); list.append(li);
  }

  const box = $("#testi"), sec = $("#reviews");
  if (box && sec && Array.isArray(D.testimonials) && D.testimonials.length) {
    D.testimonials.forEach(t => {
      const li = el("li"), q = el("blockquote", "", "\u201C" + t.text + "\u201D");
      const who = el("b", "", t.name), where = el("small", "", [t.business, t.area].filter(Boolean).join(", "));
      li.append(q, who, where); box.append(li);
    });
    sec.style.display = "";
  }

  const vid = $("#video");
  if (vid && location.protocol.startsWith("http")) {
    fetch("assets/demo.mp4", { method: "HEAD" }).then(r => { if (r.ok) vid.style.display = ""; }).catch(() => {});
  }
})();
