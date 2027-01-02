(function () {
  const studio = document.getElementById("studio"); if (!studio) return;
  const D = window.DV, S = window.DVSample, I = window.dvIcon, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const wa = t => "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(t);
  const state = { name: "", area: "", type: "shop", color: "", photos: [] };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // scale real-size pages into the device frames
  const fit = () => $$(".screen").forEach(s => { const f = s.querySelector("iframe"), w = +s.dataset.w, k = s.clientWidth / w; if (!k) return; f.style.width = w + "px"; f.style.height = s.clientHeight / k + "px"; f.style.transform = "scale(" + k + ")"; });
  new ResizeObserver(fit).observe(studio);
  const qr = text => { const q = window.qrcode(0, "M"); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); };

  function surfaces(o) {
    const t = o.t, n = esc(o.name), a = esc(o.area), ini = esc((o.name.match(/\p{L}|\p{N}/u) || ["D"])[0].toUpperCase()), art = i => o.photos[i] ? `<img src="${o.photos[i]}" alt="">` : window.DVArt(o.type, i, o.color);
    $("#map").innerHTML = `<div class="gm"><div class="gm-map"><svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice"><rect width="360" height="200" fill="#e9eee7"/><path d="M20 15h80v55H20zM235 110h100v60H235z" fill="#cde6c2"/><path d="M0 85h360M0 165l360-35M120 0v200M265 0l-40 200" stroke="#fff" stroke-width="12" fill="none"/><path d="M0 188q90-28 180 0t180-8v20H0z" fill="#aad3f0"/><path d="M180 52c-15 0-26 11-26 25 0 19 26 41 26 41s26-22 26-41c0-14-11-25-26-25z" fill="#d93025"/><circle cx="180" cy="77" r="9" fill="#7f1d16"/></svg><div class="gm-search">${I("search")}<span>${n}</span>${I("x")}</div></div>
      <div class="gm-body"><h4>${n}</h4><p class="muted">${esc(S.label(o.type))}</p><p><b class="open">Open</b> <span class="muted">Closes 8 pm</span></p><div class="gm-actions">${[["navigation", "Directions"], ["phone", "Call"], ["bookmark", "Save"], ["share-2", "Share"]].map(x => `<span><i>${I(x[0])}</i>${x[1]}</span>`).join("")}</div><div class="gm-tabs"><span>Overview</span><span>Products</span><span>Photos</span></div><div class="gm-photos">${[0, 1, 2].map(i => `<div>${art(i)}</div>`).join("")}</div><p class="gm-row">${I("map-pin")}<span>${a}, Gujarat</span></p><p class="gm-row">${I("globe")}<span>${esc($("#url").textContent)}</span></p></div></div>`;
    const tick = `<em>${I("check-check")}</em>`;
    $("#chat").innerHTML = `<div class="wa"><div class="wa-top">${I("chevron-left")}<b>${ini}</b><span>${n}<small>Business account</small></span>${I("video")}${I("phone")}${I("ellipsis-vertical")}</div><div class="wa-body"><div class="day">Today</div>
      <div class="m me">Hello, do you have ${esc(t.items[0][0].toLowerCase())}?<time>11:42 am ${tick}</time></div><div class="m">Welcome to <strong>${n}</strong>. Thank you for your message. Here is our catalogue.<time>11:42 am</time></div>
      <div class="m card-m"><div class="ph">${art(0)}</div><strong>${t.items[0][0]}</strong><span>${t.items[0][1]}</span><div class="view-b">View catalogue</div><time>11:43 am</time></div>
      <div class="m me">Please share the price.<time>11:44 am ${tick}</time></div><div class="m">Sure. Tell us the quantity and we will send a quotation.<time>11:44 am</time></div></div><div class="wa-in"><span>${I("smile")}<i>Message</i>${I("paperclip")}${I("camera")}</span><b>${I("mic")}</b></div></div>`;
    $("#paper").innerHTML = `<div class="a4" style="--c:${o.color}"><div class="a4-head"><div><h4>${n}</h4><p>${a}, Gujarat</p></div><strong>Quotation</strong></div><div class="a4-meta"><p>To<br><b>Sample customer</b></p><p>No. Q-001<br>Valid for 15 days</p></div><table><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody><tr><td>${t.items[0][0]}</td><td>10</td><td>250</td><td>2,500</td></tr><tr><td>${t.items[1][0]}</td><td>2</td><td>1,200</td><td>2,400</td></tr></tbody></table><div class="a4-total"><span>Total</span><b>₹4,900</b></div><p class="a4-foot">This is a quotation, not a tax invoice.<br>For ${n}</p><div class="sign">Authorised signatory</div></div>`;
    $("#stand").innerHTML = `<div class="table"><div class="acrylic" style="--c:${o.color}"><div class="a-top">${n}</div><p>Scan to chat with us</p><div class="code">${qr(wa("Hello Digi Vepar, I scanned the sample counter stand and want one for " + o.name + "."))}</div><p class="small">WhatsApp</p></div><div class="base"></div></div>`;
  }
  let timer;
  function paint() {
    const o = S.resolve(state);
    $("#url").textContent = "www." + (o.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "yourbusiness") + ".in";
    $("#bizName").placeholder = o.t.demo;
    S.mount($("#deskFrame"), state); S.mount($("#phoneFrame"), state); if ($("#full").open) S.mount($("#fullFrame"), state); surfaces(o); post();
    const q = new URLSearchParams({ n: o.name, a: o.area, t: o.type, c: o.color });
    $("#share").dataset.url = new URL("demo.html?" + q, location.href).href;
    $("#demoSend").href = wa(`Hello Digi Vepar, I want this design for ${state.name.trim() || "my business"} (${S.label(o.type)}).`);
    $$(".swatches button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === o.color));
    fit();
  }
  $("#openFull").addEventListener("click", () => { $("#full").showModal(); S.mount($("#fullFrame"), state); });
  $("#closeFull").addEventListener("click", () => $("#full").close());
  const later = () => { clearTimeout(timer); timer = setTimeout(paint, 180); };
  $("#bizName").addEventListener("input", e => { state.name = e.target.value; later(); });
  $("#bizArea").addEventListener("input", e => { state.area = e.target.value; later(); });
  const setType = v => { state.type = v; state.color = ""; $("#bizType").value = v; paint(); };
  const IND = window.DVIndustries, sel = $("#bizType");
  Object.entries(IND.groups).forEach(([g, title]) => { const og = document.createElement("optgroup"); og.label = title; IND.list.filter(x => x.g === g).forEach(x => og.append(new Option(x.n, x.k))); sel.append(og); });
  sel.addEventListener("change", () => setType(sel.value));
  $("#exampleList").innerHTML = Object.entries(IND.groups).map(([g, title]) => `<h3>${title}</h3><div class="examples">${IND.list.filter(x => x.g === g).map(x => `<button type="button" data-type="${x.k}"><span class="pic" aria-hidden="true"></span><b>${x.n}</b><small>${x.d}</small></button>`).join("")}</div>`).join("");
  $$("#exampleList [data-type]").forEach(b => { const x = IND.list.find(y => y.k === b.dataset.type); const u = window.DVPhotoUrl ? window.DVPhotoUrl(x.k, 0) : "", ic = (x.items && x.items[0] && x.items[0][2]) || "store"; b.querySelector(".pic").innerHTML = u ? `<img src="${u}" alt="" loading="lazy">` : `<span class="tile" style="--c:${x.color || "#245c45"}"><i>${I(ic)}</i></span>`; b.addEventListener("click", () => { setType(x.k); studio.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }); });
  $$(".swatches button").forEach(b => b.addEventListener("click", () => { state.color = b.dataset.c; paint(); }));
  // photos are resized in the browser and never uploaded
  const shrink = f => new Promise(res => { const img = new Image(), u = URL.createObjectURL(f); img.onload = () => { const k = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL("image/jpeg", .82)); }; img.onerror = () => res(null); img.src = u; });
  $("#photo").addEventListener("change", async e => { const p = (await Promise.all([...e.target.files].slice(0, 4).map(shrink))).filter(Boolean); if (!p.length) { $("#status").textContent = "That file could not be read. Choose a JPG or PNG photo."; return; } state.photos = [0, 1, 2, 3].map(i => p[i % p.length]); $("#status").textContent = p.length + " photo(s) added. They stay on this device."; $("#clearPhoto").hidden = false; paint(); });
  $("#clearPhoto").addEventListener("click", e => { state.photos = []; $("#photo").value = ""; e.currentTarget.hidden = true; $("#status").textContent = "Photos removed."; paint(); });
  $("#share").addEventListener("click", async e => { const u = e.currentTarget.dataset.url; try { await navigator.clipboard.writeText(u); $("#status").textContent = "Preview link copied. Photos are not included in the link."; } catch (x) { $("#status").textContent = u; } });
  $$("[data-device]").forEach(b => b.addEventListener("click", () => { studio.dataset.view = b.dataset.device; $$("[data-device]").forEach(x => x.setAttribute("aria-pressed", x === b)); fit(); }));

  // Festival post maker
  const cv = $("#post"), cx = cv.getContext("2d");
  const F = { newyear: ["Happy New Year", "2027", "#111d4a", "#f6c453"], uttarayan: ["Happy Uttarayan", "Kai Po Che", "#1273b8", "#ffd23f"], republic: ["Happy Republic Day", "26 January", "#fbfaf5", "#13306b"], holi: ["Happy Holi", "Rang Barse", "#4b1d6e", "#ffd23f"] };
  function post() {
    const key = $("#festival").value, [title, sub, bg, fg] = F[key], o = S.resolve(state), W = 1080; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    cx.fillStyle = bg; cx.fillRect(0, 0, W, W);
    const dot = (x, y, r, c, al = 1) => { cx.globalAlpha = al; cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); cx.globalAlpha = 1; };
    if (key === "newyear") for (const [x, y, r, c] of [[220, 230, 170, "#f6c453"], [850, 190, 140, "#ff7aa2"], [870, 620, 100, "#6fe0d0"]]) { cx.strokeStyle = c; cx.lineWidth = 6; cx.lineCap = "round"; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; cx.beginPath(); cx.moveTo(x + Math.cos(a) * r * .35, y + Math.sin(a) * r * .35); cx.lineTo(x + Math.cos(a) * r * (i % 2 ? .75 : 1), y + Math.sin(a) * r * (i % 2 ? .75 : 1)); cx.stroke(); } dot(x, y, 10, c); }
    if (key === "uttarayan") for (const [x, y, s, c, d, r] of [[240, 240, 150, "#e63946", "#ffd23f", -.3], [820, 200, 110, "#ffd23f", "#2a9d43", .35], [860, 640, 85, "#ff7b00", "#fff", -.5], [170, 650, 70, "#2a9d43", "#fff", .4]]) { cx.save(); cx.translate(x, y); cx.rotate(r); const half = (col, dir) => { cx.fillStyle = col; cx.beginPath(); cx.moveTo(0, -s); cx.lineTo(dir * s * .85, 0); cx.lineTo(0, s); cx.fill(); }; half(c, -1); half(d, 1); cx.strokeStyle = "#17324d"; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(0, -s); cx.lineTo(0, s); cx.moveTo(-s * .85, 0); cx.quadraticCurveTo(0, -s * .75, s * .85, 0); cx.stroke(); cx.strokeStyle = "#fff"; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(0, s); cx.quadraticCurveTo(-s, s * 2, s * .3, s * 3); cx.stroke(); cx.restore(); }
    if (key === "republic") { cx.fillStyle = "#ff9933"; cx.fillRect(0, 0, W, 150); cx.fillStyle = "#138808"; cx.fillRect(0, 690, W, 150); cx.strokeStyle = "#13306b"; cx.lineWidth = 8; cx.beginPath(); cx.arc(540, 270, 75, 0, 7); cx.stroke(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(540, 270); cx.lineTo(540 + Math.cos(a) * 75, 270 + Math.sin(a) * 75); cx.stroke(); } }
    if (key === "holi") for (let i = 0; i < 420; i++) { const left = i % 2, x = (left ? 180 : 900) + (rnd() - .5) * 520 * rnd(), y = (left ? 180 : 650) + (rnd() - .5) * 520 * rnd(); dot(x, y, 4 + rnd() * 34, ["#ff4d8d", "#ffd23f", "#29c7ac", "#ff7b00"][i % 4], .55); }
    cx.textAlign = "center"; cx.fillStyle = fg; const line = (s, y, size, w = 800) => { do { cx.font = `${w} ${size}px "Bricolage Grotesque",sans-serif`; size -= 3; } while (cx.measureText(s).width > 980 && size > 24); cx.fillText(s, 540, y); };
    cx.shadowColor = key === "republic" ? "transparent" : "rgba(0,0,0,.45)"; cx.shadowBlur = 18;
    line(title, 470, 112); line(sub, 580, key === "newyear" ? 120 : 62, 700); cx.shadowColor = "transparent";
    cx.fillStyle = o.color; cx.fillRect(0, 840, W, 240); cx.fillStyle = "#fff"; line("Warm wishes from", 902, 32, 700); line(o.name, 975, 66); line(o.area, 1036, 34, 700);
  }
  $("#festival").addEventListener("change", post);
  $("#savePost").addEventListener("click", () => cv.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "festival-post.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }));

  // Digital check: honest self-assessment, nothing stored
  const check = $("#check"), boxes = [...check.querySelectorAll("input")];
  const score = () => { const have = boxes.filter(b => b.checked).length, miss = boxes.filter(b => !b.checked);
    $("#score").textContent = have; $("#meter").style.setProperty("--p", have / boxes.length);
    $("#verdict").textContent = have === boxes.length ? "Your basics are in place. Add-ons can save you daily work." : have >= 4 ? "A good start. A few gaps remain." : "Customers may find it hard to reach you online.";
    $("#gaps").replaceChildren(...miss.map(b => { const li = document.createElement("li"); li.textContent = b.dataset.fix; return li; }));
    $("#checkSend").href = wa(`Hello Digi Vepar, my digital check score is ${have} of ${boxes.length}.` + (miss.length ? " I need help with:\n- " + miss.map(b => b.dataset.fix).join("\n- ") : "")); };
  check.addEventListener("change", score); score();
  const setView = v => { studio.dataset.view = v; $$("[data-device]").forEach(b => b.setAttribute("aria-pressed", b.dataset.device === v)); };
  setView(innerWidth <= 760 ? "phone" : "desk");
  paint(); document.fonts && document.fonts.ready.then(() => { document.fonts.load('800 80px "Bricolage Grotesque"').then(post); });
})();
