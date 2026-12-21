import { api, track } from 'lwc';
import Base from 'fandry/base';
import { partList } from 'fandry/parts';
import { resolveElementProps } from 'fandry/elementProps';
import { slotHasContent } from 'fandry/textSlots';
import { fieldInvalid, fieldDescribedBy, withoutAriaInvalid } from 'fandry/fieldError';

// See fandry-checkbox's checkbox.ts for why this list exists: it keeps a
// consumer's `elementProps` from clobbering a property the component
// itself controls -- `id` is reserved because the label's `for="input"`
// association depends on it staying put (same reasoning as fandry-select's
// reserved `id`). `aria-describedby` has no plain string IDL property (see
// select.ts's fuller note) -- only the newer `ariaDescribedByElements`
// (element-reference), reserved here since this component sets
// `aria-describedby="help-text"` itself.
const RESERVED_ELEMENT_PROPS = [
  'id',
  'type',
  'name',
  'value',
  'disabled',
  'readonly',
  'required',
  'class',
  'ariaDescribedBy',
  'ariaDescribedByElements',
  'oninput',
  'onchange',
  'onfocus',
  'onblur'
];

export default class Input extends Base {
  @api label = '';
  @api helpText = '';
  // Shown under the control, and makes the field invalid -- see fandry/fieldError.
  @api errorText = '';
  @api value = '';
  @api type: string = 'text';
  @api name = '';
  @api placeholder = '';
  @api disabled = false;
  @api readonly = false;
  @api required = false;
  @api size: 'sm' | 'md' | 'lg' = 'md';

  // Spread onto the native <input> via `lwc:spread` -- see checkbox.ts for
  // why this can't reach `data-*` attributes, and why that's not solved
  // with a dedicated prop either. No tabIndex default here: unlike
  // buttons/checkboxes/radios/selects, Safari already includes plain text
  // fields in the Tab order by default.
  @api elementProps: Record<string, unknown> = {};

  @track hasFocus = false;

  get resolvedElementProps(): Record<string, unknown> {
    return withoutAriaInvalid(resolveElementProps(this, this.elementProps, RESERVED_ELEMENT_PROPS, 'fandry-input'));
  }

  get hasLabel(): boolean {
    return !!this.label || !!this.textSlots['label'];
  }

  get hasHelpText(): boolean {
    return !!this.helpText || !!this.textSlots['help-text'];
  }

  get hasErrorText(): boolean {
    return !!this.errorText || !!this.textSlots['error-text'];
  }

  get errorTextClasses(): string {
    return this.hasErrorText ? 'error-text' : 'error-text error-text--empty';
  }

  get invalid(): boolean {
    return fieldInvalid(this.hasErrorText, this.elementProps);
  }

  get ariaInvalid(): 'true' | null {
    return this.invalid ? 'true' : null;
  }

  // null and undefined would otherwise show as the words "null"/"undefined".
  get inputValue(): string {
    return this.value ?? '';
  }

  // Only what there is: an empty description is still announced as one by
  // some screen readers.
  get describedBy(): string | null {
    return fieldDescribedBy(this.hasErrorText, this.hasHelpText);
  }

  // Anything but a known size is 'md'.
  private get resolvedSize(): 'sm' | 'md' | 'lg' {
    return this.size === 'sm' || this.size === 'lg' ? this.size : 'md';
  }

  get controlClasses() {
    return `control control--${this.resolvedSize}`;
  }

  // Without this, `someFdInput.focus()` is a no-op -- the host isn't itself
  // focusable, only the native <input> in its shadow tree is. Same fix as
  // fandry-button's/fandry-radio's own focus().
  @api
  focus() {
    const input = this.template.querySelector('input') as HTMLElement | null;
    input?.focus();
  }

  handleInput(event: Event) {
    // The native `input` event is `composed: true`, so without this it
    // would ALSO reach any `oninput` listener a consumer attaches to this
    // component -- as a second, distinct call, after the semantic one
    // dispatched below, but with `event.detail` being `0` (UIEvent's
    // legacy numeric default), not the typed value. Confirmed live: an
    // `oninput` listener saw both a CustomEvent(detail: "k") and an
    // InputEvent(detail: 0) for a single keystroke. Our own replacement
    // event doesn't need to be composed itself -- it only has to reach the
    // direct parent's `oninput` listener on this host, which `bubbles`
    // alone already does (dispatching happens on the host, already inside
    // that parent's own light DOM).
    event.stopPropagation();

    const target = event.target as HTMLInputElement;
    this.value = target.value;

    this.dispatchEvent(
      new CustomEvent('input', {
        detail: this.value,
        bubbles: true
      })
    );
  }

  handleChange(event: Event) {
    // Unlike `input`, the native `change` event is NOT composed -- it
    // never crosses the shadow boundary on its own, so there's nothing to
    // stop here (confirmed live: an external `onchange` listener saw only
    // the semantic CustomEvent below, never a second native delivery).

    const target = event.target as HTMLInputElement;
    this.value = target.value;

    this.dispatchEvent(
      new CustomEvent('change', {
        detail: this.value,
        bubbles: true
      })
    );
  }

  handleFocus() {
    this.hasFocus = true;
  }

  handleBlur() {
    this.hasFocus = false;
  }

  get controlPart(): string {
    const size = this.resolvedSize;
    return partList('control', {
      sm: size === 'sm',
      md: size === 'md',
      lg: size === 'lg',
      disabled: this.disabled,
      invalid: this.invalid
    });
  }

  // Which text slots have content -- see fandry/textSlots.
  textSlots: Record<string, boolean> = {};

  handleTextSlotChange(event: Event) {
    const slot = event.target as HTMLSlotElement;
    this.textSlots = { ...this.textSlots, [slot.name || 'default']: slotHasContent(slot) };
  }

  get labelHidden(): boolean {
    return !this.hasLabel;
  }

  get helpTextHidden(): boolean {
    return !this.hasHelpText;
  }
}
