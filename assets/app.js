/* HPA Bilingual Toggle, Mobile Drawer & Proceedings Filter */
(function () {
  var STORAGE_KEY = 'hpa_lang';

  function applyLang(lang) {
    var safe = lang === 'th' ? 'th' : 'en';
    document.documentElement.setAttribute('data-lang', safe);
    document.documentElement.setAttribute('lang', safe);
    try {
      localStorage.setItem(STORAGE_KEY, safe);
    } catch (e) {}

    var buttons = document.querySelectorAll('[data-set-lang]');
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === safe ? 'true' : 'false');
    });

    var titleAttr = safe === 'th' ? 'data-title-th' : 'data-title-en';
    var nextTitle = document.documentElement.getAttribute(titleAttr);
    if (nextTitle) document.title = nextTitle;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var current = document.documentElement.getAttribute('data-lang') || 'en';
    applyLang(current);

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-set-lang'));
      });
    });

    var menuBtn = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileDrawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        var open = drawer.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // Proceedings instant filter (when present on page)
    var searchInput = document.getElementById('archiveSearch');
    var filterTabs = document.querySelectorAll('[data-series-filter]');
    var rows = document.querySelectorAll('[data-archive-row]');
    if (rows.length > 0) {
      var activeSeries = 'all';

      function filterRows() {
        var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
        rows.forEach(function (row) {
          var series = row.getAttribute('data-series') || '';
          var hay = (row.getAttribute('data-search') || '').toLowerCase();
          var okSeries = activeSeries === 'all' || series === activeSeries;
          var okQuery = !q || hay.indexOf(q) !== -1;
          row.style.display = okSeries && okQuery ? '' : 'none';
        });
      }

      if (searchInput) {
        searchInput.addEventListener('input', filterRows);
      }

      filterTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          activeSeries = tab.getAttribute('data-series-filter') || 'all';
          filterTabs.forEach(function (t) {
            t.classList.toggle('is-active', t === tab);
          });
          filterRows();
        });
      });
    }
  });
})();
