/* নীল দরিয়া — অ্যাডমিন অর্ডার বোর্ড। শুধু Google ইমেইল দিয়ে ঢোকা যায়, আর ইমেইলটি Firestore-এর admins তালিকায় থাকতে হবে। */
if (window.top !== window.self) { document.documentElement.style.display = "none"; throw new Error("framed"); }
const BN = "০১২৩৪৫৬৭৮৯", bn = s => String(s).replace(/\d/g, d => BN[d]);
const tk = n => "৳" + bn(Number(n || 0).toLocaleString("en-US"));
const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const root = document.getElementById("root");
const cfg = (window.ND_CONFIG || {}).firebase;
const STEPS = ["নতুন", "প্যাক হচ্ছে", "কুরিয়ারে", "পৌঁছেছে"];
if (!cfg || !cfg.projectId) {
  root.innerHTML = '<div class="bar"><b class="tiro">নীল দরিয়া · অর্ডার বোর্ড</b></div><p style="padding:20px">Firebase এখনো চালু করা হয়নি (config.js-এ firebase খালি)। চালু হলে এখানে অর্ডার আসবে।</p>';
} else {
  const B = "https://www.gstatic.com/firebasejs/10.12.2/";
  const [appM, authM, fs] = await Promise.all([import(B + "firebase-app.js"), import(B + "firebase-auth.js"), import(B + "firebase-firestore.js")]);
  const app = appM.initializeApp(cfg), au = authM.getAuth(app), db = fs.getFirestore(app);
  let ORD = [], first = true, unseen = 0, unsub = null, alertO = null;
  let AC = null, SWR = null, WL = null;
  const unlock = () => { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) {} };
  ["click", "touchstart", "keydown"].forEach(ev => document.addEventListener(ev, unlock, { passive: true }));
  const beep = () => { try { unlock(); const c = AC, o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = .3; o.start(); setTimeout(() => o.frequency.value = 1175, 160); setTimeout(() => { o.frequency.value = 880 }, 320); setTimeout(() => o.stop(), 520); } catch (e) {} try { navigator.vibrate && navigator.vibrate([250, 120, 250, 120, 400]); } catch (e) {} };
  const getSW = async () => { if (SWR) return SWR; try { if ("serviceWorker" in navigator) SWR = await navigator.serviceWorker.register("/sw.js", { scope: "/" }).then(() => navigator.serviceWorker.ready); } catch (e) {} return SWR; };
  const notify = async (o) => {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const opt = { body: o.name + " · " + tk(o.total), icon: "/logo-icon.png", badge: "/logo-icon.png", tag: o.id, renotify: true, vibrate: [250, 120, 250, 120, 400], requireInteraction: true };
    try { const r = await getSW(); if (r && r.showNotification) { await r.showNotification("🔔 নীল দরিয়া: নতুন অর্ডার", opt); return; } } catch (e) {}
    try { new Notification("🔔 নীল দরিয়া: নতুন অর্ডার", opt); } catch (e) {}
  };
  const keepAwake = async () => { try { if ("wakeLock" in navigator && document.visibilityState === "visible" && !WL) { WL = await navigator.wakeLock.request("screen"); WL.addEventListener("release", () => { WL = null; }); } } catch (e) {} };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { keepAwake(); unseen = 0; document.title = "অর্ডার বোর্ড — নীল দরিয়া"; } });
  const draw = () => {
    const pend = ORD.filter(o => o.st < 3).length, sum = ORD.reduce((a, o) => a + (o.total || 0), 0);
    root.innerHTML = '<div class="bar"><b class="tiro" style="font-size:18px">নীল দরিয়া · অর্ডার বোর্ড</b><span class="live">লাইভ</span></div><div class="wrapd">'
      + '<div class="stat"><div><b>' + bn(ORD.length) + '</b>মোট অর্ডার</div><div><b>' + bn(pend) + '</b>অপেক্ষায়</div><div><b>' + tk(sum) + '</b>মোট টাকা</div></div>'
      + ("Notification" in window && Notification.permission === "default" ? '<div class="alert" id="nb" style="cursor:pointer"><b>🔔 ফোনে বিজ্ঞপ্তি চালু করুন</b>এখানে চাপুন, তারপর "অনুমতি দিন"</div>' : "")
      + (alertO ? '<div class="alert">🔔 <b>নতুন অর্ডার এসেছে!</b>' + esc(alertO.name) + ' — ' + alertO.items.map(i => esc(i.t) + ' × ' + bn(i.q)).join(", ") + ' · ' + tk(alertO.total) + '<br><small>' + esc(alertO.id) + ' · ' + esc(alertO.phone) + '</small></div>' : "")
      + ORD.map(o => '<div class="ord' + (o.st >= 3 ? ' done' : '') + '"><div class="h"><span>' + esc(o.name) + '</span><span>' + tk(o.total) + '</span></div><small>' + esc(o.id) + ' · <a href="tel:' + esc(o.phone) + '" style="color:#f0b13a">' + esc(o.phone) + '</a></small><div>' + o.items.map(i => esc(i.t) + ' × ' + bn(i.q)).join(", ") + '</div><small>' + esc(o.addr) + '</small><div class="st">' + STEPS.map((s, i) => '<button data-o="' + esc(o.id) + '" data-s="' + i + '" class="' + (o.st === i ? 'on' : '') + '">' + s + '</button>').join("") + '</div></div>').join("")
      + (ORD.length ? "" : '<p style="padding:20px;text-align:center;color:#a9b7de">এখনো কোনো অর্ডার নেই।</p>') + '</div>';
    const nb = document.getElementById("nb"); if (nb) nb.onclick = () => { unlock(); Notification.requestPermission().then(() => { getSW(); draw(); }); };
  };
  root.onclick = async e => { const t = e.target.closest("[data-o]"); if (!t) return; try { await fs.updateDoc(fs.doc(db, "orders", t.dataset.o), { st: +t.dataset.s }); } catch (err) { alert("বদলানো যায়নি"); } };
  const watch = () => {
    unsub = fs.onSnapshot(fs.query(fs.collection(db, "orders"), fs.orderBy("createdAt", "desc"), fs.limit(200)), snap => {
      try { localStorage.setItem("nd_admin", "1"); } catch (e) {}
      ORD = snap.docs.map(d => d.data());
      if (!first) snap.docChanges().forEach(c => { if (c.type === "added") { alertO = c.doc.data(); unseen++; beep(); document.title = "(" + bn(unseen) + ") 🔔 নতুন অর্ডার";
        notify(alertO); } });
      first = false; draw();
    }, () => { root.innerHTML = '<p style="padding:20px">অর্ডার পড়ার অনুমতি নেই। এই Google ইমেইলটি admins তালিকায় আছে কি না দেখুন।</p>'; });
  };
  authM.onAuthStateChanged(au, u => {
    if (!u) { try { localStorage.removeItem("nd_admin"); } catch (e) {} if (unsub) unsub(); root.innerHTML = '<div class="bar"><b class="tiro">নীল দরিয়া · অর্ডার বোর্ড</b></div><div style="padding:24px;text-align:center"><p style="margin-bottom:14px">শুধু অ্যাডমিনের জন্য</p><button class="btn gold" id="login">Google দিয়ে ঢুকুন</button></div>'; document.getElementById("login").onclick = () => authM.signInWithPopup(au, new authM.GoogleAuthProvider()); }
    else { watch(); keepAwake(); getSW(); }
  });
}
