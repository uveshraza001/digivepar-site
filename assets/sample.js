/* Builds the sample client website shown in previews and on demo.html */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const T = {
    shop: { demo: "Shree Fashion House", color: "#8e1b4a", serif: true, kicker: "Sarees, kurtis and dress material", line: "New collection for every celebration", about: "Visit the showroom to see fabric and colour in person, or send us a message and we will share pictures on WhatsApp.", head: "Our collection", cta: "Order on WhatsApp", items: [["Festive sarees", "Silk and georgette"], ["Designer kurtis", "Daily and party wear"], ["Dress material", "Unstitched sets"], ["Wedding range", "By appointment"]] },
    trade: { demo: "Krishna Textiles", color: "#0f4c5c", serif: true, kicker: "Fabric manufacturer and wholesaler", line: "Quality fabric for wholesale buyers", about: "Share your quality, quantity and delivery city. We send current designs and a written quotation.", head: "Fabric range", cta: "Ask for bulk rates", items: [["Georgette", "Printed and dyed"], ["Cotton", "Shirting and dress"], ["Silk blend", "Jacquard weaves"], ["Digital print", "Custom designs"]] },
    food: { demo: "Annapurna Kitchen", color: "#9a3412", serif: false, kicker: "Pure vegetarian kitchen", line: "Fresh Gujarati food, made today", about: "Dine in, take a parcel or order for a family function. Message us with your time and number of people.", head: "From our menu", cta: "Order a parcel", items: [["Gujarati thali", "Lunch and dinner"], ["Farsan", "Dhokla and khandvi"], ["Sweets", "Made to order"], ["Beverages", "Chaas, tea and juice"]] },
    care: { demo: "Glow Care Studio", color: "#7a3e65", serif: true, kicker: "Salon and personal care", line: "Care that fits your day", about: "Choose a service, pick a time and we will confirm your visit on WhatsApp.", head: "Our services", cta: "Book a visit", items: [["Hair care", "Cut, colour and spa"], ["Skin care", "Facials and clean-up"], ["Bridal", "Trial available"], ["Packages", "Monthly care plans"]] },
    coach: { demo: "Bright Path Classes", color: "#1e3f66", serif: false, kicker: "Coaching classes", line: "Small batches and regular practice", about: "Meet the faculty, attend a demo class and choose the batch timing that suits your child.", head: "Courses", cta: "Book a demo class", items: [["Std 8 to 10", "All main subjects"], ["Commerce", "Std 11 and 12"], ["Spoken English", "Evening batches"], ["Computer basics", "Weekend batches"]] },
    service: { demo: "Reliable Home Services", color: "#245c45", serif: false, kicker: "Repair and installation", line: "Skilled work at your home or office", about: "Send a photo of the problem and your area. We confirm the visit time and charges before starting.", head: "What we do", cta: "Request a visit", items: [["Installation", "Fittings and fixtures"], ["Repair", "Same-area visits"], ["Maintenance", "Annual plans"], ["Site survey", "Written estimate"]] }
  };
  (window.DVIndustries ? window.DVIndustries.list : []).forEach(x => { if (x.items) T[x.k] = x; });
  const label = k => { const x = window.DVIndustries && window.DVIndustries.list.find(y => y.k === k); return x ? x.n : k; };
  const icon = n => window.dvIcon(n);
  const pic = (o, i) => {
    if (o.photos && o.photos[i]) return `<img src="${o.photos[i]}" alt="">`;
    const n = (window.DVPhotos || {})[o.type];
    if (n) return `<img src="assets/photos/${o.type}-${i % n}.jpg" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">`;
    return window.DVArt(o.type, i, o.color);
  };
  function resolve(o) { const t = T[o.type] || T.shop; return { type: T[o.type] ? o.type : "shop", t, name: (o.name || "").trim() || t.demo, area: (o.area || "").trim() || "Adajan, Surat", color: /^#[0-9a-f]{6}$/i.test(o.color || "") ? o.color : t.color, photos: o.photos || [] }; }
  function body(raw) {
    const o = resolve(raw), t = o.t, n = esc(o.name), a = esc(o.area), initial = esc((o.name.match(/\p{L}|\p{N}/u) || ["D"])[0].toUpperCase());
    return `<div class="w${t.serif ? " serif" : ""}" style="--c:${o.color}">
<div class="strip"><div class="in"><span>${icon("map-pin")} ${a}</span><span>${icon("clock")} Open 10:00 am to 8:00 pm</span></div></div>
<header><div class="in"><a class="brand" href="#top" data-go="top"><b>${initial}</b><span>${n}<small>${t.kicker}</small></span></a><nav><a href="#range" data-go="range">${t.head}</a><a href="#about" data-go="about">About</a><a href="#visit" data-go="visit">Visit us</a></nav><button class="btn" data-act="chat">${icon("message-circle")}<span>WhatsApp</span></button></div></header>
<section class="hero" id="top"><div class="in"><div class="copy"><h1>${t.line}</h1><p>${n}, ${a}</p><div class="cta"><button class="btn" data-act="chat">${t.cta}</button><button class="btn ghost" data-go="range">View ${t.head.toLowerCase()}</button></div></div><div class="shot">${pic(o, 0)}</div></div></section>
<section id="range"><div class="in"><h2>${t.head}</h2><p class="lead">Tap the button on any item to add it to your enquiry.</p><div class="grid">${t.items.map((x, i) => `<article><div class="ph">${pic(o, i)}</div><h3>${x[0]}</h3><p>${x[1]}</p><button class="add" data-add="${x[0]}">${icon("plus")} Add to enquiry</button></article>`).join("")}</div></div></section>
<section id="about" class="tint"><div class="in two"><div class="ph tall">${pic(o, 2)}</div><div><h2>About ${n}</h2><p class="lead">${t.about}</p><ul><li>${icon("check")} Clear prices shared before you order</li><li>${icon("check")} Pay by UPI, cash or bank transfer</li><li>${icon("check")} Reply on WhatsApp during working hours</li></ul></div></div></section>
<section id="visit"><div class="in two"><div><h2>Visit us</h2><dl><dt>Address</dt><dd>${a}, Gujarat</dd><dt>Hours</dt><dd>Monday to Saturday, 10:00 am to 8:00 pm</dd><dt>Phone</dt><dd>Your business number</dd></dl><div class="cta"><button class="btn" data-act="call">${icon("phone")} Call</button><button class="btn ghost dark" data-act="map">${icon("navigation")} Directions</button></div></div>
<div class="map"><svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="#e8ede6"/><path d="M30 20h90v70H30zM250 140h110v90H250z" fill="#cfe3c4"/><path d="M0 110h400M0 205l400-40M140 0v260M290 0l-50 260" stroke="#fff" stroke-width="15" fill="none"/><path d="M0 245q100-35 200 0t200-10v25H0z" fill="#b6d7ef"/><path d="M190 62c-19 0-32 14-32 30 0 23 32 48 32 48s32-25 32-48c0-16-13-30-32-30z" fill="var(--c)"/><circle cx="190" cy="91" r="11" fill="#fff"/></svg></div></div></section>
<footer><div class="in"><strong>${n}</strong><span>${a}</span><span>Sample website by Digi Vepar</span></div></footer>
<button class="bag" data-act="bag" hidden>${icon("shopping-bag")} <span></span></button><div class="toast" role="status" hidden></div></div>`;
  }
  const css = `*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}body{font:400 16px/1.6 "Hind Vadodara",system-ui,sans-serif;color:#1c2027;background:#fff;overflow-wrap:anywhere}
.ic{width:1.1em;height:1.1em;flex:none;vertical-align:-.18em}svg{display:block}.ic{display:inline-block}img{display:block}.in{max-width:1140px;margin:auto;padding:0 28px}
a{color:inherit;text-decoration:none}.brand span{color:#1c2027}.brand small{color:#6b6f77}\nh1,h2,h3{font-family:"Bricolage Grotesque",sans-serif;line-height:1.12;font-weight:700}.serif h1,.serif h2,.serif h3,.serif .brand span{font-family:Marcellus,Georgia,serif;font-weight:400}
.strip{background:var(--c);color:#fff;font-size:13.5px}.strip .in{display:flex;justify-content:space-between;gap:12px;padding-block:6px}
header{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid #ebe8e4}header .in{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:12px}
.brand{display:flex;align-items:center;gap:12px;cursor:pointer;min-width:0}.brand b{flex:none;width:44px;height:44px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-size:21px}.brand span{font:700 20px/1.15 "Bricolage Grotesque",sans-serif;display:flex;flex-direction:column}.brand small{font:400 12.5px "Hind Vadodara",sans-serif;color:#6b6f77}
nav{display:flex;gap:30px;font-weight:600}nav a{cursor:pointer}nav a:hover{color:var(--c)}
button{font:600 15px "Hind Vadodara",sans-serif;cursor:pointer}.btn{display:inline-flex;align-items:center;gap:8px;background:var(--c);color:#fff;border:1.5px solid var(--c);border-radius:4px;padding:10px 22px;min-height:44px}.btn.ghost{background:transparent}.btn.ghost.dark{color:var(--c)}
.hero{background:var(--c);color:#fff}.hero .in{display:grid;grid-template-columns:1fr 1.05fr;gap:48px;align-items:center;padding-block:56px}.hero h1{font-size:54px}.hero p{margin-top:14px;font-size:19px;opacity:.9}.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.hero .btn{background:#fff;color:#1c2027;border-color:#fff}.hero .btn.ghost{background:transparent;color:#fff}
.shot{aspect-ratio:4/3;border-radius:200px 200px 10px 10px;overflow:hidden;border:8px solid rgba(255,255,255,.18)}.shot>*,.ph>*{width:100%;height:100%;object-fit:cover}
section{scroll-margin-top:70px}#range,#visit{padding:64px 0}.tint{background:#f7f4f0;padding:64px 0}h2{font-size:36px}.lead{color:#5b6069;margin-top:8px;font-size:17px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:30px}article{display:flex;flex-direction:column}.ph{aspect-ratio:4/5;border-radius:6px;overflow:hidden;background:#eee}article h3{font-size:19px;margin-top:14px}article p{color:#6b6f77;font-size:15px;flex:1}.add{display:flex;justify-content:center;align-items:center;gap:6px;margin-top:10px;background:#fff;border:1.5px solid #d9d4ce;border-radius:4px;min-height:42px}.add[aria-pressed=true]{background:var(--c);color:#fff;border-color:var(--c)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}.ph.tall{aspect-ratio:5/4}ul{list-style:none;margin-top:20px}li{display:flex;gap:10px;align-items:center;padding:8px 0;font-weight:600}li .ic{color:var(--c)}
dt{font-size:13.5px;color:#6b6f77;margin-top:16px}dd{font-weight:600}.map{border-radius:10px;overflow:hidden;aspect-ratio:3/2}.map svg{width:100%;height:100%}
footer{background:#17181c;color:#cfd2d8;font-size:14px;padding:28px 0 90px}footer .in{display:flex;flex-wrap:wrap;gap:8px 28px;justify-content:space-between}footer strong{color:#fff;font-size:18px}
.bag{position:fixed;right:16px;bottom:16px;z-index:8;display:flex;align-items:center;gap:8px;background:#128c4b;color:#fff;border:0;border-radius:30px;padding:13px 22px;box-shadow:0 8px 24px rgba(0,0,0,.3)}.toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:9;width:max-content;max-width:88%;background:#17181c;color:#fff;border-radius:8px;padding:12px 18px;font-size:14.5px;white-space:pre-line}[hidden]{display:none!important}
@media(max-width:760px){.in{padding:0 18px}nav,.btn span,.strip span+span{display:none}header .btn{padding:10px 13px}.brand span{font-size:17px}.hero .in,.two{grid-template-columns:1fr;gap:28px}.hero .in{padding-block:30px 38px}.hero h1{font-size:34px}.shot{order:-1;border-radius:140px 140px 8px 8px}.grid{grid-template-columns:1fr 1fr;gap:14px}h2{font-size:27px}article h3{font-size:16.5px}#range,#visit,.tint{padding:40px 0}.add{font-size:13.5px}}`;
  // Clicks inside a sample site: scroll, enquiry list, and explanations of what the live site would do
  function wire(doc) {
    if (doc.dvWired) return; doc.dvWired = true; let timer;
    const say = m => { const x = doc.querySelector(".toast"); x.textContent = m; x.hidden = false; clearTimeout(timer); timer = setTimeout(() => x.hidden = true, 3500); };
    doc.addEventListener("click", e => {
      const b = e.target.closest("[data-go],[data-add],[data-act]"); if (!b) return; e.preventDefault();
      if (b.dataset.go) { const s = doc.getElementById(b.dataset.go); doc.defaultView.scrollTo({ top: b.dataset.go === "top" ? 0 : s.getBoundingClientRect().top + doc.defaultView.scrollY - 68, behavior: "smooth" }); return; }
      const picked = () => [...doc.querySelectorAll(".add[aria-pressed=true]")].map(x => x.dataset.add);
      if (b.dataset.add) { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); b.innerHTML = on ? icon("check") + " Added" : icon("plus") + " Add to enquiry";
        const bag = doc.querySelector(".bag"), c = picked().length; bag.hidden = !c; bag.querySelector("span").textContent = "Send enquiry (" + c + ")"; return; }
      say({ chat: "On your live website, this opens WhatsApp chat with your business.", call: "On your live website, this calls your business number.", map: "On your live website, this opens directions to your address.", bag: "Your customer would send this on WhatsApp:\nI am interested in " + picked().join(", ") }[b.dataset.act]);
    });
  }
  window.DVSample = { types: T, label, resolve, body, wire,
    document: o => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sample website</title><link rel="stylesheet" href="assets/fonts.css"><style>${css}</style></head><body>${body(o)}</body></html>`,
    mount(frame, o) { const d = frame.contentDocument;
      if (frame.dvReady && d && d.querySelector(".w")) { const y = frame.contentWindow.scrollY; d.body.innerHTML = body(o); frame.contentWindow.scrollTo({ top: y, behavior: "instant" }); return; }
      frame.dvOpts = o; if (frame.dvHooked && !d) { frame.srcdoc = this.document(o); return; } if (!frame.dvHooked) { frame.dvHooked = true; frame.addEventListener("load", () => { const x = frame.contentDocument; if (!x || !x.querySelector(".w")) return; frame.dvReady = true; x.body.innerHTML = body(frame.dvOpts); wire(x); }); frame.srcdoc = this.document(o); } }
  };
})();
