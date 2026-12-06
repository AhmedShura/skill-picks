import { stdin, stdout } from 'node:process';
import { clearScreenDown, cursorTo, emitKeypressEvents, moveCursor } from 'node:readline';

export function pick(title, choices, { initial = [], multiple = false, searchable = false } = {}) {
  const selected = new Set(initial);
  let active = Math.max(0, choices.findIndex(choice => selected.has(choice.value)));
  let start = 0;
  let lines = 0;
  let query = '';
  let visible = choices;

  function erase() {
    if (lines) moveCursor(stdout, 0, -lines);
    cursorTo(stdout, 0);
    clearScreenDown(stdout);
  }

  function render() {
    erase();
    const size = Math.max(1, Math.min(12, (stdout.rows || 24) - (searchable ? 6 : 5)));
    start = Math.max(0, Math.min(start, active), active - size + 1);
    const rows = [title];
    if (searchable) rows.push(`Filter: ${query || 'type a skill name or source'}`);
    if (!visible.length) rows.push('  No matching skills');
    for (const [index, choice] of visible.entries()) {
      if (index < start || index >= start + size) continue;
      const cursor = index === active ? '›' : ' ';
      const check = multiple ? (selected.has(choice.value) ? '[x] ' : '[ ] ') : '';
      rows.push(` ${cursor} ${check}${choice.label}`);
    }
    const guide = multiple ? '↑/↓ move · Space toggle · Enter continue' : '↑/↓ move · Enter continue';
    rows.push(`${guide} · Esc cancel`);
    if (visible.length > size) rows.push(`${active + 1} of ${visible.length}`);
    const width = (stdout.columns || 80) - 1;
    stdout.write(`${rows.map(row => row.slice(0, width)).join('\n')}\n`);
    lines = rows.length;
  }

  return new Promise(resolve => {
    const previousRawMode = stdin.isRaw;
    function finish(value) {
      stdin.off('keypress', onKey);
      stdin.off('end', cancel);
      stdout.off('resize', render);
      stdin.setRawMode(previousRawMode);
      stdin.pause();
      erase();
      resolve(value);
    }
    const cancel = () => finish(null);
    function onKey(character, key) {
      if (key.name === 'escape' || (key.ctrl && ['c', 'd'].includes(key.name))) return cancel();
      if (key.name === 'return' || key.name === 'enter') {
        return finish(multiple ? [...selected] : choices[active].value);
      }
      if (searchable && (key.name === 'backspace' || (!key.ctrl && !key.meta && /^[a-z0-9-]$/i.test(character ?? '')))) {
        query = key.name === 'backspace' ? query.slice(0, -1) : query + character.toLowerCase();
        visible = choices.filter(choice => choice.label.toLowerCase().includes(query));
        active = 0;
        start = 0;
      } else if (key.name === 'up' && visible.length) active = (active - 1 + visible.length) % visible.length;
      else if (key.name === 'down' && visible.length) active = (active + 1) % visible.length;
      else if (key.name === 'space' && multiple && visible.length) {
        const { value } = visible[active];
        if (selected.has(value)) selected.delete(value);
        else selected.add(value);
      } else return;
      render();
    }

    emitKeypressEvents(stdin);
    stdin.setRawMode(true);
    stdin.on('keypress', onKey);
    stdin.once('end', cancel);
    stdin.resume();
    stdout.on('resize', render);
    render();
  });
}
