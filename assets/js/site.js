// Mobile menu toggle
(function () {
  var btn = document.querySelector('.nav-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Insights category filter
  var filters = document.querySelectorAll('.filter');
  if (!filters.length) return;
  var cards = document.querySelectorAll('.post-grid .post-card');
  var empty = document.querySelector('.empty');
  function apply(cat) {
    var shown = 0;
    cards.forEach(function (c) {
      var match = cat === 'All' || c.getAttribute('data-category') === cat;
      c.hidden = !match;
      if (match) shown++;
    });
    filters.forEach(function (f) { f.setAttribute('aria-pressed', f.dataset.cat === cat ? 'true' : 'false'); });
    if (empty) empty.hidden = shown > 0;
  }
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      apply(f.dataset.cat);
      history.replaceState(null, '', f.dataset.cat === 'All' ? location.pathname : '#' + encodeURIComponent(f.dataset.cat));
    });
  });
  var initial = decodeURIComponent(location.hash.slice(1));
  if (initial) apply(initial);
})();
