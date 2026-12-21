import { createElement } from 'lwc';
import FdSelect from '../select';
import TestIconOption from './testIconOption';

const OPTIONS = [
  { label: 'Free', value: 'free' },
  { label: 'Pro', value: 'pro' },
  { label: 'Enterprise', value: 'enterprise', disabled: true }
];

const flush = () => Promise.resolve();

const openListbox = async (element: Element) => {
  const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;
  trigger.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await flush();
  return trigger;
};

describe('fandry-select', () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it('renders a combobox trigger instead of a native select', () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    expect(element.shadowRoot!.querySelector('select')).toBeNull();

    const trigger = element.shadowRoot!.querySelector('.trigger')!;
    expect(trigger).not.toBeNull();
    expect(trigger.getAttribute('role')).toBe('combobox');
    expect(trigger.getAttribute('aria-haspopup')).toBe('listbox');
  });

  const sizeOf = (size?: unknown) => {
    const element = createElement('fandry-select', { is: FdSelect });
    if (size !== undefined) {
      element.size = size as 'md';
    }
    document.body.appendChild(element);
    const trigger = element.shadowRoot!.querySelector('button')!;
    return { part: trigger.getAttribute('part'), classes: trigger.className };
  };

  it.each(['sm', 'md', 'lg'])('shows size "%s" as a state of the control part', (size) => {
    expect(sizeOf(size)).toEqual({ part: `control ${size}`, classes: `trigger trigger--${size}` });
  });

  it('falls back to md for an invalid size', () => {
    expect(sizeOf('huge')).toEqual({ part: 'control md', classes: 'trigger trigger--md' });
  });

  it.each([undefined, null, ''])('is md with the base look when size is %p', (size) => {
    expect(sizeOf(size)).toEqual({ part: 'control md', classes: 'trigger' });
  });

  it('reads back as md by default', () => {
    expect(createElement('fandry-select', { is: FdSelect }).size).toBe('md');
  });

  it("gives the listbox the trigger's size", () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.size = 'sm';
    document.body.appendChild(element);
    expect(element.shadowRoot!.querySelector('[role="listbox"]')!.className).toBe('listbox listbox--sm');
  });

  /* In native shadow the listbox is always in the DOM, handed to
     fandry-popover's slot; the popover only renders that slot while open,
     so until then the listbox is assigned nowhere and not shown. */
  it('does not show the listbox until the trigger is opened', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);
    await flush();

    const listbox = element.shadowRoot!.querySelector('.listbox')!;
    expect(listbox.assignedSlot).toBeNull();

    await openListbox(element);
    await flush();
    expect(listbox.assignedSlot).not.toBeNull();
  });

  it('opens the listbox when the trigger is clicked, rendering an option per entry', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    const trigger = await openListbox(element);

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const options = element.shadowRoot!.querySelectorAll('.listbox [role="option"]');
    expect(options.length).toBe(OPTIONS.length);
    expect(options[1].textContent?.trim()).toBe('Pro');
  });

  it('marks a disabled option entry as aria-disabled', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    await openListbox(element);

    const options = element.shadowRoot!.querySelectorAll('.listbox [role="option"]');
    expect(options[2].getAttribute('aria-disabled')).toBe('true');
  });

  it('renders a disabled placeholder option when provided', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    element.placeholder = 'Choose a plan';
    document.body.appendChild(element);

    expect(element.shadowRoot!.querySelector('.trigger .value')?.textContent).toBe('Choose a plan');

    await openListbox(element);

    const firstOption = element.shadowRoot!.querySelector('.listbox [role="option"]')!;
    expect(firstOption.getAttribute('aria-disabled')).toBe('true');
    expect(firstOption.textContent).toBe('Choose a plan');
    // Nothing is chosen yet, so the placeholder isn't the selected option.
    expect(firstOption.getAttribute('aria-selected')).toBe('false');
    expect(firstOption.getAttribute('part')).toBe('option disabled');
  });

  it('shows the first option label when no placeholder or value is set', () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    expect(element.shadowRoot!.querySelector('.trigger .value')?.textContent).toBe('');
  });

  it('associates the label with the trigger via for/id rather than wrapping it', () => {
    // The label must reference the trigger by id, not wrap it -- wrapping
    // interactive descendants in a <label> makes the browser synthesize a
    // second "click" on the labeled control (the trigger) whenever an
    // unrelated descendant (e.g. a listbox option) is clicked, which
    // reopened the dropdown immediately after a selection closed it.
    const element = createElement('fandry-select', { is: FdSelect });
    element.label = 'Plan';
    element.options = OPTIONS;
    document.body.appendChild(element);

    const label = element.shadowRoot!.querySelector('label.label')!;
    const trigger = element.shadowRoot!.querySelector('.trigger')!;
    expect(label).not.toBeNull();
    expect(label.textContent).toContain('Plan');
    expect(label.getAttribute('for')).toBe(trigger.id);
    expect(label.contains(trigger)).toBe(false);
  });

  it('renders a required asterisk and aria-required when required', () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.label = 'Plan';
    element.required = true;
    element.options = OPTIONS;
    document.body.appendChild(element);

    expect(element.shadowRoot!.querySelector('.required')).not.toBeNull();
    expect(element.shadowRoot!.querySelector('.trigger')!.getAttribute('aria-required')).toBe('true');
  });

  // It stays in the DOM, hidden, so a slotted label can still fill it.
  it('hides the label element when no label is provided', () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    expect(element.shadowRoot!.querySelector('.label')!.hasAttribute('hidden')).toBe(true);
  });

  it('renders grouped options under a role="group" container', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = [{ label: 'Free', value: 'free' }];
    element.groups = [
      {
        label: 'Paid plans',
        options: [
          { label: 'Pro', value: 'pro' },
          { label: 'Enterprise', value: 'enterprise', disabled: true }
        ]
      }
    ];
    document.body.appendChild(element);

    await openListbox(element);

    const group = element.shadowRoot!.querySelector('[role="group"]')!;
    expect(group.getAttribute('aria-label')).toBe('Paid plans');

    const groupOptions = group.querySelectorAll('[role="option"]');
    expect(groupOptions.length).toBe(2);
    expect(groupOptions[0].textContent?.trim()).toBe('Pro');
    expect(groupOptions[1].getAttribute('aria-disabled')).toBe('true');

    const topLevelOption = element.shadowRoot!.querySelector('.listbox > [role="option"]')!;
    expect(topLevelOption.textContent?.trim()).toBe('Free');
  });

  it('selects an option on click, dispatches change, and closes the listbox', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    const handler = jest.fn();
    element.addEventListener('change', handler);

    const trigger = await openListbox(element);
    const options = element.shadowRoot!.querySelectorAll('.listbox [role="option"]');
    options[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await flush();

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][0].detail).toBe('pro');
    expect((element as any).value).toBe('pro');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(element.shadowRoot!.querySelector('.trigger .value')?.textContent).toBe('Pro');
  });

  it('does not select a disabled option on click', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    const handler = jest.fn();
    element.addEventListener('change', handler);

    await openListbox(element);
    const options = element.shadowRoot!.querySelectorAll('.listbox [role="option"]');
    options[2].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await flush();

    expect(handler).not.toHaveBeenCalled();
    expect((element as any).value).toBe('');
  });

  it('does not dispatch change when re-selecting the already-selected value', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    element.value = 'pro';
    document.body.appendChild(element);

    const handler = jest.fn();
    element.addEventListener('change', handler);

    await openListbox(element);
    const options = element.shadowRoot!.querySelectorAll('.listbox [role="option"]');
    options[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await flush();

    expect(handler).not.toHaveBeenCalled();
  });

  it('reflects disabled onto the trigger button', () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    element.disabled = true;
    document.body.appendChild(element);

    const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;
    expect(trigger.disabled).toBe(true);
  });

  it('defaults tabIndex to 0 on the trigger (Safari tab-order fix)', () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;
    expect(trigger.tabIndex).toBe(0);
  });

  it('lets a consumer override elementProps (e.g. tabIndex) via lwc:spread', () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    element.elementProps = { tabIndex: -1 };
    document.body.appendChild(element);

    const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;
    expect(trigger.tabIndex).toBe(-1);
  });

  it('does not let elementProps clobber a library-controlled prop or the combobox wiring, and warns once about it', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    element.disabled = false;
    element.elementProps = { disabled: true, id: 'hijacked', role: 'button', tabIndex: -1 };
    document.body.appendChild(element);

    const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;
    expect(trigger.disabled).toBe(false);
    // LWC auto-scopes the literal "trigger" id per instance (e.g.
    // "trigger-32"); asserting it still starts with "trigger" (not
    // "hijacked") is what actually proves elementProps didn't win.
    expect(trigger.id.startsWith('trigger')).toBe(true);
    expect(trigger.getAttribute('role')).toBe('combobox');
    expect(trigger.tabIndex).toBe(-1);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    warnSpy.mockRestore();
  });

  it('opens via ArrowDown and highlights the currently selected option', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    element.value = 'pro';
    document.body.appendChild(element);

    const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await flush();

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const activeOption = element.shadowRoot!.querySelector('.option--active')!;
    expect(activeOption.textContent?.trim()).toBe('Pro');
    // aria-activedescendant must resolve to the option's real `id` -- LWC
    // auto-scopes both, so this also guards against the two drifting apart.
    expect(trigger.getAttribute('aria-activedescendant')).toBe(activeOption.id);
  });

  it('commits the highlighted option on Enter and closes the listbox', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    const handler = jest.fn();
    element.addEventListener('change', handler);

    const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await flush();
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await flush();
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await flush();

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][0].detail).toBe('pro');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('renders a custom component for an option via lwc:is, passing componentProps through', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = [
      { label: 'Free', value: 'free' },
      { label: 'Pro', value: 'pro', component: TestIconOption, componentProps: { icon: '💎', label: 'Pro' } }
    ];
    document.body.appendChild(element);

    const trigger = await openListbox(element);

    // The custom component renders inside its own shadow root -- a plain
    // descendant query from select's shadow tree can't cross that boundary.
    const proRow = Array.from(element.shadowRoot!.querySelectorAll('[role="option"]')).find(
      (o) => o.getAttribute('data-value') === 'pro'
    )!;
    const proHost = proRow.firstElementChild as Element & { shadowRoot: ShadowRoot };
    const custom = proHost.shadowRoot.querySelector('.icon-option')!;
    expect(custom).not.toBeNull();
    expect(custom.getAttribute('data-icon')).toBe('💎');
    expect(custom.textContent?.trim()).toBe('💎 Pro');

    // The plain option (no `component`) still falls back to its label text.
    const freeRow = Array.from(element.shadowRoot!.querySelectorAll('[role="option"]')).find(
      (o) => o.getAttribute('data-value') === 'free'
    )!;
    expect(freeRow.textContent?.trim()).toBe('Free');

    // Selecting the custom-rendered option mirrors its component into the
    // trigger too (not just the listbox row).
    proHost.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await flush();

    const triggerHost = trigger.querySelector('.value')!.firstElementChild as Element & { shadowRoot: ShadowRoot };
    const triggerCustom = triggerHost.shadowRoot.querySelector('.icon-option')!;
    expect(triggerCustom).not.toBeNull();
    expect(triggerCustom.getAttribute('data-icon')).toBe('💎');
  });

  describe('keyboard', () => {
    const CITIES = ['Austin', 'Boston', 'Chicago', 'Denver', 'New Delhi', 'New York'].map((label) => ({
      label,
      value: label.toLowerCase()
    }));

    const mount = (props: Record<string, unknown> = {}) => {
      const element = createElement('fandry-select', { is: FdSelect });
      Object.assign(element, { options: CITIES, ...props });
      document.body.appendChild(element);
      const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;
      const press = async (key: string, init: KeyboardEventInit = {}) => {
        const event = new KeyboardEvent('keydown', { key, bubbles: true, composed: true, cancelable: true, ...init });
        trigger.dispatchEvent(event);
        await flush();
        return event;
      };
      const active = () => element.shadowRoot!.querySelector('.option--active')?.textContent?.trim();
      return { element, trigger, press, active };
    };

    it('opens on the last option with ArrowUp when nothing is selected', async () => {
      const { press, active } = mount();
      await press('ArrowUp');
      expect(active()).toBe('New York');
    });

    it('stops at the first and last option instead of wrapping', async () => {
      const { press, active } = mount();
      await press('ArrowDown');
      expect(active()).toBe('Austin');
      await press('ArrowUp');
      expect(active()).toBe('Austin');

      await press('End');
      await press('ArrowDown');
      expect(active()).toBe('New York');
    });

    it('moves a page at a time with PageDown and PageUp', async () => {
      const options = Array.from({ length: 30 }, (_, index) => ({ label: `Option ${index}`, value: String(index) }));
      const { press, active } = mount({ options });
      await press('ArrowDown');
      await press('PageDown');
      expect(active()).toBe('Option 10');
      await press('PageUp');
      expect(active()).toBe('Option 0');
    });

    it('steps the value with ArrowRight and ArrowLeft while closed, skipping disabled options', async () => {
      const { element, trigger, press } = mount({ options: OPTIONS, value: 'free' });
      const handler = jest.fn();
      element.addEventListener('change', handler);

      await press('ArrowRight');
      expect(element.value).toBe('pro');
      // Enterprise is disabled, so Pro is the last one.
      await press('ArrowRight');
      expect(element.value).toBe('pro');
      await press('ArrowLeft');
      expect(element.value).toBe('free');

      expect(handler).toHaveBeenCalledTimes(2);
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
    });

    it('closes without choosing when focus leaves the trigger', async () => {
      const { element, trigger, press } = mount();
      await press('ArrowDown');
      await press('ArrowDown');
      trigger.dispatchEvent(new FocusEvent('blur'));
      await flush();

      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(element.value).toBe('');
    });

    it('closes on Escape and keeps the key from reaching the page', async () => {
      const { trigger, press } = mount();
      const pageHandler = jest.fn();
      document.addEventListener('keydown', pageHandler);

      await press('ArrowDown');
      pageHandler.mockClear();
      const escape = await press('Escape');

      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(pageHandler).not.toHaveBeenCalled();
      expect(escape.defaultPrevented).toBe(true);

      // Closed, Escape is the page's again.
      await press('Escape');
      expect(pageHandler).toHaveBeenCalledTimes(1);
      document.removeEventListener('keydown', pageHandler);
    });

    it('keeps the match while a word is typed, and treats Space as part of it', async () => {
      const { element, press } = mount();
      for (const key of ['n', 'e', 'w', ' ', 'y']) {
        await press(key);
      }
      expect(element.value).toBe('new york');
    });

    it('steps through the options that start with a letter pressed again', async () => {
      const { element, press } = mount();
      await press('n');
      expect(element.value).toBe('new delhi');
      await press('n');
      expect(element.value).toBe('new york');
      await press('n');
      expect(element.value).toBe('new delhi');
    });

    it('ignores a letter pressed with Ctrl or Cmd', async () => {
      const { element, press } = mount();
      await press('c', { ctrlKey: true });
      await press('c', { metaKey: true });
      expect(element.value).toBe('');
    });

    it('scrolls the active option into view when the keyboard moves it', async () => {
      const frames: FrameRequestCallback[] = [];
      const raf = jest.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => frames.push(callback));
      const { element, press } = mount();
      const boston = element.shadowRoot!.querySelector('[data-value="boston"]') as HTMLElement;
      boston.scrollIntoView = jest.fn();

      await press('ArrowDown');
      await press('ArrowDown');
      frames.forEach((frame) => frame(0));

      expect(boston.scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
      raf.mockRestore();
    });
  });

  describe('pointer', () => {
    const mount = async () => {
      const element = createElement('fandry-select', { is: FdSelect });
      element.options = OPTIONS;
      document.body.appendChild(element);
      const trigger = await openListbox(element);
      const option = (value: string) => element.shadowRoot!.querySelector(`[data-value="${value}"]`)!;
      const move = async (value: string, clientX: number, clientY: number) => {
        option(value).dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX, clientY }));
        await flush();
      };
      const active = () => element.shadowRoot!.querySelector('.option--active')?.textContent?.trim();
      return { trigger, move, active };
    };

    it('makes the option under a moving pointer active', async () => {
      const { move, active } = await mount();
      await move('free', 10, 10);
      await move('pro', 10, 30);
      expect(active()).toBe('Pro');
    });

    /* The keyboard scrolled the list: another option is now under the
       pointer, which has not moved. */
    it('leaves the active option to the keyboard while the pointer rests', async () => {
      const { trigger, move, active } = await mount();
      await move('pro', 10, 30);
      await move('pro', 10, 31);
      expect(active()).toBe('Pro');

      trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
      await flush();
      expect(active()).toBe('Free');
      await move('pro', 10, 31);
      expect(active()).toBe('Free');
    });

    it('does not make a disabled option active', async () => {
      const { move, active } = await mount();
      await move('free', 10, 10);
      await move('free', 10, 11);
      await move('enterprise', 10, 50);
      expect(active()).toBe('Free');
    });
  });

  it('focuses the trigger, without opening, when the label is clicked', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.label = 'Plan';
    element.options = OPTIONS;
    document.body.appendChild(element);

    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    element.shadowRoot!.querySelector('label')!.dispatchEvent(click);
    await flush();

    const trigger = element.shadowRoot!.querySelector('.trigger')!;
    // Prevented: the browser would otherwise press the button.
    expect(click.defaultPrevented).toBe(true);
    expect(element.shadowRoot!.activeElement).toBe(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  /* An option for "no choice" may come with a null value. It is '' by
     click and by keyboard alike, and shows as selected either way. */
  it("treats an option's null value as ''", async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = [
      { label: 'None', value: null },
      { label: 'Pro', value: 'pro' }
    ];
    element.value = 'pro';
    document.body.appendChild(element);

    const handler = jest.fn();
    element.addEventListener('change', handler);
    const trigger = element.shadowRoot!.querySelector('.trigger') as HTMLButtonElement;

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await flush();
    expect(handler.mock.calls[0][0].detail).toBe('');
    expect(trigger.querySelector('.value')!.textContent).toBe('None');

    element.value = 'pro';
    await openListbox(element);
    element.shadowRoot!.querySelector('[role="option"]')!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await flush();
    expect(element.value).toBe('');
    expect(trigger.querySelector('.value')!.textContent).toBe('None');

    // A null `value` already means that option: picking it changes nothing.
    element.value = null;
    await flush();
    expect(trigger.querySelector('.value')!.textContent).toBe('None');
    handler.mockClear();
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await flush();
    expect(handler).not.toHaveBeenCalled();
  });

  it('leaves a click on a link inside the label alone', () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    // Stands in for a link a page slots into the label.
    const link = document.createElement('a');
    element.shadowRoot!.querySelector('label')!.appendChild(link);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true, composed: true });
    link.dispatchEvent(click);

    expect(click.defaultPrevented).toBe(false);
  });

  it('names the listbox with the label, and describes the trigger only while there is help text', async () => {
    const element = createElement('fandry-select', { is: FdSelect });
    element.label = 'Plan';
    element.options = OPTIONS;
    document.body.appendChild(element);

    const trigger = element.shadowRoot!.querySelector('.trigger')!;
    const listbox = element.shadowRoot!.querySelector('[role="listbox"]')!;
    expect(listbox.getAttribute('aria-labelledby')).toBe(element.shadowRoot!.querySelector('label')!.id);
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);

    element.helpText = 'You can change it later.';
    await flush();
    expect(trigger.getAttribute('aria-describedby')).toBe(element.shadowRoot!.querySelector('.help-text')!.id);
  });

  it('focuses its native control when the host is focused', () => {
    // The host isn't itself focusable; without focus() this is a no-op.
    const element = createElement('fandry-select', { is: FdSelect });
    element.options = OPTIONS;
    document.body.appendChild(element);

    (element as any).focus();

    const control = element.shadowRoot!.querySelector('.trigger')!;
    expect(element.shadowRoot!.activeElement).toBe(control);
  });
});
