/* Three Arrows store buttons. No cookies, no analytics, no third-party
   requests: this only reads the page's own utm_source / utm_campaign and
   rewrites the two store links. Without JS the plain links stay. */
(function () {
  // App Store campaign link: provider token (pt) and campaign token (ct).
  // pt empty = the App Store link gets nothing added.
  // ct empty = use the page's utm_campaign as ct.
  var APPSTORE_PT = "";
  var APPSTORE_CT = "";

  var d = document.documentElement, ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  if (ios) d.classList.add("os-ios"); else if (android) d.classList.add("os-android");

  function clean(v, dflt) {
    v = (v || "").toLowerCase();
    return /^[a-z0-9_-]{1,40}$/.test(v) ? v : dflt;
  }
  var q = null;
  try { q = new URLSearchParams(location.search); } catch (e) {}
  var source = clean(q && q.get("utm_source"), "ludawn-site");
  var campaign = clean(q && q.get("utm_campaign"), "site");

  var play = "https://play.google.com/store/apps/details?id=com.ludawn.selcuklular&referrer=" +
    encodeURIComponent("utm_source=" + source + "&utm_medium=web&utm_campaign=" + campaign);
  var appstore = "https://apps.apple.com/app/id6829896920";
  if (APPSTORE_PT) appstore += "?pt=" + encodeURIComponent(APPSTORE_PT) +
    "&ct=" + encodeURIComponent(APPSTORE_CT || campaign) + "&mt=8";

  document.addEventListener("DOMContentLoaded", function () {
    var a = document.querySelectorAll("a[data-store]");
    for (var i = 0; i < a.length; i++) {
      var s = a[i].getAttribute("data-store");
      if (s === "play") a[i].href = play; else if (s === "appstore") a[i].href = appstore;
    }
  });
})();
