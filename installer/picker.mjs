import { stdout } from 'node:process';
import { styleText } from 'node:util';

function selectionMarkers(unicodeOr) {
  return {
    filled: styleText('green', unicodeOr('●', '(*)')),
    hollow: unicodeOr('○', '( )'),
  };
}

export async function pick(message, options, { initial = [], multiple = false } = {}) {
  const clack = await import('@clack/prompts');
  const selection = multiple
    ? await pickWithCircles(message, options, initial, clack)
    : await clack.select({ message, options, initialValue: initial[0] });
  return clack.isCancel(selection) ? null : selection;
}

export async function pickSkills(message, options, { initial = [], requiredBy } = {}) {
  const { AutocompletePrompt, wrapTextWithPrefix } = await import('@clack/core');
  const { S_BAR, formatInstructionFooter, isCancel, limitOptions, symbol, unicodeOr } = await import('@clack/prompts');
  const { filled, hollow } = selectionMarkers(unicodeOr);

  class SkillPrompt extends AutocompletePrompt {
    _isActionKey(character, key) {
      if (key.name === 'space') this.isNavigating = true;
      this.skipToggle = key.name === 'tab';
      return super._isActionKey(character, key);
    }

    toggleSelected(value) {
      if (this.skipToggle) return;
      if (this.lockedBy?.(this.selectedValues).has(value)) {
        this.blockedSelection = value;
        return;
      }
      this.blockedSelection = undefined;
      super.toggleSelected(value);
    }
  }

  const normalizeSearch = text => text.toLowerCase().replace(/[\s-]+/g, '');
  const prompt = new SkillPrompt({
    options,
    filter: (query, option) => normalizeSearch(option.label).includes(normalizeSearch(query)),
    initialValue: [...initial].reverse(),
    multiple: true,
    render() {
      const active = this.state === 'initial' || this.state === 'active';
      const selected = new Set(this.selectedValues);
      const required = requiredBy?.(selected) ?? new Map();
      const prefix = `${styleText(active ? 'cyan' : 'gray', S_BAR)}  `;
      const lines = [styleText('gray', S_BAR), wrapTextWithPrefix(stdout, message, prefix, `${symbol(this.state)}  `)];

      if (this.state === 'submit') {
        const count = new Set([...selected, ...required.keys()]).size;
        lines.push(`${prefix}${count} ${count === 1 ? 'skill' : 'skills'} selected`);
      }
      if (!active) return lines.join('\n');

      const search = this.userInput
        ? (this.isNavigating ? this.userInput : this.userInputWithCursor)
        : styleText('dim', 'Type a skill name or source');
      lines.push(wrapTextWithPrefix(stdout, `Search: ${search}`, prefix));
      if (!this.filteredOptions.length) lines.push(`${prefix}No matching skills`);
      if (this.blockedSelection === this.focusedValue && required.has(this.blockedSelection)) {
        const parents = new Intl.ListFormat('en').format(required.get(this.blockedSelection));
        const notice = `Unselect ${parents} to unlock ${this.blockedSelection}.`;
        lines.push(wrapTextWithPrefix(stdout, styleText('yellow', notice), prefix));
      }

      const instructions = ['↑/↓ move', 'Space toggle', 'Enter review', 'Esc cancel'];
      if (required.size) instructions.push('Required skills are locked');
      const footer = formatInstructionFooter(stdout, instructions, true);
      const rows = limitOptions({
        cursor: this.cursor,
        options: this.filteredOptions,
        columnPadding: 3,
        rowPadding: lines.length + footer.length,
        maxItems: 12,
        style({ value, label, requires }, focused) {
          const parents = required.get(value);
          const direct = selected.has(value);
          const marker = direct || parents ? filled : hollow;
          const details = [];
          if (requires?.length) details.push(`Includes ${requires.join(', ')}`);
          if (parents) {
            details.push(`Locked · Required by ${parents.join(', ')}`);
            if (direct) details.push('Selected directly');
          }
          const suffix = details.length ? styleText('dim', ` · ${details.join(' · ')}`) : '';
          return `${marker} ${focused ? label : styleText('dim', label)}${suffix}`;
        },
      });
      return [...lines, ...rows.map(row => `${prefix}${row}`), ...footer].join('\n');
    },
  });
  // Clack applies the initial selections during construction.
  prompt.lockedBy = requiredBy;
  prompt.on('key', (_character, key) => {
    prompt.skipToggle = false;
    if (key.name !== 'space') prompt.blockedSelection = undefined;
  });
  const selection = await prompt.prompt();
  return isCancel(selection) ? null : selection;
}

async function pickWithCircles(message, options, initialValues, clack) {
  const { MultiSelectPrompt, wrapTextWithPrefix } = await import('@clack/core');
  const { S_BAR, MULTISELECT_INSTRUCTIONS, formatInstructionFooter, symbol, unicodeOr } = clack;
  const { filled, hollow } = selectionMarkers(unicodeOr);

  return new MultiSelectPrompt({
    options,
    initialValues,
    required: false,
    render() {
      const active = this.state === 'initial' || this.state === 'active';
      const selected = this.value ?? [];
      const prefix = `${styleText(active ? 'cyan' : 'gray', S_BAR)}  `;
      const title = wrapTextWithPrefix(stdout, message, prefix, `${symbol(this.state)}  `);
      const lines = [styleText('gray', S_BAR), title];

      if (active) {
        for (const [index, { value, label }] of options.entries()) {
          const marker = selected.includes(value) ? filled : hollow;
          const name = index === this.cursor ? label : styleText('dim', label);
          lines.push(wrapTextWithPrefix(stdout, `${marker} ${name}`, `${prefix}  `, prefix));
        }
        lines.push(...formatInstructionFooter(stdout, MULTISELECT_INSTRUCTIONS, true));
      } else if (this.state === 'submit') {
        const labels = options.filter(option => selected.includes(option.value)).map(option => option.label);
        lines.push(wrapTextWithPrefix(stdout, styleText('dim', labels.join(', ') || 'none'), prefix));
      }

      return lines.join('\n');
    },
  }).prompt();
}
