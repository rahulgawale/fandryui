import { api, track } from 'lwc';
import Base from 'fandry/base';
import type { FdFormField, FdFormFieldMessages } from 'fandry/formField';
import { DEFAULT_FORM_FIELD_MESSAGES } from 'fandry/formField';
import { toBoolean, toList, isListType } from 'fandry/formField';

export type FdFormValues = Record<string, unknown>;
export type FdFormMode = 'read' | 'edit';
export type FdFormErrors = Record<string, string | undefined>;

export interface FdFormRenderField {
  name: string;
  field: FdFormField;
  value: unknown;
  error: string;
  /** The user's value differs from the saved one. */
  changed: boolean;
}

/** Everything the form says; see `messages`. */
export interface FdFormMessages {
  required: (label: string) => string;
  /** Shown when a save is attempted with invalid fields. */
  invalid: string;
  noChanges: string;
  saved: string;
  saveFailed: (reason: string) => string;
  /** The reason when a failed save gives none. */
  unknownError: string;
  edit: string;
  save: string;
  cancel: string;
  /** The button that discards every edit and stays in edit mode. */
  reset: string;
  /** The name (and tooltip) of the button on a changed field that puts back its saved value. */
  revert: (label: string) => string;
  /** The Save button's text while saving. */
  saving: string;
  /** How a checkbox or switch reads in `read` mode. */
  yes: string;
  no: string;
  /** How a list of chosen labels reads in `read` mode ("Red, Blue"). */
  list: (labels: string[]) => string;
}

export const DEFAULT_FORM_MESSAGES: FdFormMessages = {
  required: (label) => `${label} is required.`,
  invalid: 'Fix the highlighted fields to continue.',
  noChanges: 'No changes to save.',
  saved: 'Saved.',
  saveFailed: (reason) => `Couldn't save: ${reason}`,
  unknownError: 'Something went wrong.',
  edit: 'Edit',
  save: 'Save',
  cancel: 'Cancel',
  reset: 'Reset',
  revert: DEFAULT_FORM_FIELD_MESSAGES.revert,
  saving: 'Saving…',
  yes: 'Yes',
  no: 'No',
  list: DEFAULT_FORM_FIELD_MESSAGES.list
};

export interface FdFormStatus {
  variant: 'info' | 'success' | 'danger';
  message: string;
}

