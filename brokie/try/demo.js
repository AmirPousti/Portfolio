/* Website demo of Brokie: one real lesson (Basic Finance · Simple vs compound interest), straight from the app build.
   Nothing is saved: progress lives in memory and resets on reload. */
(function () {
  var mem = JSON.stringify({ onboarded: true, enrolled: ["basic"], daily: 10, xp: 340, hearts: 5, lessonMode: null, dark: null, seenShare: true });
  window.BrokieNative = {
    store: null,
    get: function () { return mem; },
    set: function (k, v) { mem = v; },
    scheduleReminder: function () {}, setTheme: function () {}, haptic: function () {},
    shareImage: function () { return Promise.reject(new Error("demo")); }
  };
  var app = document.createElement("script");
  app.src = "app.js?v=1.0.1";
  app.onload = function () {
    var LESSON = [1, 3];
    var realGo = go;
    function start() { closeOverlay(); S.hearts = MAX_HEARTS; S.heartLostAt = null; startSession("lesson", LESSON[0], LESSON[1]); }
    function end() {
      try { if (view.name === "splash") view = { name: "lesson" }; } catch (e) {}
      overlay('<div class="modal">' + mascot("celebrating", 96) +
        '<h3>That was one of 74 lessons</h3><p>Brokie is coming soon to the App Store.</p>' +
        '<div class="stack"><button class="btn" id="demoAgain">Play the lesson again</button></div></div>', { centered: true, onClose: false });
      document.getElementById("demoAgain").onclick = start;
    }
    // Anything that would leave the lesson (home, courses, shop, share) ends the demo instead.
    go = function (name, params) { if (name === "lesson") return realGo(name, params || {}); end(); };
    start();
  };
  document.body.appendChild(app);
})();
