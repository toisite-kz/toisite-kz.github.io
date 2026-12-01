/* toisite-kz: общий скрипт для демо-сайтов.
   Номер телефона меняется в одном месте — здесь. */
window.SITE = {
  phone: '77474344135',            // номер для WhatsApp, только цифры
  phoneText: '+7 747 434 41 35',  // как номер показывается на сайте
  studio: 'https://toisite-kz.github.io/',
  studioName: 'toisite-kz'
};

(function () {
  var S = window.SITE;

  function waLink(text) {
    return 'https://wa.me/' + S.phone + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  window.waLink = waLink;

  function fill() {
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      a.href = waLink(a.getAttribute('data-wa'));
      a.target = '_blank'; a.rel = 'noopener';
    });
    document.querySelectorAll('[data-tel]').forEach(function (a) { a.href = 'tel:+' + S.phone; });
    document.querySelectorAll('[data-phone]').forEach(function (el) { el.textContent = S.phoneText; });

    // Обратный отсчёт: <div data-countdown="2027-05-15T18:00:00+05:00"> с [data-d] [data-h] [data-m] [data-s]
    document.querySelectorAll('[data-countdown]').forEach(function (box) {
      var t = new Date(box.getAttribute('data-countdown')).getTime();
      function pad(n) { return (n < 10 ? '0' : '') + n; }
      function tick() {
        var ms = Math.max(0, t - Date.now());
        var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
        var q = function (k, v) { var el = box.querySelector('[data-' + k + ']'); if (el) el.textContent = v; };
        q('d', d); q('h', pad(h)); q('m', pad(m)); q('s', pad(s));
      }
      tick(); setInterval(tick, 1000);
    });

    // Форма ответа гостей (в демо показывает благодарность; у клиента подключается Google Форма)
    document.querySelectorAll('form[data-rsvp]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = f.parentNode.querySelector('[data-rsvp-ok]');
        f.style.display = 'none';
        if (ok) ok.style.display = 'block';
      });
    });

    // Плавное появление блоков
    var els = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
      }, { threshold: 0.12 });
      els.forEach(function (el) { io.observe(el); });
    } else { els.forEach(function (el) { el.classList.add('in'); }); }

    // Плашка «демо-сайт» (только на демо-страницах: <body data-demo>)
    if (document.body.hasAttribute('data-demo') && !/[?&]rec/.test(location.search)) {
      var b = document.createElement('a');
      b.href = S.studio;
      b.className = 'demo-badge';
      b.innerHTML = '<b>Мысал · Пример</b> · сделано в ' + S.studioName;
      var st = document.createElement('style');
      st.textContent = '.demo-badge{position:fixed;left:12px;bottom:12px;z-index:9999;background:rgba(20,20,20,.86);color:#fff;font:12px/1.3 system-ui,sans-serif;padding:8px 12px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25);max-width:calc(100% - 24px)}.demo-badge b{color:#ffd27a}';
      document.head.appendChild(st);
      document.body.appendChild(b);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
