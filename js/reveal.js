(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('reveal-ready');

  function initializeReveal() {
    var main = document.querySelector('main');
    if (!main) {
      return;
    }

    var cardSelector = [
      'main .card-grid > *',
      'main [class*="-grid"] > .card',
      'main [class*="-grid"] > article[data-product-id]',
      'main .contact-columns > .contact-card',
      'main .origin-details > .origin-detail',
      'main .roast-timeline > li',
      'main .cart-items > .cart-item'
    ].join(', ');
    var firstSection = Array.prototype.filter.call(main.children, function (child) {
      return child.tagName === 'SECTION';
    })[0];
    var elements = [];
    var cardElements = Array.prototype.slice.call(main.querySelectorAll(cardSelector));

    Array.prototype.forEach.call(main.children, function (section) {
      if (section.tagName !== 'SECTION') {
        return;
      }
      var isFirstHero = section === firstSection && section.classList.contains('hero');
      if (!isFirstHero) {
        elements.push(section);
      }
    });

    elements = elements.concat(cardElements);

    function isExcluded(element) {
      return element.classList.contains('swiper-slide') ||
        Boolean(element.closest(
          'header, footer, [role="dialog"], [aria-modal="true"], [hidden], ' +
          '[role="menu"], details, .modal, .dropdown, .dropdown-menu, .swiper-slide'
        )) ||
        window.getComputedStyle(element).position === 'sticky';
    }

    elements = elements.filter(function (element, index, list) {
      return list.indexOf(element) === index &&
        !element.classList.contains('reveal-item') &&
        !isExcluded(element);
    });

    var cardGroups = new Map();
    cardElements.forEach(function (card) {
      if (elements.indexOf(card) === -1) {
        return;
      }
      var siblings = cardGroups.get(card.parentElement) || [];
      siblings.push(card);
      cardGroups.set(card.parentElement, siblings);
    });

    cardGroups.forEach(function (siblings) {
      siblings.forEach(function (card, index) {
        card.style.setProperty('--reveal-delay', (index % 4) * 80 + 'ms');
      });
    });

    elements.forEach(function (element) {
      element.classList.add('reveal-item');
    });

    if (!('IntersectionObserver' in window)) {
      elements.forEach(revealImmediately);
      return;
    }

    var pending = new Set(elements);
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          reveal(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    });

    function revealImmediately(element) {
      element.classList.add('reveal-visible', 'reveal-done');
    }

    function reveal(element) {
      if (!pending.has(element)) {
        return;
      }

      pending.delete(element);
      observer.unobserve(element);
      element.addEventListener('transitionend', onTransitionEnd);
      element.classList.add('reveal-visible');
      window.setTimeout(finishReveal, 1000);

      function onTransitionEnd(event) {
        if (event.target === element && event.propertyName === 'transform') {
          finishReveal();
        }
      }

      function finishReveal() {
        element.removeEventListener('transitionend', onTransitionEnd);
        element.classList.add('reveal-done');
      }
    }

    pending.forEach(function (element) {
      observer.observe(element);
    });

    window.setTimeout(function () {
      var atPageBottom = window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atPageBottom) {
        Array.from(pending).forEach(reveal);
      }
    }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeReveal, { once: true });
  } else {
    initializeReveal();
  }
})();
