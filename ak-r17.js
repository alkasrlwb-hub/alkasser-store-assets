/* ALKASSER LOOB — الجولة 24 (29 نوفمبر)
   1) أي أرقام هندية (٠-٩) تطلع في نص للعميل (تواريخ المدونة وغيرها من قوالب سلة) تتحول لأرقام غربية.
   2) «أصلى» تصير «أصلي» (نص سلة الثابت تحت زر الإضافة).
   يمر على العقد النصية المضافة فقط (MutationObserver) ولا يلمس script/style/textarea/input. */
(function () {
  try {
    if (window.__AK_R17__) return;
    window.__AK_R17__ = 1;
    var D = document, RE = /[٠-٩۰-۹]|أصلى/;
    var skip = /^(SCRIPT|STYLE|TEXTAREA|INPUT|NOSCRIPT|CODE)$/;
    var fix = function (s) {
      return s.replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 0x660; })
              .replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 0x6F0; })
              .replace(/أصلى/g, 'أصلي');
    };
    var walk = function (root) {
      try {
        if (!root) return;
        if (root.nodeType === 3) { if (root.parentNode && !skip.test(root.parentNode.nodeName) && RE.test(root.nodeValue)) root.nodeValue = fix(root.nodeValue); return; }
        if (root.nodeType !== 1 || skip.test(root.nodeName)) return;
        var w = D.createTreeWalker(root, 4, null), n, list = [];
        while ((n = w.nextNode())) { if (RE.test(n.nodeValue) && !skip.test(n.parentNode.nodeName)) list.push(n); }
        for (var i = 0; i < list.length; i++) list[i].nodeValue = fix(list[i].nodeValue);
      } catch (e) {}
    };
    var start = function () {
      walk(D.body);
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'characterData') walk(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
      }).observe(D.body, { childList: true, subtree: true, characterData: true });
    };
    if (D.body) start(); else D.addEventListener('DOMContentLoaded', start);
  } catch (e) {}
})();
