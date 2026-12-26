/* নীল দরিয়া — অ্যাডমিন নোটিফিকেশনের জন্য ছোট সার্ভিস ওয়ার্কার (ক্যাশ করে না, শুধু বিজ্ঞপ্তি দেখায়)। */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) { if (cs[i].url.indexOf("/admin/") > -1 && "focus" in cs[i]) return cs[i].focus(); }
    return self.clients.openWindow("/admin/");
  }));
});
