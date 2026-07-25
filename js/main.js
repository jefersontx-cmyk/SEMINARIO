document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     0. UTILIDADES
  ============================================================ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function debounce(fn, wait = 100) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }

  function throttle(fn, limit = 100) {
    let inThrottle = false;
    return (...args) => {
      if (!inThrottle) {
        fn(...args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  }

  function showToast(message, duration = 2200) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      Object.assign(container.style, {
        position: 'fixed',
        left: '50%',
        bottom: '28px',
        transform: 'translateX(-50%)',
        zIndex: '999',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        alignItems: 'center',
        pointerEvents: 'none',
      });
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.textContent = message;
    Object.assign(toast.style, {
      background: 'var(--azul, #10254f)',
      color: 'var(--crema, #f5f0e8)',
      padding: '10px 18px',
      borderRadius: '6px',
      fontSize: '0.85rem',
      boxShadow: '0 8px 22px rgba(0,0,0,.25)',
      border: '1px solid var(--dorado, #d9b83e)',
      opacity: '0',
      transition: 'opacity .25s ease, transform .25s ease',
      transform: 'translateY(8px)',
    });

    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 250);
    }, duration);
  }

  /* ============================================================
     1. ANIMACIONES AL HACER SCROLL (reveal) + efecto cascada
  ============================================================ */
  const revealItems = document.querySelectorAll('.reveal');

  if (prefersReducedMotion) {
    revealItems.forEach((item) => item.classList.add('visible'));
  } else {
    // Efecto cascada: si varios .reveal comparten padre, se activan en secuencia
    const groups = new Map();
    revealItems.forEach((item) => {
      const parent = item.parentElement;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(item);
    });
    groups.forEach((siblings) => {
      siblings.forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i * 90, 360)}ms`;
      });
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ============================================================
     2. SCROLL SUAVE EN ENLACES INTERNOS
  ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (href === '#' || href === '') return;
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        history.pushState(null, '', href);
      }
    });
  });

  /* ============================================================
     3. NAVEGACIÓN INTERNA POR CLIC (excepto #, mailto, tel)
  ============================================================ */
  document.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      if (link.target === '_blank') return;
      event.preventDefault();
      window.location.href = href;
    });
  });

  /* ============================================================
     4. ENLACES EXTERNOS: abrir en pestaña nueva + icono
  ============================================================ */
  const currentHost = window.location.hostname;
  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    try {
      const url = new URL(link.href);
      if (url.hostname && url.hostname !== currentHost) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
        if (!link.querySelector('.ext-icon') && !link.dataset.noIcon) {
          const icon = document.createElement('span');
          icon.className = 'ext-icon';
          icon.textContent = ' ↗';
          icon.setAttribute('aria-hidden', 'true');
          link.appendChild(icon);
        }
      }
    } catch (e) {
      /* href no es una URL válida, se ignora */
    }
  });

  /* ============================================================
     5. MENÚ MÓVIL (toggle, cierre por enlace, cierre por botón)
  ============================================================ */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navClose = document.querySelector('.nav-close');

  function closeMobileNav() {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function openMobileNav() {
    if (!navLinks || !navToggle) return;
    navLinks.classList.add('open');
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    const firstLink = navLinks.querySelector('a');
    if (firstLink) firstLink.focus();
  }

  function handleResize() {
    if (window.innerWidth > 900 && navLinks.classList.contains('open')) {
      closeMobileNav();
    }
  }

  window.addEventListener('resize', throttle(handleResize, 150));

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('open');
      isOpen ? closeMobileNav() : openMobileNav();
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) closeMobileNav();
      });
    });

    if (navClose) {
      navClose.addEventListener('click', closeMobileNav);
    }

    if (navClose) {
      navClose.addEventListener('click', closeMobileNav);
    }

    // Cerrar con la tecla Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMobileNav();
        navToggle.focus();
      }
    });

    // Cerrar al hacer clic fuera del menú
    document.addEventListener('click', (event) => {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMobileNav();
      }
    });

    // Trampa de foco simple dentro del menú móvil abierto (accesibilidad)
    navLinks.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab' || !navLinks.classList.contains('open')) return;
      const focusables = navLinks.querySelectorAll('a, button');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ============================================================
     6. BARRA DE NAVEGACIÓN: sombra/encogido al hacer scroll
  ============================================================ */
  const topnav = document.querySelector('.topnav');
  if (topnav) {
    const updateNavState = () => {
      topnav.classList.toggle('scrolled', window.scrollY > 12);
    };
    updateNavState();
    window.addEventListener('scroll', throttle(updateNavState, 80));
  }

  /* ============================================================
     7. RESALTAR EN EL MENÚ LA SECCIÓN VISIBLE (scrollspy)
  ============================================================ */
  const sections = Array.from(document.querySelectorAll('.page > .section[id], .section[id]'));
  const navAnchorLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));

  if (sections.length && navAnchorLinks.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchorLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ============================================================
     8. BARRA DE PROGRESO DE LECTURA
  ============================================================ */
  const progressBar = document.createElement('div');
  progressBar.className = 'reading-progress';
  Object.assign(progressBar.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    height: '3px',
    width: '0%',
    background: 'var(--dorado, #d9b83e)',
    zIndex: '300',
    transition: 'width .1s linear',
  });
  document.body.appendChild(progressBar);

  const updateReadingProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  updateReadingProgress();
  window.addEventListener('scroll', throttle(updateReadingProgress, 50));
  window.addEventListener('resize', debounce(updateReadingProgress, 150));

  /* ============================================================
     9. BOTÓN "VOLVER ARRIBA"
  ============================================================ */
  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Volver arriba');
  backToTop.innerHTML = '&#8593;';
  Object.assign(backToTop.style, {
    position: 'fixed',
    right: '20px',
    bottom: '20px',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: 'none',
    background: 'var(--azul, #10254f)',
    color: 'var(--dorado, #d9b83e)',
    fontSize: '1.2rem',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(0,0,0,.25)',
    opacity: '0',
    visibility: 'hidden',
    transform: 'translateY(10px)',
    transition: 'opacity .25s ease, transform .25s ease, visibility .25s ease',
    zIndex: '250',
  });
  document.body.appendChild(backToTop);

  const toggleBackToTop = () => {
    const show = window.scrollY > 480;
    backToTop.style.opacity = show ? '1' : '0';
    backToTop.style.visibility = show ? 'visible' : 'hidden';
    backToTop.style.transform = show ? 'translateY(0)' : 'translateY(10px)';
  };
  toggleBackToTop();
  window.addEventListener('scroll', throttle(toggleBackToTop, 100));

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ============================================================
     10. CARGA DIFERIDA DE IMÁGENES (data-src / data-srcset)
  ============================================================ */
  const lazyImages = document.querySelectorAll('img[data-src]');
  if (lazyImages.length) {
    const lazyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) img.src = img.dataset.src;
          if (img.dataset.srcset) img.srcset = img.dataset.srcset;
          img.removeAttribute('data-src');
          img.removeAttribute('data-srcset');
          img.classList.add('loaded');
          lazyObserver.unobserve(img);
        }
      });
    }, { rootMargin: '200px 0px' });
    lazyImages.forEach((img) => lazyObserver.observe(img));
  }

  /* ============================================================
     11. CONTADORES ANIMADOS (elementos .counter[data-target])
  ============================================================ */
  const counters = document.querySelectorAll('.counter[data-target]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target) || 0;
        const duration = parseInt(el.dataset.duration, 10) || 1200;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const value = target * progress;
          el.textContent = Number.isInteger(target)
            ? Math.floor(value).toLocaleString('es-GT')
            : value.toFixed(1);
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = target.toLocaleString('es-GT');
          }
        };

        if (prefersReducedMotion) {
          el.textContent = target.toLocaleString('es-GT');
        } else {
          requestAnimationFrame(step);
        }
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ============================================================
     12. ACORDEÓN / PREGUNTAS FRECUENTES (.accordion-item)
  ============================================================ */
  document.querySelectorAll('.accordion-item').forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    if (!trigger || !panel) return;

    trigger.setAttribute('aria-expanded', 'false');
    panel.style.overflow = 'hidden';
    panel.style.maxHeight = '0px';
    panel.style.transition = prefersReducedMotion ? 'none' : 'max-height .3s ease';

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : '0px';
    });
  });

  /* ============================================================
     13. COPIAR AL PORTAPAPELES (elementos [data-copy])
  ============================================================ */
  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.style.cursor = el.style.cursor || 'pointer';
    el.addEventListener('click', async (event) => {
      const text = el.getAttribute('data-copy') || el.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast('Copiado al portapapeles');
      } catch (err) {
        showToast('No se pudo copiar');
      }
    });
  });

  /* ============================================================
     14. COMPARTIR (Web Share API con respaldo de copiar enlace)
  ============================================================ */
  document.querySelectorAll('.btn-share').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const shareData = {
        title: document.title,
        url: btn.dataset.url || window.location.href,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (err) {
          /* el usuario canceló, no hacer nada */
        }
      } else {
        try {
          await navigator.clipboard.writeText(shareData.url);
          showToast('Enlace copiado');
        } catch (err) {
          showToast('No se pudo compartir');
        }
      }
    });
  });

  /* ============================================================
     15. IMPRIMIR (elementos .btn-print)
  ============================================================ */
  document.querySelectorAll('.btn-print').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  /* ============================================================
     16. AÑO ACTUAL AUTOMÁTICO EN EL FOOTER (.current-year)
  ============================================================ */
  document.querySelectorAll('.current-year').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ============================================================
     17. VALIDACIÓN BÁSICA DE FORMULARIOS (form[novalidate])
  ============================================================ */
  document.querySelectorAll('form[novalidate]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      let valid = true;
      form.querySelectorAll('[required]').forEach((field) => {
        const filled = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
        field.classList.toggle('invalid', !filled);
        if (!filled) valid = false;
      });
      if (!valid) {
        event.preventDefault();
        showToast('Por favor completa los campos requeridos');
        const firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
      }
    });

    form.querySelectorAll('[required]').forEach((field) => {
      field.addEventListener('input', () => field.classList.remove('invalid'));
    });
  });

  /* ============================================================
     18. ATAJO DE ACCESIBILIDAD: enlace "saltar al contenido"
  ============================================================ */
  const mainContent = document.querySelector('main, .page');
  if (mainContent && !document.querySelector('.skip-link')) {
    if (!mainContent.id) mainContent.id = 'contenido-principal';
    const skipLink = document.createElement('a');
    skipLink.href = `#${mainContent.id}`;
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Saltar al contenido';
    Object.assign(skipLink.style, {
      position: 'absolute',
      left: '12px',
      top: '-60px',
      background: 'var(--azul, #10254f)',
      color: 'var(--crema, #f5f0e8)',
      padding: '10px 16px',
      borderRadius: '4px',
      zIndex: '999',
      transition: 'top .2s ease',
      textDecoration: 'none',
    });
    skipLink.addEventListener('focus', () => (skipLink.style.top = '12px'));
    skipLink.addEventListener('blur', () => (skipLink.style.top = '-60px'));
    document.body.prepend(skipLink);
  }

  /* ============================================================
     19. FILTRO DE BÚSQUEDA EN VIVO (input[data-filter-target])
     Ej: <input data-filter-target=".case-card"> filtra tarjetas
     por su texto mientras el usuario escribe.
  ============================================================ */
  document.querySelectorAll('input[data-filter-target]').forEach((input) => {
    const selector = input.dataset.filterTarget;
    const items = document.querySelectorAll(selector);
    if (!items.length) return;

    input.addEventListener('input', debounce(() => {
      const query = input.value.trim().toLowerCase();
      let visibleCount = 0;
      items.forEach((item) => {
        const match = item.textContent.toLowerCase().includes(query);
        item.style.display = match ? '' : 'none';
        if (match) visibleCount += 1;
      });

      let emptyMsg = document.querySelector('.filter-empty');
      if (visibleCount === 0) {
        if (!emptyMsg) {
          emptyMsg = document.createElement('p');
          emptyMsg.className = 'filter-empty';
          emptyMsg.textContent = 'No se encontraron resultados.';
          items[0].parentElement.appendChild(emptyMsg);
        }
      } else if (emptyMsg) {
        emptyMsg.remove();
      }
    }, 150));
  });

  /* ============================================================
     20. MANEJO GLOBAL DE ERRORES (evita que la página se rompa
     por un fallo aislado en alguna de estas funciones)
  ============================================================ */
  window.addEventListener('error', (event) => {
    console.warn('Se capturó un error en main.js:', event.message);
  });

});