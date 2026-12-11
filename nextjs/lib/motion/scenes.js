// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:charge
  motionKit.scene('charge', () => {
    const panel = document.querySelector('#charge .charge__panel');
    const sheet = panel.querySelector('.charge__sheet');
    const tab = panel.querySelector('.charge__tab');
    motionKit.measure(() => motionKit.set(tab, { '--charge-travel': `${panel.clientWidth - (sheet.offsetLeft + tab.offsetLeft) + 24}px` }));
  });

  // scene-script:team
  motionKit.scene('team', () => {
    const grid = document.querySelector('#team .team__grid');
    motionKit.measure(() => [...grid.children].forEach(member => motionKit.set(member, {
      '--team-x': `${grid.clientWidth / 2 - (member.offsetLeft + member.offsetWidth / 2)}px`,
      '--team-y': `${Math.min(grid.clientHeight, innerHeight) / 2 - (member.offsetTop + member.offsetHeight / 2)}px`
    })));
  });

  // scene-script:night
  motionKit.scene('night', () => {
    const section = document.getElementById('night');
    const grid = section.querySelector('.night__grid');
    const origin = section.querySelector('.night__phone');
    motionKit.measure(() => {
      const size = innerWidth < 700 ? 46 : 66;
      const cols = Math.max(4, Math.round(grid.clientWidth / size));
      const rows = Math.max(4, Math.round(grid.clientHeight / size));
      motionKit.set(grid, { '--night-cols': cols, '--night-rows': rows });
      if (grid.children.length !== cols * rows) grid.replaceChildren(...Array.from({ length: cols * rows }, (_, i) => {
        const cell = document.createElement('i');
        cell.className = 'night__cell';
        if (i % 9 === 4) cell.dataset.tone = 'light';
        return cell;
      }));
      const g = grid.getBoundingClientRect(), o = origin.getBoundingClientRect();
      const ox = o.left + o.width / 2 - g.left, oy = o.top + o.height / 2 - g.top;
      const cw = g.width / cols, ch = g.height / rows;
      const dist = Array.from({ length: cols * rows }, (_, i) => Math.hypot((i % cols + 0.5) * cw - ox, (Math.floor(i / cols) + 0.5) * ch - oy));
      const far = Math.max(...dist) || 1;
      const at = dist.map((d, i) => d / far * 0.82 + (i * 37) % 13 / 13 * 0.04);
      const total = Math.max(...at) + 0.14;
      [...grid.children].forEach((cell, i) => motionKit.set(cell, {
        '--night-from': at[i] / total,
        '--night-to': (at[i] + 0.14) / total,
        '--night-level': (cell.dataset.tone === 'light' ? 0.5 : 0.28) + (1 - dist[i] / far) * 0.66 + (i * 53) % 7 / 7 * 0.06
      }));
    });
  });
}
