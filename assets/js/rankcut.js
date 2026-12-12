// A group contributes one unit if any purchased item in it survives.
(() => {
  const demo = document.querySelector('[data-rank-demo]');
  if (!demo) return;

  const plans = [...demo.querySelectorAll('[data-plan]')];
  const items = [...demo.querySelectorAll('[data-group] button')];
  const extra = demo.querySelector('[data-group="C"] button');
  const empty = demo.querySelector('[data-group="C"] span');
  const result = demo.querySelector('.rank-result');
  const lost = new Set();

  function render() {
    const active = new Set();
    for (const item of items) {
      const failed = lost.has(item);
      item.setAttribute('aria-pressed', String(failed));
      item.disabled = !failed && lost.size === 2;
      if (!item.hidden && !failed) active.add(item.closest('[data-group]').dataset.group);
    }
    const met = active.size >= 2;
    result.dataset.met = String(met);
    result.textContent = (met ? 'Target met' : 'Target missed') +
      ' · ' + active.size + (active.size === 1 ? ' unit' : ' units') +
      ' supplied · ' + lost.size + ' of 2 losses';
  }

  for (const item of items) {
    item.addEventListener('click', () => {
      if (lost.has(item)) lost.delete(item);
      else if (lost.size < 2) lost.add(item);
      render();
    });
  }
  for (const plan of plans) {
    plan.addEventListener('click', () => {
      for (const button of plans) button.setAttribute('aria-pressed', String(plan === button));
      extra.hidden = plan.dataset.plan === '4';
      empty.hidden = !extra.hidden;
      if (extra.hidden) lost.delete(extra);
      render();
    });
  }
  demo.querySelector('[data-restore]').addEventListener('click', () => {
    lost.clear();
    render();
  });
  render();
  demo.hidden = false;
})();
