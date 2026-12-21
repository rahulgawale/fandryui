import { api } from 'lwc';
import Base from 'fandry/base';
import { partList } from 'fandry/parts';
import { fieldDescribedBy } from 'fandry/fieldError';

export interface FdFormOption {
  label: string;
  value: string;
}

export type FdFormFieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'tel'
  | 'url'
  | 'password'
  | 'date'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkboxes'
  | 'multiselect'
  | 'checkbox'
  | 'switch';

/**
 * One field of a form. Plain data, so a form's shape can come from wherever
 * the consumer already keeps it.
 *
 *   { name: 'email', label: 'Email', type: 'email', required: true,
 *     validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address.') }
 */
export interface FdFormField {
  /** The key in the form's `values`. */
  name: string;
  label: string;
  /** Defaults to `text`. */
  type?: FdFormFieldType;
  /** For `select`, `radio`, `checkboxes` and `multiselect`. The last two hold a list of values. */
  options?: FdFormOption[];
  /** Must have a value (a checkbox or switch: must be on). */
  required?: boolean;
  /** Shown as read-only text even while the form is being edited. */
  readonly?: boolean;
  helpText?: string;
  placeholder?: string;
  /** Spread onto the native control, e.g. `{ autocomplete: 'email', maxLength: 80 }`. */
  elementProps?: Record<string, unknown>;
  /** Returns a message when the value is not acceptable. Runs after the `required` check. */
  validate?: (value: unknown, values: Record<string, unknown>) => string | undefined | void;
}

const INPUT_TYPES: FdFormFieldType[] = ['text', 'email', 'number', 'tel', 'url', 'password', 'date'];

const EMPTY_TEXT = '—';

/** Everything a field says; see `messages`. */
export interface FdFormFieldMessages {
  /** How a checkbox or switch reads in `read` mode. */
  yes: string;
  no: string;
  /** How a list of chosen labels reads in `read` mode ("Red, Blue"). */
  list: (labels: string[]) => string;
  /** The name (and tooltip) of the button that puts back a changed field's saved value. */
  revert: (label: string) => string;
}

export const DEFAULT_FORM_FIELD_MESSAGES: FdFormFieldMessages = {
  yes: 'Yes',
  no: 'No',
  list: (labels) => labels.join(', '),
  revert: (label) => `Revert ${label}`
};

// The two types whose value is a list of option values (`string[]`).
export function isListType(type: FdFormFieldType | undefined): boolean {
  return type === 'checkboxes' || type === 'multiselect';
}

export function toList(value: unknown): string[] {
  return Array.isArray(value) ? value.map(String) : [];
}

// A checkbox/switch value that came from serialized data (e.g. Salesforce,
// which sends booleans as the strings "true"/"false") would read as checked
// under plain `!!value`, since any non-empty string is truthy -- so those two
// strings are parsed explicitly and everything else falls back to JS
// truthiness.
export function toBoolean(value: unknown): boolean {
  if (typeof value === 'string') return value.toLowerCase() === 'true';
  return !!value;
}

/**
 * One field: its label, its control, its help text and its error -- or, in
 * `read` mode, the label and the value as text. It owns no state: the value
 * and the error come in, and a single `change` (every edit, keystrokes
 * included), `blur`, `submit` (Enter in a text input) and `revert` (the
 * Revert button of a `changed` field) go out. fandry-form is a list of
 * these; use one on its own, or extend fandry/formState, when a screen needs
 * a field the form doesn't render the way you want.
 */
export default class FormField extends Base {
  @api field: FdFormField | null = null;
  @api value: unknown = '';
  /** The message to show. An empty string means the field is fine. */
  @api error = '';
  /** `edit` shows the control; `read` shows the value as text. */
  @api mode: 'read' | 'edit' = 'edit';
  @api disabled = false;
  /**
   * The value differs from the saved one: the field is marked (the `changed`
   * state of its `base` part) and offers a Revert button. Whoever owns the
   * saved value decides; the field has nothing to compare against.
   */
  @api changed = false;

  /** Replaces any of DEFAULT_FORM_FIELD_MESSAGES, e.g. to translate them. */
  @api messages: Partial<FdFormFieldMessages> = {};

