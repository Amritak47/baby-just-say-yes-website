(function () {
  // Gentle fade-up as sections scroll into view
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll(
    'section h2, section .lead, section .eyebrow, .split > *, .card, .step, .rev, .masonry figure, .extra, .tip, .elope-tx, .qband-in, details, form'
  );
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el, i) {
      el.classList.add('rv');
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  }

  // Nav shadow once the page scrolls
  var nav = document.querySelector('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Gallery lightbox
  var lb = document.getElementById('lb');
  if (lb) {
    var big = lb.querySelector('img');
    var close = function () { lb.hidden = true; document.body.style.overflow = ''; };
    document.querySelectorAll('.masonry img').forEach(function (img) {
      img.tabIndex = 0;
      var open = function () {
        big.src = img.src; big.alt = img.alt;
        lb.hidden = false; document.body.style.overflow = 'hidden';
      };
      img.addEventListener('click', open);
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(); });
    });
    lb.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  // Enquiry form: sends to Formspree once a real form ID is set in the form's action
  var form = document.getElementById('f');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var thanks = form.querySelector('.thanks');
      var done = function (msg) {
        [].forEach.call(form.children, function (d) { if (d !== thanks) d.style.display = 'none'; });
        thanks.innerHTML = msg;
        thanks.style.display = 'block';
      };
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        done('Thank you! Online enquiries are almost ready.<br><small>For now, please message Leash on <a href="https://www.instagram.com/babyjustsayyes__/" target="_blank" rel="noopener">Instagram @babyjustsayyes__</a></small>');
        return;
      }
      var btn = form.querySelector('button');
      btn.disabled = true; btn.textContent = 'Sending...';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          done('Thank you! Leash will be in touch within 48 hours. <span class="script">x</span>');
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = 'Check my availability';
          alert('Sorry, that did not send. Please try again or message Leash on Instagram.');
        });
    });
  }
})();