// `CSS.escape` isn't universally available (missing in this project's jsdom
// test environment, and not something to trust on Salesforce either), and a
// double-quoted CSS attribute selector only needs its own quote and
// backslash escaped -- so that's done by hand instead of depending on it.
function escapeAttrValue(value: string): string {
  return value.replace(/[\\"]/g, (char) => `\\${char}`);
}

function sameList(a: string[], b: string[]): boolean {
  const left = new Set(a);
  const right = new Set(b);
  return left.size === right.size && [...left].every((value) => right.has(value));
}

/**
 * FdFormState is the behavior behind the form block, with no template of its
 * own: which fields exist, what the user has changed, when an error is shown,
 * the read/edit switch and the save workflow around a `saveValues` hook.
 * fandry-form is this class plus the ready-made markup; a consumer who wants
 * other markup extends this class and writes their own template, rendering
 * each of `renderFields` with fandry-form-field or with their own controls
 * (see FdDataTableState for the same seam in the data-table block). Mark
 * each field's element with `data-name` and the Edit action with
 * `data-action="edit"`, which is where focus goes when the form moves it.
 *
 * Data is controlled: this component never edits `values`. What the user
 * types is a draft over it, and a successful save is reported through `save`
 * for the consumer to put into the `values` it passes back in. A field is
 * `changed` while its draft differs from `values`; one field's draft is
 * dropped by its Revert button, all of them by reset().
 *
 * Validation, in the order it runs:
 *   1. per field: `required`, then the field's own `validate`
 *   2. once every field passes, the form-level `validate` hook (cross-field
 *      rules, or a check that needs the server)
 * An error is shown once its field has been left or a save was attempted, and
 * follows the value from then on.
 */
export default class FdFormState extends Base {
  @api fields: FdFormField[] = [];

  /** The saved values, `{ [field.name]: value }`. Keys with no field are passed through to `saveValues` untouched. */
  @api values: FdFormValues = {};

  /**
   * `edit` shows controls; `read` shows the values as text with an Edit
   * action. Set it to choose where the form starts (or to switch it from
   * outside); the form keeps it up to date as the user moves between the two
   * and reports each change through `modechange`.
   *
   * A form that was opened for reading goes back to `read` after Cancel or a
   * successful save. A form that starts in `edit` stays there: it has no
   * "before" to go back to.
   */
  @api mode: FdFormMode = 'edit';

  /**
   * `(values, changes) => Promise<values | void>` -- persist the form.
   * `values` is every value, with the user's edits applied; `changes` holds
   * only the fields that differ from `values` as passed in. Resolve to the
   * saved values (e.g. the server's response) or nothing; reject with an
   * Error to stay in edit mode and show `error.message` above the actions.
   * Without a hook the edit is accepted as it is. A form that was opened for
   * reading does not call it when nothing changed.
   */
  @api saveValues?: (values: FdFormValues, changes: FdFormValues) => Promise<FdFormValues | void>;

  /**
   * `(values) => errors | Promise<errors>` -- rules that span fields or need
   * the server. Return `{ [field.name]: message }`, or nothing when the
   * values are fine. Runs on save, after every field's own rules pass.
   */
  @api validate?: (values: FdFormValues) => FdFormErrors | void | Promise<FdFormErrors | void>;

  /** Replaces any of DEFAULT_FORM_MESSAGES, e.g. to translate them. */
  @api messages: Partial<FdFormMessages> = {};

  protected get text(): FdFormMessages {
    return { ...DEFAULT_FORM_MESSAGES, ...this.messages };
  }

  // Handed to each fandry-form-field.
  get fieldMessages(): FdFormFieldMessages {
    const { yes, no, list, revert } = this.text;
    return { yes, no, list, revert };
  }

  // What the user has typed, over `values`: so a `values` that changes while
  // the user is typing moves every field except the ones they edited.
  @track protected draft: FdFormValues = {};
  @track protected touched: Record<string, boolean> = {};
  @track protected serverErrors: Record<string, string> = {};
  @track protected submitAttempted = false;
  @track protected saving = false;
  @track protected status: FdFormStatus | null = null;

  private editedFromRead = false;
  // From the press of Save until `saving`: a second press is ignored then too.
  private startingSave = false;
  private focusPending: 'first' | 'invalid' | 'edit' | 'restore' | null = null;
  // What had focus in the form when a save started: the save disables it.
  private focusBeforeSave: HTMLElement | null = null;
  /* Safari doesn't focus a button when it's clicked, so after a click on
     Save or Cancel focus is still on the page. A click on the form's own
     button counts as focus in the form all the same. */
  private actionClicked = false;

  // ---- rendering model

  get isEditing(): boolean {
    return this.mode === 'edit';
  }

  get isReading(): boolean {
    return this.mode === 'read';
  }

  get hasStatus(): boolean {
    return this.status !== null;
  }

  // The button's name comes from its text; the spinner beside it is hidden.
  get saveLabel(): string {
    return this.saving ? this.text.saving : this.text.save;
  }

  /* aria-disabled, not disabled, while saving: disabling the Save button
     the user just pressed drops focus to the page, so a keyboard user loses
     their place and never hears the new label. save() ignores the clicks.
     tabIndex is fandry-button's own default, which elementProps replaces. */
  get saveButtonProps(): Record<string, unknown> {
    return { tabIndex: 0, ariaDisabled: this.saving ? 'true' : null };
  }

  /* aria-disabled for the same reason: Reset has nothing left to do the
     moment it is pressed, and the focus is on it. */
  get resetButtonProps(): Record<string, unknown> {
    return { tabIndex: 0, ariaDisabled: this.saving || !this.hasChanges ? 'true' : null };
  }

  get statusVariant(): string {
    return this.status?.variant ?? 'info';
  }

  get statusMessage(): string {
    return this.status?.message ?? '';
  }

  get renderFields(): FdFormRenderField[] {
    // Computed once per render rather than inside visibleError/fieldError:
    // every field with its own `validate` would otherwise rebuild this same
    // merged object from scratch, on every field, on every render.
    const values = this.isEditing ? this.currentValues() : null;
    return this.fields.map((field) => ({
      name: field.name,
      field,
      value: this.rawValue(field.name),
      error: values ? this.visibleError(field, values) : '',
      changed: this.isEditing && !field.readonly && this.isChanged(field)
    }));
  }

  private get editableFields(): FdFormField[] {
    return this.fields.filter((field) => !field.readonly);
  }

  // ---- values

  private rawValue(name: string): unknown {
    return name in this.draft ? this.draft[name] : this.values[name];
  }

  // What a field holds, in the shape it is saved in, so that `12` typed into a
  // number field is the number 12 and "nothing typed" is one thing.
  private toSavedShape(field: FdFormField, value: unknown): unknown {
    switch (field.type ?? 'text') {
      case 'checkbox':
      case 'switch':
        return toBoolean(value);
      case 'checkboxes':
      case 'multiselect':
        return toList(value);
      case 'number': {
        if (value === '' || value == null) return null;
        // A value that doesn't parse (e.g. dirty data like "N/A") is no more
        // a number than "nothing typed" is -- treated the same way so it
        // trips `required` instead of silently saving as NaN.
        const num = Number(value);
        return Number.isNaN(num) ? null : num;
      }
      default:
        return value == null ? '' : String(value);
    }
  }

  private isEmpty(field: FdFormField, value: unknown): boolean {
    const type = field.type ?? 'text';
    if (type === 'checkbox' || type === 'switch') return !value;
    if (isListType(type)) return (value as string[]).length === 0;
    return value === null || (typeof value === 'string' && value.trim() === '');
  }

  // `values` with the user's edits applied. Only the edited fields change
  // shape; everything else stays exactly as the consumer passed it.
  private currentValues(): FdFormValues {
    const merged: FdFormValues = { ...this.values };
    for (const field of this.fields) {
      if (field.name in this.draft) merged[field.name] = this.toSavedShape(field, this.draft[field.name]);
    }
    return merged;
  }

  // Compared in the saved shape, so typing a value back is not a change.
  private isChanged(field: FdFormField): boolean {
    if (!(field.name in this.draft)) return false;
    const draft = this.toSavedShape(field, this.draft[field.name]);
    const saved = this.toSavedShape(field, this.values[field.name]);
    // A list is the same list however its values were ordered or repeated.
    if (isListType(field.type)) return !sameList(draft as string[], saved as string[]);
    return draft !== saved;
  }

  get hasChanges(): boolean {
    return this.editableFields.some((field) => this.isChanged(field));
  }

  private changedValues(): FdFormValues {
    const changes: FdFormValues = {};
    for (const field of this.editableFields) {
      if (this.isChanged(field)) changes[field.name] = this.toSavedShape(field, this.draft[field.name]);
    }
    return changes;
  }

  // ---- validation

  // Skipped for an empty field that is not required: a blank optional email
  // is not an invalid one. `values` is the already-merged currentValues(),
  // passed in so callers that need it for several fields build it once.
  private fieldError(field: FdFormField, values: FdFormValues): string {
    const value = this.toSavedShape(field, this.rawValue(field.name));
    if (this.isEmpty(field, value)) return field.required ? this.requiredMessage(field) : '';
    return field.validate?.(value, values) || '';
  }

  private visibleError(field: FdFormField, values: FdFormValues): string {
    if (field.readonly || !(this.touched[field.name] || this.submitAttempted)) return '';
    return this.fieldError(field, values) || this.serverErrors[field.name] || '';
  }

  private fieldElement(
    field: FdFormField
  ): (HTMLElement & { checkValidity(): boolean; reportValidity(): boolean; clearValidity(): void }) | null {
    return this.template.querySelector(`fandry-form-field[data-name="${escapeAttrValue(field.name)}"]`);
  }

  /* The browser's rules on the controls that have them (`pattern`,
     `maxLength`, ... from a field's `elementProps`), on top of the form's
     own: a control the browser rejects is not valid just because the form
     has no message for it. */
  private firstInvalid(): FdFormField | undefined {
    const values = this.currentValues();
    return this.editableFields.find(
      (field) =>
        this.fieldError(field, values) || this.serverErrors[field.name] || this.fieldElement(field)?.checkValidity() === false
    );
  }

  private async runValidateHook(): Promise<Record<string, string>> {
    const result = this.validate ? await this.validate(this.currentValues()) : undefined;
    const errors: Record<string, string> = {};
    for (const field of this.editableFields) {
      const message = result?.[field.name];
      if (message) errors[field.name] = message;
    }
    return errors;
  }

  // ---- field events

  handleFieldChange(event: CustomEvent<{ value: unknown }>) {
    event.stopPropagation();
    const name = (event.currentTarget as HTMLElement).dataset.name;
    const field = this.fields.find((candidate) => candidate.name === name);
    if (!field) return;

    const value = event.detail.value;
    // fandry-input reports `input` and then `change` for the same edit.
    if (value === this.rawValue(field.name)) return;

    this.draft = { ...this.draft, [field.name]: value };
    // A server's verdict was about the old value.
    if (this.serverErrors[field.name]) {
      const { [field.name]: _stale, ...rest } = this.serverErrors;
      this.serverErrors = rest;
    }
    this.status = null;

    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { name: field.name, value: this.toSavedShape(field, value), values: this.currentValues() },
        bubbles: true
      })
    );
  }

  /* Back to the saved value, as if the field had never been edited: its
     error goes too. Reported as the `change` it is. */
  handleFieldRevert(event: Event) {
    event.stopPropagation();
    const name = (event.currentTarget as HTMLElement).dataset.name;
    const field = this.fields.find((candidate) => candidate.name === name);
    if (!field || !(field.name in this.draft) || this.saving) return;

    const without = <T>(record: Record<string, T>): Record<string, T> => {
      const { [field.name]: _dropped, ...rest } = record;
      return rest;
    };
    this.draft = without(this.draft);
    this.touched = without(this.touched);
    this.serverErrors = without(this.serverErrors);
    this.fieldElement(field)?.clearValidity();
    this.status = null;

    this.dispatchEvent(
      new CustomEvent('change', {
        detail: {
          name: field.name,
          value: this.toSavedShape(field, this.values[field.name]),
          values: this.currentValues()
        },
        bubbles: true
      })
    );
  }

  handleFieldBlur(event: Event) {
    event.stopPropagation();
    const name = (event.currentTarget as HTMLElement).dataset.name;
    if (name && !this.touched[name]) this.touched = { ...this.touched, [name]: true };
  }

  handleFieldSubmit(event: Event) {
    event.stopPropagation();
    void this.save();
  }

  // ---- actions

  @api
  edit() {
    if (this.isEditing || this.saving) return;
    this.editedFromRead = true;
    this.status = null;
    this.focusPending = 'first';
    this.setMode('edit');
  }

  @api
  cancel() {
    if (this.saving) return;
    this.clearDraft();
    this.status = null;
    this.dispatchEvent(new CustomEvent('cancel', { bubbles: true }));
    this.leaveEdit();
  }

  /** Discards every edit and stays in edit mode; cancel() also leaves it. */
  @api
  reset() {
    if (!this.isEditing || this.saving) return;
    this.clearDraft();
    this.status = null;
    this.dispatchEvent(new CustomEvent('reset', { bubbles: true }));
  }

  @api
  async save() {
    if (!this.isEditing || this.saving || this.startingSave) return;

    this.submitAttempted = true;
    this.status = null;
    this.focusBeforeSave = this.template.activeElement as HTMLElement | null;
    const hadFocus = this.hasFocus();

    // Values set in this same tick reach the controls in the next.
    this.startingSave = true;
    await Promise.resolve();
    this.startingSave = false;
    if (!this.isEditing) return;

    // The server's last verdict was about the last attempt; ask again.
    this.serverErrors = {};
    // Each control shows its own browser error; the form's messages are passed down.
    for (const field of this.editableFields) this.fieldElement(field)?.reportValidity();
    /* Asked before `saving` disables the controls: the browser never finds
       a disabled control invalid. */
    const valid = !this.firstInvalid();
    this.saving = true;
    try {
      if (valid) this.serverErrors = await this.runValidateHook();
      if (!valid || this.firstInvalid()) {
        this.focusPending = 'invalid';
        this.status = { variant: 'danger', message: this.invalidMessage() };
        return;
      }

      const changes = this.changedValues();
      // Nothing to send, but never a silent exit: the user pressed Save and
      // should hear what happened. (A form that starts in edit mode always
      // submits: it is creating something, and its defaults are the values.)
      if (this.editedFromRead && !Object.keys(changes).length) {
        this.status = { variant: 'info', message: this.noChangesMessage() };
        return;
      }

      const values = this.currentValues();
      const saved = this.saveValues ? await this.saveValues(values, changes) : undefined;
      const result = saved ?? values;

      this.clearDraft();
      this.dispatchEvent(new CustomEvent('save', { detail: { values: result, changes }, bubbles: true }));
      this.status = { variant: 'success', message: this.saveSuccessMessage() };
      this.leaveEdit(hadFocus);
    } catch (error) {
      this.status = { variant: 'danger', message: this.saveFailureMessage(error) };
    } finally {
      this.saving = false;
      if (!this.focusPending && this.focusBeforeSave) this.focusPending = 'restore';
    }
  }

  handleEdit() {
    this.edit();
  }

  handleCancel() {
    this.actionClicked = true;
    this.cancel();
    this.actionClicked = false;
  }

  handleReset() {
    this.reset();
  }

  handleSave() {
    // save() reads it before its first await.
    this.actionClicked = true;
    void this.save();
    this.actionClicked = false;
  }

  private hasFocus(): boolean {
    return this.actionClicked || this.template.activeElement !== null;
  }

  private clearDraft() {
    this.draft = {};
    this.touched = {};
    this.serverErrors = {};
    this.submitAttempted = false;
    for (const field of this.editableFields) this.fieldElement(field)?.clearValidity();
  }

  /* Read mode removes Save and Cancel, so focus on either would fall to the
     page; it goes to Edit instead. */
  private leaveEdit(hadFocus = this.hasFocus()) {
    if (!this.editedFromRead) return;
    this.editedFromRead = false;
    if (hadFocus) this.focusPending = 'edit';
    this.setMode('read');
  }

  private setMode(mode: FdFormMode) {
    this.mode = mode;
    this.dispatchEvent(new CustomEvent('modechange', { detail: { mode }, bubbles: true }));
  }

  /* The form's copy comes from `messages`; a subclass can still override
     these to reword one message with more context. */
  protected requiredMessage(field: FdFormField): string {
    return this.text.required(field.label);
  }

  protected invalidMessage(): string {
    return this.text.invalid;
  }

  protected noChangesMessage(): string {
    return this.text.noChanges;
  }

  protected saveSuccessMessage(): string {
    return this.text.saved;
  }

  protected saveFailureMessage(error: unknown): string {
    const reason = error instanceof Error && error.message ? error.message : this.text.unknownError;
    return this.text.saveFailed(reason);
  }

  // ---- lifecycle

  renderedCallback() {
    if (!this.focusPending) return;
    const focusBeforeSave = this.focusBeforeSave;
    this.focusBeforeSave = null;

    /* 'edit' and 'restore' put back focus the form took away (by removing
       or disabling what had it), so they only act while focus is lost:
       never when the user has moved it somewhere else meanwhile. */
    if (this.focusPending === 'edit' || this.focusPending === 'restore') {
      const target =
        this.focusPending === 'edit'
          ? (this.template.querySelector('[data-action="edit"]') as HTMLElement | null)
          : focusBeforeSave;
      this.focusPending = null;
      const lost = !document.activeElement || document.activeElement === document.body;
      if (lost && target?.isConnected) target.focus();
      return;
    }

    const wanted = this.focusPending === 'invalid' ? this.firstInvalid() : this.editableFields[0];
    this.focusPending = null;
    const host = wanted && this.template.querySelector(`fandry-form-field[data-name="${escapeAttrValue(wanted.name)}"]`);
    (host as HTMLElement | null)?.focus();
  }
}