  @api
  focus() {
    // A group is not focusable itself: its first box is.
    (this.template.querySelector(this.isCheckboxes ? 'fandry-checkbox' : '.control') as HTMLElement | null)?.focus();
  }

  /*
    The browser's verdict on a control that has one (input, textarea,
    checkbox, switch): `required` and whatever `elementProps` sets (`pattern`,
    `maxLength`, ...). The others have no native rule to ask.
  */
  private get nativeControl():
    | (HTMLElement & { checkValidity(): boolean; reportValidity(): boolean; clearValidity(): void })
    | null {
    if (!(this.isInput || this.isTextarea || this.isCheckbox || this.isSwitch)) return null;
    return this.template.querySelector('.control');
  }

  /** Whether the control passes the browser's rules. Shows nothing. */
  @api
  checkValidity(): boolean {
    return this.nativeControl?.checkValidity() ?? true;
  }

  /** checkValidity(), and shows the control's own error now. */
  @api
  reportValidity(): boolean {
    return this.nativeControl?.reportValidity() ?? true;
  }

  /** Hides the control's own error until the field is next left or reported. */
  @api
  clearValidity() {
    this.nativeControl?.clearValidity();
  }

  get hasField(): boolean {
    return !!this.field;
  }

  private get text(): FdFormFieldMessages {
    return { ...DEFAULT_FORM_FIELD_MESSAGES, ...this.messages };
  }

  // Text that is only read has no edit to show or take back.
  get showChanged(): boolean {
    return this.changed && !this.isReadOnly;
  }

  get fieldClasses(): string {
    return this.showChanged ? 'field changed' : 'field';
  }

  get basePart(): string {
    return partList('base', { changed: this.showChanged });
  }

  // The button is only an icon, so its name is also its tooltip.
  get revertButtonProps(): Record<string, unknown> {
    const name = this.text.revert(this.field?.label ?? '');
    return { tabIndex: 0, ariaLabel: name, title: name };
  }

  private get type(): FdFormFieldType {
    return this.field?.type ?? 'text';
  }

  get isReadOnly(): boolean {
    return this.mode === 'read' || !!this.field?.readonly;
  }

  get isInput(): boolean {
    return INPUT_TYPES.includes(this.type);
  }

  get isTextarea(): boolean {
    return this.type === 'textarea';
  }

  get isSelect(): boolean {
    return this.type === 'select';
  }

  get isRadio(): boolean {
    return this.type === 'radio';
  }

  get isCheckboxes(): boolean {
    return this.type === 'checkboxes';
  }

  get isMultiSelect(): boolean {
    return this.type === 'multiselect';
  }

  get listValue(): string[] {
    return toList(this.value);
  }

  get checkboxOptions(): Array<FdFormOption & { checked: boolean }> {
    const chosen = this.listValue;
    return this.options.map((option) => ({ ...option, checked: chosen.includes(option.value) }));
  }

  // The group's error and help text are this field's own lines, in the same template.
  get groupDescribedBy(): string | null {
    return fieldDescribedBy(this.showOwnError, this.showOwnHelpText);
  }

  get requiredMark(): boolean {
    return !!this.field?.required;
  }

  get isCheckbox(): boolean {
    return this.type === 'checkbox';
  }

  get isSwitch(): boolean {
    return this.type === 'switch';
  }

  get inputType(): string {
    return this.type;
  }

  get stringValue(): string {
    return this.value == null ? '' : String(this.value);
  }

  get checked(): boolean {
    return toBoolean(this.value);
  }

  // fandry-radio-group takes `value` only for its Tab stop: which radio is
  // selected is each radio's own `checked`.
  get radioOptions(): Array<FdFormOption & { checked: boolean }> {
    return this.options.map((option) => ({ ...option, checked: option.value === this.stringValue }));
  }

  get options(): FdFormOption[] {
    return this.field?.options ?? [];
  }

  // The primitives that have a place for help text take it as a prop, so it
  // stays wired to the control; the rest have no such place.
  get showOwnHelpText(): boolean {
    return !!this.field?.helpText && (this.isRadio || this.isCheckboxes || this.isCheckbox || this.isSwitch);
  }

