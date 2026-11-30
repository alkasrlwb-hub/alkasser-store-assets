/* ALKASSER LOOB — الجولة 32 (30 نوفمبر) — ربط عالم الطاولات بعالم المراجيح (مهمة t115)
   1) صفحة منتج من عالم الطاولات: تحت «منتجات مشابهه» قسم «خلّ عيالك يستانسون بعد» فيه مراجيح وألعاب حدائق.
   2) صفحة منتج من عالم المراجيح: تحت «منتجات مشابهه» قسم «ودّك بطاولة للمجلس؟» فيه طاولات الألعاب.
   3) السلة: لو فيها طاولة وما فيها مراجيح نقترح المراجيح، ولو فيها مراجيح وما فيها طاولة نقترح الطاولات.
   العالم يجي من html[data-akpw] اللي يحطه المحرك، والسلة تقرأ أسماء المنتجات. ما يلمس السكوترات ولا البيت. */
(function () {
  try {
    if (window.__AK_R18__) return;
    window.__AK_R18__ = 1;
    var D = document;
    var CAT = {
      play: { ids: '[46021744]', url: '/swings-trampolines-playground/c46021744',
        kick: 'مع الطاولة', title: 'خلّ عيالك يستانسون بعد', sub: 'مراجيح ونطيطات وألعاب حدائق للحوش والاستراحة. كلّمنا على الواتساب نأكد لك التوفر.', all: 'شوف كل المراجيح' },
      tables: { ids: '[428244369,993213184,529136902,353917441,1303174661,1767250951]', url: '/game-tables/c428244369',
        kick: 'للكبار بعد', title: 'ودّك بطاولة للمجلس أو الاستراحة؟', sub: 'بلياردو وهوكي وتنس وفرفيرة و4 في 1، توصيل وتركيب مجاني بالرياض.', all: 'شوف كل الطاولات' }
    };
    var RX_T = /بلياردو|هوكي|فرفيرة|تنس طاولة|طاولة تنس|4 في 1|طاولة ألعاب|طاولات الألعاب/;
    var RX_P = /مرجيح|مراجيح|أرجوحة|نطيط|نطاطة|ترامبولين|زحليق|زحاليق|ألعاب حدائق|العاب حدائق|روض|بيت أطفال|بيت خشبي/;
    var css = '.ak-x{margin:28px auto 8px;max-width:1280px;padding:0 16px}' +
      '.ak-x__h{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}' +
      '.ak-x__k{display:block;font-size:12px;font-weight:800;letter-spacing:.02em;color:var(--akp-acc,#0E7490)}' +
      '.ak-x__t{margin:2px 0 4px;font-size:20px;font-weight:900;line-height:1.35;color:inherit;text-wrap:balance}' +
      '.ak-x__s{margin:0;font-size:14px;line-height:1.7;color:inherit;opacity:.85;max-width:60ch}' +
      '.ak-x__a{flex:0 0 auto;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;font-weight:800;font-size:14px;text-decoration:none;background:var(--akp-acc,#0E7490);color:var(--akp-on,#fff)!important}' +
      '.ak-x salla-products-slider .s-slider-block__title{display:none!important}';
    var addCss = function () {
      if (D.getElementById('ak-x-css')) return;
      var s = D.createElement('style'); s.id = 'ak-x-css'; s.textContent = css; (D.head || D.documentElement).appendChild(s);
    };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var block = function (to, id) {
      var c = CAT[to], sec = D.createElement('section');
      sec.className = 'ak-x ak-x--' + to; sec.id = id; sec.setAttribute('aria-label', c.title);
      sec.innerHTML = '<div class="ak-x__h"><div><span class="ak-x__k">' + esc(c.kick) + '</span><h2 class="ak-x__t">' + esc(c.title) +
        '</h2><p class="ak-x__s">' + esc(c.sub) + '</p></div><a class="ak-x__a" href="' + esc(c.url) + '">' + esc(c.all) + ' ←</a></div>';
      var sl = D.createElement('salla-products-slider');
      sl.setAttribute('source', 'categories'); sl.setAttribute('source-value', c.ids);
      sl.setAttribute('limit', '8'); sl.setAttribute('slider-id', id + '-s');
      sec.appendChild(sl);
      return sec;
    };
    var world = function () { return D.documentElement.getAttribute('data-akpw') || ''; };
    var tries = 0;
    var product = function () {
      if (D.getElementById('ak-x-prod')) return true;
      var w = world();
      if (!w) return false;
      var to = w === 'tables' ? 'play' : (w === 'play' ? 'tables' : '');
      if (!to) return true;
      // مكانه: بعد «منتجات مشابهه»، وإذا ما لقيناه آخر المحتوى
      var rel = null, sl = D.querySelectorAll('#main-content salla-products-slider, main salla-products-slider');
      for (var i = 0; i < sl.length; i++) { if (/related/.test(sl[i].getAttribute('source') || '')) rel = sl[i]; }
      var host = rel ? (rel.closest('section') || rel) : null;
      if (!host && tries < 20) return false;
      addCss();
      var b = block(to, 'ak-x-prod');
      if (host && host.parentNode) host.parentNode.insertBefore(b, host.nextSibling);
      else (D.getElementById('main-content') || D.querySelector('main') || D.body).appendChild(b);
      return true;
    };
    var cart = function () {
      var items = D.querySelectorAll('.cart-item');
      if (!items.length) return false;
      var tx = '';
      for (var i = 0; i < items.length; i++) tx += ' ' + (items[i].textContent || '').replace(/\s+/g, ' ');
      var hasT = RX_T.test(tx), hasP = RX_P.test(tx);
      var to = hasT && !hasP ? 'play' : (hasP && !hasT ? 'tables' : '');
      var old = D.getElementById('ak-x-cart');
      if (old && old.getAttribute('data-to') === to) return true;
      if (old) old.parentNode.removeChild(old);
      if (!to) return true;
      addCss();
      var b = block(to, 'ak-x-cart'); b.setAttribute('data-to', to);
      var anchor = items[items.length - 1].closest('section, .cart-sec') || items[items.length - 1];
      var box = D.querySelector('.cart-submit-wrap');
      var main = D.getElementById('main-content') || D.querySelector('main') || D.body;
      // على الجوال يطلع تحت الملخص، وعلى الكمبيوتر تحت المنتجات
      if (box && box.parentNode && innerWidth < 1024) box.parentNode.insertBefore(b, box.nextSibling);
      else if (anchor && anchor.parentNode && anchor !== items[items.length - 1]) anchor.parentNode.insertBefore(b, anchor.nextSibling);
      else main.appendChild(b);
      return true;
    };
    var run = function () {
      var bc = D.body ? D.body.classList : null;
      if (!bc) return;
      if (bc.contains('product-single')) {
        var t = setInterval(function () { tries++; if (product() || tries > 40) clearInterval(t); }, 500);
      } else if (bc.contains('cart')) {
        var n = 0, t2 = setInterval(function () { n++; if (cart() || n > 40) clearInterval(t2); }, 500);
        // لو العميل حذف منتج أو أضاف، نعيد الحساب
        var mo = new MutationObserver(function () { clearTimeout(mo._t); mo._t = setTimeout(cart, 400); });
        mo.observe(D.getElementById('main-content') || D.body, { childList: true, subtree: true });
      }
    };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
  } catch (e) {}
})();
