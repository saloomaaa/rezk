(function () {
        try {
          var t = localStorage.getItem('geotools.theme');
          if (t !== 'dark' && t !== 'light' && t !== 'atlas') t = 'atlas';
          var r = document.documentElement;
          r.dataset.theme = t === 'dark' ? 'dark' : 'light';
          if (t === 'atlas') r.dataset.look = 'atlas';
          document.querySelector('meta[name="theme-color"]').setAttribute('content', t === 'dark' ? '#0B1220' : t === 'atlas' ? '#E3EAE0' : '#F4F7FB');
        } catch (e) {}
        try {
          var n = navigator, ua = n.userAgent || '', c = n.connection || {};
          if (/Android [1-9][.;\s]/.test(ua) || (n.deviceMemory && n.deviceMemory <= 3) || (n.hardwareConcurrency && n.hardwareConcurrency <= 4) || c.saveData) document.documentElement.classList.add('lite');
        } catch (e) {}
      })();
