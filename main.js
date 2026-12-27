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
