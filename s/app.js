(function () {
  var status = document.getElementById('status');
  var invite = document.getElementById('invite');
  var phraseEl = document.getElementById('phrase');
  var openEl = document.getElementById('open');
  var copyEl = document.getElementById('copy');
  var phrase = '';
  try {
    phrase = decodeURIComponent(location.hash.slice(1)).trim();
  } catch (e) {
    phrase = '';
  }
  var words = phrase ? phrase.split(/\s+/).filter(Boolean) : [];
  if (words.length < 6 || words.length > 12) {
    status.textContent = '邀请链接不完整。请打开 Cryptexia → 加入共享保险库，输入发送方单独发送的短语。';
    return;
  }
  status.hidden = true;
  invite.hidden = false;
  var normalized = words.join(' ');
  phraseEl.textContent = normalized;
  openEl.href = 'cryptexia://join#' + encodeURIComponent(normalized);
  copyEl.addEventListener('click', function () {
    var done = function () {
      copyEl.textContent = '已复制';
      setTimeout(function () { copyEl.textContent = '复制短语'; }, 1800);
    };
    var fallback = function () {
      var area = document.createElement('textarea');
      area.value = normalized;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(area);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(normalized).then(done, fallback);
    } else {
      fallback();
    }
  });
})();
