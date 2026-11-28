"use strict";
// Optional convenience only: the paper, results and all navigation work without JS.
document.querySelectorAll('[data-copy]').forEach(button => {
  const target = document.getElementById(button.dataset.copy);
  if (!target) return;
  button.hidden = false;
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(target.textContent);
      button.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges(); selection.addRange(range);
      button.textContent = 'Selected — copy';
    }
    clearTimeout(timer);
    timer = setTimeout(() => {button.textContent = 'Copy';}, 2200);
  });
});
