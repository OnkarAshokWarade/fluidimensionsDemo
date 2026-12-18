// Tabs for the industry pages' "Where we can help" section. Without JS every panel shows stacked. With JS the
// panels are laid on top of each other in one grid cell, so the box is always as tall as the longest panel and
// the page does not jump when another tab is picked; only the selected panel is visible. Previous/Next buttons
// at the foot of each panel step through the tabs.
export function wireIndustryTabs() {
  document.querySelectorAll<HTMLElement>('[data-industry-tabs]').forEach((root) => {
    if (root.dataset.wired) return;
    root.dataset.wired = '1';
    const list = root.querySelector<HTMLElement>('[role="tablist"]');
    if (!list) return;
    const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
    root.querySelector('[data-tab-stack]')?.classList.add('is-stacked');

    const select = (tab: HTMLButtonElement) => {
      tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
      panels.forEach((p) => { const on = p.id === tab.getAttribute('aria-controls'); p.toggleAttribute('data-off', !on); p.inert = !on; });
    };
    const choose = (tab: HTMLButtonElement) => { select(tab); history.replaceState(null, '', `#${tab.getAttribute('aria-controls')}`); };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => choose(tab));
      tab.addEventListener('keydown', (e) => {
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        next.focus();
        choose(next);
      });
    });

    root.querySelectorAll<HTMLElement>('[data-tab-steps]').forEach((s) => { s.hidden = false; });
    root.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => {
      const cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
      const next = tabs[(cur + Number(b.dataset.step) + tabs.length) % tabs.length];
      choose(next);
      // Bring the tab row back into view when the reader is further down the panel.
      if (list.getBoundingClientRect().top < 0) list.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));

    const fromHash = () => tabs.find((t) => `#${t.getAttribute('aria-controls')}` === location.hash);
    list.hidden = false;
    select(fromHash() ?? tabs[0]);
    window.addEventListener('hashchange', () => { const tab = fromHash(); if (tab) select(tab); });
  });
}
