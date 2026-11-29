/* GEÇİCİ MOBİL DENEME — geri almak için bu dosyayı sil ve
   index.html'deki "mobile-test.js" satırını kaldır.
   Telefonda "?" rehber kutusunu haritanın içinden body'ye taşır,
   böylece CSS onu ekranın tam ortasına koyabilir. */
(function () {
  var mq = window.matchMedia("(max-width: 768px)");
  var guide = document.getElementById("guide");
  var map = document.getElementById("map");
  if (!guide || !map) return;
  var home = guide.parentNode, next = guide.nextSibling;
  function place() {
    if (mq.matches) { if (guide.parentNode !== document.body) document.body.appendChild(guide); }
    else if (guide.parentNode !== home) { home.insertBefore(guide, next); }
  }
  place();
  if (mq.addEventListener) mq.addEventListener("change", place); else mq.addListener(place);

  /* İpucu balonu: "Bir binaya dokun" (ilk bina dokunuşunda kaybolur) */
  var hint = document.createElement("div");
  hint.className = "tap-hint";
  hint.setAttribute("aria-hidden", "true");
  hint.innerHTML = '<span class="tap-hint__tr">👆 Bir binaya dokun</span><span class="tap-hint__en">👆 Tap a building</span>';
  map.appendChild(hint);
  map.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".hotspot")) hint.classList.add("is-gone");
  });

  /* Haritanın altına sosyal ikon şeridi (yalnız telefonda CSS ile görünür) */
  var P = window.PORTFOLIO, screen = document.querySelector(".screen");
  if (!P || !screen) return;
  var o = P.owner, l = o.links || {};
  var items = [
    // YouTube: beyaz oval + kırmızı üçgen (beyaza boyanınca üçgen kayboluyordu)
    ["data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#fff" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/><path fill="#f00" d="m9.545 15.568 6.273-3.568-6.273-3.568z"/></svg>'), "YouTube", l.youtube, "#ff0000", "raw"],
    ["assets/icons/github.svg", "GitHub", l.github, "#3b4350"],
    ["assets/icons/curseforge.svg?v=2", "CurseForge", l.curseforge, "#f16436"],
    ["assets/icons/linkedin.svg", "LinkedIn", l.linkedin, "#0a66c2"],
    ["assets/icons/email.svg", "E-Mail", o.email ? "mailto:" + o.email : "", "#c9a227"]
  ].filter(function (i) { return i[2]; });
  var nav = document.createElement("nav");
  nav.className = "social-strip";
  nav.setAttribute("aria-label", "Sosyal bağlantılar / Social links");
  nav.innerHTML = items.map(function (i) {
    var ext = i[2].indexOf("mailto:") === 0 ? "" : ' target="_blank" rel="noopener"';
    return '<a class="social-strip__btn" href="' + i[2] + '"' + ext + ' style="--brand:' + i[3] + '" aria-label="' + i[1] + '">' +
      '<img src="' + i[0] + '" alt="" width="22" height="22"' + (i[4] === "raw" ? ' class="is-raw"' : '') + '></a>';
  }).join("");
  screen.parentNode.insertBefore(nav, screen.nextSibling);
})();
