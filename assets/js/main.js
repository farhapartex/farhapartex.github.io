(function () {
  var root = document.documentElement;
  var themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  document.querySelectorAll('div.highlighter-rouge:not(.language-mermaid)').forEach(function (block) {
    var match = block.className.match(/language-(\S+)/);
    var lang = match ? match[1] : '';
    if (lang === 'plaintext') lang = '';

    var bar = document.createElement('div');
    bar.className = 'code-bar';
    var label = document.createElement('span');
    label.textContent = lang;
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      var code = block.querySelector('pre code') || block.querySelector('pre');
      navigator.clipboard.writeText(code.innerText).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
      });
    });
    bar.appendChild(label);
    bar.appendChild(btn);
    block.insertBefore(bar, block.firstChild);
  });

  var diagrams = [];
  document.querySelectorAll('div.language-mermaid, pre > code.language-mermaid').forEach(function (el) {
    var block = el.tagName === 'CODE' ? el.parentElement : el;
    var code = block.querySelector('code') || block;
    var holder = document.createElement('div');
    holder.className = 'mermaid-diagram';
    holder.dataset.source = code.textContent;
    block.replaceWith(holder);
    diagrams.push(holder);
  });

  if (diagrams.length) {
    var isDark = function () {
      var t = root.getAttribute('data-theme');
      if (t) return t === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    };
    import('https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs').then(function (m) {
      var mermaid = m.default;
      var count = 0;
      var render = function () {
        mermaid.initialize({ startOnLoad: false, theme: isDark() ? 'dark' : 'neutral', fontFamily: 'Inter, sans-serif' });
        diagrams.forEach(function (holder) {
          count += 1;
          mermaid.render('mermaid-' + count, holder.dataset.source).then(function (out) {
            holder.innerHTML = out.svg;
          }).catch(function () {
            holder.textContent = holder.dataset.source;
          });
        });
      };
      render();
      if (themeBtn) themeBtn.addEventListener('click', render);
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', render);
    });
  }
})();
