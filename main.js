// Both thumbnail builds use integer division on a positive pixel count.
function thumbnailWidths(width) {
  const scaled = 3 * width;
  return [Math.floor(scaled / 4), Math.floor((scaled + 2) / 4)];
}

function mountExperiment(root) {
  const slider = root.querySelector('#width');
  const display = root.querySelector('#value');
  const result = root.querySelector('#result');

  function render() {
    const width = slider.valueAsNumber;
    const [a, b] = thumbnailWidths(width);
    display.value = width + ' px';
    slider.setAttribute('aria-valuetext', display.value);
    root.querySelector('#row-a').style.setProperty('--n', a);
    root.querySelector('#row-b').style.setProperty('--n', b);
    root.querySelector('#size-a').textContent = a + ' px';
    root.querySelector('#size-b').textContent = b + ' px';
    result.textContent = 'A = ⌊' + (3 * width) + ' / 4⌋ = ' + a +
      ' px · B = ⌊' + (3 * width + 2) + ' / 4⌋ = ' + b + ' px';
  }

  slider.addEventListener('input', render);
  render();
  root.querySelector('#controls').hidden = false;
}

mountExperiment(document.querySelector('figure'));
const printButton = document.querySelector('#print');
printButton.addEventListener('click', () => window.print());
printButton.hidden = false;

function mountMenu(menu, nav) {
  function setOpen(open) {
    menu.setAttribute('aria-expanded', String(open));
  }

  menu.hidden = false;
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== menu) setOpen(false);
  });
  window.matchMedia('(min-width: 750px)').addEventListener('change', () => setOpen(false));
}

mountMenu(document.querySelector('#menu'), document.querySelector('#sections'));

// Keep the real team standings in the DOM throughout the one-time entrance.
function animateStandings(row) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    row.querySelectorAll('[data-count]').forEach((figure, index) => {
      figure.animate([
        { transform: 'translateY(0.42em)', opacity: 0 },
        { transform: 'translateY(0)', opacity: 1 },
      ], { duration: 490, delay: 90 * index, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    });
  }, { threshold: 0.5 });
  observer.observe(row);
}

animateStandings(document.querySelector('.rank'));