  get hasError(): boolean {
    return !!this.error;
  }

  // Likewise the error: a primitive with a place for it ties it to its
  // control and announces it, so only the rest get this field's own line.
  get showOwnError(): boolean {
    return this.hasError && (this.isRadio || this.isCheckboxes);
  }

  // `tabIndex` is what every native control needs to be in Safari's Tab
  // order (see the primitives), and it is lost as soon as elementProps is
  // replaced, so it is restated here. The consumer's props go in between,
  // so they can override either.
  get controlProps(): Record<string, unknown> {
    const props: Record<string, unknown> = {
      tabIndex: 0,
      // The browser takes whole numbers only unless told otherwise.
      ...(this.type === 'number' ? { step: 'any' } : {}),
      ...this.field?.elementProps,
      ariaInvalid: this.hasError ? 'true' : 'false'
    };
    if (this.field?.required && this.isSwitch) props.ariaRequired = 'true';
    return props;
  }

  get readText(): string {
    const text = this.readableValue();
    return text === '' ? EMPTY_TEXT : text;
  }

  private readableValue(): string {
    if (this.isCheckbox || this.isSwitch) {
      return this.checked ? this.text.yes : this.text.no;
    }
    if (isListType(this.type)) {
      return this.text.list(
        this.listValue.map((value) => this.options.find((option) => option.value === value)?.label ?? value)
      );
    }
    if (this.isSelect || this.isRadio) {
      return this.options.find((option) => option.value === this.stringValue)?.label ?? this.stringValue;
    }
    // A password is not something to read back out on screen.
    if (this.type === 'password') return this.stringValue ? '•'.repeat(8) : '';
    return this.stringValue;
  }

  handleControlChange(event: CustomEvent<unknown>) {
    // fandry-input's `input` and `change`, the radio group's `{ value }` and
    // the rest all become this one event.
    event.stopPropagation();
    const detail = event.detail;
    const value =
      detail !== null && typeof detail === 'object' && !Array.isArray(detail) ? (detail as { value: unknown }).value : detail;
    this.dispatchEvent(new CustomEvent('change', { detail: { value }, bubbles: true }));
  }

  // Each box reports its own state; the field's value is the list of those that are on, in option order.
  handleCheckboxChange(event: CustomEvent<boolean>) {
    event.stopPropagation();
    const option = (event.target as HTMLElement).dataset.value ?? '';
    const chosen = new Set(this.listValue);
    if (event.detail) {
      chosen.add(option);
    } else {
      chosen.delete(option);
    }
    const known = this.options.map((o) => o.value);
    // A saved value with no option stays: the user can't see it to keep it.
    const unknown = this.listValue.filter((v) => !known.includes(v));
    const value = [...unknown, ...known.filter((v) => chosen.has(v))];
    this.dispatchEvent(new CustomEvent('change', { detail: { value }, bubbles: true }));
  }

  handleKeydown(event: KeyboardEvent) {
    // Enter in a text input asks to submit, as it does in a native form. Not
    // in a textarea (a new line) or a select (its trigger uses Enter to open).
    // Checked here, inside the field's own tree, where the event's target is
    // still the input -- from the form's side it is just this field.
    if (event.key === 'Enter' && (event.target as HTMLElement).localName === 'fandry-input') {
      event.preventDefault();
      this.dispatchEvent(new CustomEvent('submit', { bubbles: true }));
    }
  }

  handleRevert() {
    /* The button is removed with the change, which would drop focus to the
       page, so focus goes to the control first. First, so that the `blur`
       this causes reaches the form before `revert` does: a reverted field
       is one the user hasn't touched. */
    this.focus();
    this.dispatchEvent(new CustomEvent('revert', { bubbles: true }));
  }

  handleFocusOut(event: FocusEvent) {
    // From one box of a list to the next is not leaving the field.
    const group = this.template.querySelector('.group');
    if (group?.contains(event.target as Node) && group.contains(event.relatedTarget as Node | null)) return;
    this.dispatchEvent(new CustomEvent('blur', { bubbles: true }));
  }
}
