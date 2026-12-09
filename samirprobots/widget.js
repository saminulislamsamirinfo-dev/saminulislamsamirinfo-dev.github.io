/* Samir Pro Auto Bots — embed loader (Phase 2).
   The ONE snippet a merchant pastes on any website:
     <script src="https://samirpropayments.online/samirprobots/widget.js" data-key="spb_..."></script>
   It reads data-key, injects a chat bubble + an iframe pointing at
   …/samirprobots/widget?key=… on the gateway origin, and nothing
   else. No cookies, no tracking, no third-party requests: the only
   network call the loader itself makes is loading the iframe.
   Vanilla JS, no dependencies, no build step — served as a static
   file from frontend/public/samirprobots/widget.js.
   Drag: the widget page posts {type:'spb-drag',dx,dy} while its
   header is dragged (desktop only); the loader moves the whole
   frame and persists the spot in this site's localStorage.
   The branding line is rendered by the widget page itself —
   always, no toggle — never by this loader. */
(function () {
  'use strict';

  var ROOT_ID = 'spb-autobots-root';
  var POS_KEY = 'spb_loader_pos';

  function findKeyAndOrigin() {
    var scripts = document.getElementsByTagName('script');
    var current = document.currentScript;
    var candidates = [];
    if (current) candidates.push(current);
    for (var i = 0; i < scripts.length; i++) candidates.push(scripts[i]);
    for (var j = 0; j < candidates.length; j++) {
      var s = candidates[j];
      var key = s && s.getAttribute && s.getAttribute('data-key');
      if (key) {
        var origin = '';
        try {
          if (s.src) origin = new URL(s.src).origin;
        } catch (e) { /* relative src — fall through */ }
        if (!origin) origin = window.location.origin;
        return { key: key, origin: origin };
      }
    }
    return null;
  }

  function loadPos() {
    try {
      var raw = window.localStorage.getItem(POS_KEY);
      if (!raw) return null;
      var p = JSON.parse(raw);
      if (!isFinite(Number(p.left)) || !isFinite(Number(p.top))) return null;
      return { left: Number(p.left), top: Number(p.top) };
    } catch (e) { return null; }
  }

  function savePos(left, top) {
    try {
      window.localStorage.setItem(POS_KEY, JSON.stringify({ left: left, top: top }));
    } catch (e) { /* private mode — position just won't persist */ }
  }

  function main() {
    if (document.getElementById(ROOT_ID)) return; /* already injected */
    var found = findKeyAndOrigin();
    if (!found || !found.key) {
      if (window.console && console.warn) {
        console.warn('[Samir Pro Auto Bots] widget.js loaded without data-key — add data-key="YOUR_WIDGET_KEY" to the script tag.');
      }
      return;
    }
    var key = found.key;
    var origin = found.origin;
    /* Visitor context: the page the widget sits on (URL + title,
       capped, fragment stripped) rides into the iframe as ?page= /
       ?title= so the merchant's inbox can show where the visitor
       was chatting from. Public page data only — never a secret. */
    var pageUrl = '';
    var pageTitle = '';
    try {
      pageUrl = String(window.location.href || '').split('#')[0].slice(0, 500);
      pageTitle = String(document.title || '').slice(0, 200);
    } catch (e) { /* context stays empty — the chat still works */ }
    var iframeSrc = origin + '/samirprobots/widget?key=' + encodeURIComponent(key)
      + (pageUrl ? '&page=' + encodeURIComponent(pageUrl) : '')
      + (pageTitle ? '&title=' + encodeURIComponent(pageTitle) : '');

    var root = document.createElement('div');
    root.id = ROOT_ID;
    root.setAttribute('style', [
      'position:fixed', 'right:20px', 'bottom:20px', 'z-index:2147483000',
      'font-family:inherit', 'line-height:normal',
    ].join(';'));

    /* Chat bubble — merchant colour arrives later via postMessage
       (spb-ready); pink is the default until then. */
    var bubble = document.createElement('button');
    bubble.type = 'button';
    bubble.setAttribute('aria-label', 'Chat with us');
    bubble.setAttribute('style', [
      'width:60px', 'height:60px', 'border-radius:50%', 'border:none',
      'background:#EC008C', 'color:#fff', 'cursor:pointer',
      'box-shadow:0 8px 24px rgba(236,0,140,.45)',
      'display:flex', 'align-items:center', 'justify-content:center', 'padding:0',
    ].join(';'));
    bubble.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';

    /* Panel — the widget page itself (chromeless route). Hidden
       until the visitor opens it. */
    var panel = document.createElement('div');
    panel.setAttribute('style', [
      'display:none', 'width:380px', 'max-width:calc(100vw - 40px)',
      'height:600px', 'max-height:calc(100vh - 110px)',
      'border-radius:18px', 'overflow:hidden',
      'box-shadow:0 20px 60px rgba(15,23,42,.35)',
      'background:#fff', 'margin-bottom:12px',
    ].join(';'));
    var frame = document.createElement('iframe');
    frame.src = iframeSrc;
    frame.title = 'Chat with us — Samir Pro Auto Bots';
    frame.setAttribute('style', 'width:100%;height:100%;border:0;display:block;background:#fff;');
    frame.setAttribute('allow', 'clipboard-write');
    panel.appendChild(frame);

    var open = false;
    function setOpen(next) {
      open = next;
      panel.style.display = open ? 'block' : 'none';
      bubble.style.display = open ? 'none' : 'flex';
    }
    bubble.addEventListener('click', function () { setOpen(true); });

    /* Drag + close + recolour, posted by the widget page. The
       origin check is the gate: only our own gateway origin may
       move or close this frame. */
    var dragLeft = null;
    var dragTop = null;
    window.addEventListener('message', function (ev) {
      if (ev.origin !== origin) return;
      var d = ev.data || {};
      if (d.type === 'spb-ready') {
        if (typeof d.colour === 'string' && /^#[0-9a-fA-F]{6}$/.test(d.colour)) {
          bubble.style.background = d.colour;
        }
        return;
      }
      if (d.type === 'spb-close') { setOpen(false); return; }
      if (d.type === 'spb-dragstart') {
        var r = root.getBoundingClientRect();
        dragLeft = r.left;
        dragTop = r.top;
        return;
      }
      if (d.type === 'spb-drag' && dragLeft != null) {
        var vw = window.innerWidth || 0;
        var vh = window.innerHeight || 0;
        var w = root.offsetWidth || 380;
        var h = root.offsetHeight || 60;
        var nl = Math.min(Math.max(dragLeft + (Number(d.dx) || 0), -(w - 120)), vw - 120);
        var nt = Math.min(Math.max(dragTop + (Number(d.dy) || 0), 0), Math.max(0, vh - 80));
        root.style.right = 'auto';
        root.style.bottom = 'auto';
        root.style.left = nl + 'px';
        root.style.top = nt + 'px';
        return;
      }
      if (d.type === 'spb-dragend' && dragLeft != null) {
        var rr = root.getBoundingClientRect();
        savePos(Math.round(rr.left), Math.round(rr.top));
        dragLeft = null;
        dragTop = null;
      }
    });

    /* Restore a dragged spot (desktop). Small screens always use
       the default corner so the bubble can never strand off-screen. */
    var saved = loadPos();
    if (saved && (window.innerWidth || 0) > 640) {
      root.style.right = 'auto';
      root.style.bottom = 'auto';
      root.style.left = saved.left + 'px';
      root.style.top = saved.top + 'px';
    }

    root.appendChild(panel);
    root.appendChild(bubble);
    document.body.appendChild(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', main);
  } else {
    main();
  }
})();
