import { LightningElement } from 'lwc';
import { toAnchor } from 'fandryui/docHeading';
import { COMPONENTS, CATEGORY_ORDER, PART_DESCRIPTIONS, STATE_DESCRIPTIONS, getComponentBySlug, getAdjacentComponents } from 'fandryui/componentsData';
import { componentHref } from 'fandryui/componentLinks';

import DemoBreadcrumb from 'fandryuidemos/demoBreadcrumb';
import DemoButtonLoading from 'fandryuidemos/demoButtonLoading';
import DemoAlertTheme from 'fandryuidemos/demoAlertTheme';
import DemoAvatarTheme from 'fandryuidemos/demoAvatarTheme';
import DemoBadgeTheme from 'fandryuidemos/demoBadgeTheme';
import DemoBreadcrumbTheme from 'fandryuidemos/demoBreadcrumbTheme';
import DemoButtonTheme from 'fandryuidemos/demoButtonTheme';
import DemoCardTheme from 'fandryuidemos/demoCardTheme';
import DemoCheckboxTheme from 'fandryuidemos/demoCheckboxTheme';
import DemoComboboxTheme from 'fandryuidemos/demoComboboxTheme';
import DemoCommandTheme from 'fandryuidemos/demoCommandTheme';
import DemoDialogTheme from 'fandryuidemos/demoDialogTheme';
import DemoDividerTheme from 'fandryuidemos/demoDividerTheme';
import DemoHeadingTheme from 'fandryuidemos/demoHeadingTheme';
import DemoIconTheme from 'fandryuidemos/demoIconTheme';
import DemoInputTheme from 'fandryuidemos/demoInputTheme';
import DemoInputError from 'fandryuidemos/demoInputError';
import DemoInputValidation from 'fandryuidemos/demoInputValidation';
import DemoLabelTheme from 'fandryuidemos/demoLabelTheme';
import DemoLinkTheme from 'fandryuidemos/demoLinkTheme';
import DemoLookupTheme from 'fandryuidemos/demoLookupTheme';
import DemoMenuTheme from 'fandryuidemos/demoMenuTheme';
import DemoPaginationTheme from 'fandryuidemos/demoPaginationTheme';
import DemoPopoverTheme from 'fandryuidemos/demoPopoverTheme';
import DemoProgressTheme from 'fandryuidemos/demoProgressTheme';
import DemoRadioTheme from 'fandryuidemos/demoRadioTheme';
import DemoSelectTheme from 'fandryuidemos/demoSelectTheme';
import DemoSidebarTheme from 'fandryuidemos/demoSidebarTheme';
import DemoSkeletonTheme from 'fandryuidemos/demoSkeletonTheme';
import DemoSpinnerTheme from 'fandryuidemos/demoSpinnerTheme';
import DemoLoadingOverlayTheme from 'fandryuidemos/demoLoadingOverlayTheme';
import DemoSwitchTheme from 'fandryuidemos/demoSwitchTheme';
import DemoTableTheme from 'fandryuidemos/demoTableTheme';
import DemoTextTheme from 'fandryuidemos/demoTextTheme';
import DemoTextareaTheme from 'fandryuidemos/demoTextareaTheme';
import DemoToastTheme from 'fandryuidemos/demoToastTheme';
import DemoTooltipTheme from 'fandryuidemos/demoTooltipTheme';
import DemoBreadcrumbItem from 'fandryuidemos/demoBreadcrumbItem';
import DemoCard from 'fandryuidemos/demoCard';
import DemoDivider from 'fandryuidemos/demoDivider';
import DemoPagination from 'fandryuidemos/demoPagination';
import DemoPaginationPages from 'fandryuidemos/demoPaginationPages';
import DemoSidebar from 'fandryuidemos/demoSidebar';
import DemoSidebarItem from 'fandryuidemos/demoSidebarItem';
import DemoHeading from 'fandryuidemos/demoHeading';
import DemoIcon from 'fandryuidemos/demoIcon';
import DemoLabel from 'fandryuidemos/demoLabel';
import DemoText from 'fandryuidemos/demoText';
import DemoButton from 'fandryuidemos/demoButton';
import DemoCheckbox from 'fandryuidemos/demoCheckbox';
import DemoCombobox from 'fandryuidemos/demoCombobox';
import DemoComboboxCustom from 'fandryuidemos/demoComboboxCustom';
import DemoSelectCustom from 'fandryuidemos/demoSelectCustom';
import DemoSelectLong from 'fandryuidemos/demoSelectLong';
import DemoSelectSizes from 'fandryuidemos/demoSelectSizes';
import DemoCommandCustom from 'fandryuidemos/demoCommandCustom';
import CustomSearch from 'fandryuidemos/customSearch';
import DemoCommand from 'fandryuidemos/demoCommand';
import DemoInput from 'fandryuidemos/demoInput';
import DemoLink from 'fandryuidemos/demoLink';
import DemoLookup from 'fandryuidemos/demoLookup';
import DemoLookupMultiple from 'fandryuidemos/demoLookupMultiple';
import DemoLookupValue from 'fandryuidemos/demoLookupValue';
import DemoRadio from 'fandryuidemos/demoRadio';
import DemoRadioGroup from 'fandryuidemos/demoRadioGroup';
import DemoCheckboxList from 'fandryuidemos/demoCheckboxList';
import DemoButtonGroup from 'fandryuidemos/demoButtonGroup';
import DemoButtonGroupTheme from 'fandryuidemos/demoButtonGroupTheme';
import DemoToggleGroup from 'fandryuidemos/demoToggleGroup';
import DemoToggleButton from 'fandryuidemos/demoToggleButton';
import DemoToggleButtonTheme from 'fandryuidemos/demoToggleButtonTheme';
import DemoToggleGroupTheme from 'fandryuidemos/demoToggleGroupTheme';
import DemoTabsTheme from 'fandryuidemos/demoTabsTheme';
import DemoTabs from 'fandryuidemos/demoTabs';
import DemoTab from 'fandryuidemos/demoTab';
import DemoTabPanel from 'fandryuidemos/demoTabPanel';
import DemoSelect from 'fandryuidemos/demoSelect';
import DemoMultiSelect from 'fandryuidemos/demoMultiSelect';
import DemoMultiSelectSlots from 'fandryuidemos/demoMultiSelectSlots';
import DemoMultiSelectTheme from 'fandryuidemos/demoMultiSelectTheme';
import DemoSwitch from 'fandryuidemos/demoSwitch';
import DemoTextarea from 'fandryuidemos/demoTextarea';
import DemoAlert from 'fandryuidemos/demoAlert';
import DemoBadge from 'fandryuidemos/demoBadge';
import DemoProgress from 'fandryuidemos/demoProgress';
import DemoSkeleton from 'fandryuidemos/demoSkeleton';
import DemoSpinner from 'fandryuidemos/demoSpinner';
import DemoLoadingOverlay from 'fandryuidemos/demoLoadingOverlay';
import DemoLoadingOverlayContained from 'fandryuidemos/demoLoadingOverlayContained';
import DemoLoadingOverlayCustom from 'fandryuidemos/demoLoadingOverlayCustom';
import DemoSpinnerLabel from 'fandryuidemos/demoSpinnerLabel';
import DemoToast from 'fandryuidemos/demoToast';
import DemoToastViewport from 'fandryuidemos/demoToastViewport';
import DemoTooltip from 'fandryuidemos/demoTooltip';
import DemoAvatar from 'fandryuidemos/demoAvatar';
import DemoDialog from 'fandryuidemos/demoDialog';
import DemoMenu from 'fandryuidemos/demoMenu';
import DemoMenuItem from 'fandryuidemos/demoMenuItem';
import DemoPopover from 'fandryuidemos/demoPopover';
import DemoTable from 'fandryuidemos/demoTable';

// Keyed by slug (see componentsData.ts) -- lwc:is needs the actual
// constructor reference, so every doc page's live demo is resolved through
// this single map rather than one route/page file per component.
const DEMO_COMPONENTS: Record<string, typeof LightningElement> = {
  breadcrumb: DemoBreadcrumb,
  'breadcrumb-item': DemoBreadcrumbItem,
  'button-group': DemoButtonGroup,
  'toggle-group': DemoToggleGroup,
  'toggle-button': DemoToggleButton,
  tabs: DemoTabs,
  tab: DemoTab,
  'tab-panel': DemoTabPanel,
  card: DemoCard,
  divider: DemoDivider,
  pagination: DemoPagination,
  'pagination-pages': DemoPaginationPages,
  sidebar: DemoSidebar,
  'sidebar-item': DemoSidebarItem,
  heading: DemoHeading,
  icon: DemoIcon,
  label: DemoLabel,
  text: DemoText,
  button: DemoButton,
  checkbox: DemoCheckbox,
  combobox: DemoCombobox,
  'combobox-custom': DemoComboboxCustom,
  'select-custom': DemoSelectCustom,
  'select-long': DemoSelectLong,
  'select-sizes': DemoSelectSizes,
  'command-custom': DemoCommandCustom,
  'search-custom': CustomSearch,
  command: DemoCommand,
  input: DemoInput,
  link: DemoLink,
  lookup: DemoLookup,
  'lookup-multiple': DemoLookupMultiple,
  'lookup-value': DemoLookupValue,
  radio: DemoRadio,
  'radio-group': DemoRadioGroup,
  select: DemoSelect,
  'multi-select': DemoMultiSelect,
  switch: DemoSwitch,
  textarea: DemoTextarea,
  alert: DemoAlert,
  badge: DemoBadge,
  progress: DemoProgress,
  skeleton: DemoSkeleton,
  spinner: DemoSpinner,
  'loading-overlay': DemoLoadingOverlay,
  'loading-overlay-contained': DemoLoadingOverlayContained,
  'loading-overlay-custom': DemoLoadingOverlayCustom,
  'spinner-label': DemoSpinnerLabel,
  toast: DemoToast,
  'toast-viewport': DemoToastViewport,
  tooltip: DemoTooltip,
  avatar: DemoAvatar,
  dialog: DemoDialog,
  menu: DemoMenu,
  'menu-item': DemoMenuItem,
  popover: DemoPopover,
  table: DemoTable,
  'button-loading': DemoButtonLoading,
  'alert-theme': DemoAlertTheme,
  'avatar-theme': DemoAvatarTheme,
  'badge-theme': DemoBadgeTheme,
  'breadcrumb-theme': DemoBreadcrumbTheme,
  'button-theme': DemoButtonTheme,
  'card-theme': DemoCardTheme,
  'checkbox-theme': DemoCheckboxTheme,
  'checkbox-list': DemoCheckboxList,
  'combobox-theme': DemoComboboxTheme,
  'command-theme': DemoCommandTheme,
  'dialog-theme': DemoDialogTheme,
  'divider-theme': DemoDividerTheme,
  'heading-theme': DemoHeadingTheme,
  'icon-theme': DemoIconTheme,
  'input-theme': DemoInputTheme,
  'input-error': DemoInputError,
  'input-validation': DemoInputValidation,
  'label-theme': DemoLabelTheme,
  'link-theme': DemoLinkTheme,
  'loading-overlay-theme': DemoLoadingOverlayTheme,
  'lookup-theme': DemoLookupTheme,
  'menu-theme': DemoMenuTheme,
  'pagination-theme': DemoPaginationTheme,
  'popover-theme': DemoPopoverTheme,
  'progress-theme': DemoProgressTheme,
  'radio-theme': DemoRadioTheme,
  'select-theme': DemoSelectTheme,
  'multi-select-theme': DemoMultiSelectTheme,
  'multi-select-slots': DemoMultiSelectSlots,
  'sidebar-theme': DemoSidebarTheme,
  'tabs-theme': DemoTabsTheme,
  'button-group-theme': DemoButtonGroupTheme,
  'toggle-button-theme': DemoToggleButtonTheme,
  'toggle-group-theme': DemoToggleGroupTheme,
  'skeleton-theme': DemoSkeletonTheme,
  'spinner-theme': DemoSpinnerTheme,
  'switch-theme': DemoSwitchTheme,
  'table-theme': DemoTableTheme,
  'text-theme': DemoTextTheme,
  'textarea-theme': DemoTextareaTheme,
  'toast-theme': DemoToastTheme,
  'tooltip-theme': DemoTooltipTheme
};

export default class ComponentDoc extends LightningElement {
  slug = '';

  connectedCallback() {
    // No client-side router in this project (see lwr.config.json's static
    // multi-route config) -- each component's page is its own real route,
    // so the browser's own URL is the one source of truth for which one
    // this instance should render.
    const match = window.location.pathname.match(/\/components\/([a-z-]+)\/?$/);
    this.slug = match ? match[1] : '';
  }

  get entry() {
    return getComponentBySlug(this.slug);
  }

  get demoComponent(): typeof LightningElement | undefined {
    return DEMO_COMPONENTS[this.slug];
  }

  // Extra example + code blocks (see ComponentExample) with each `demo` key
  // already resolved to its constructor, since lwc:is needs the reference.
  get extraExamples() {
    return (this.entry?.examples ?? []).map((example) => ({
      ...example,
      heading: `Example: ${example.title}`,
      anchor: toAnchor(example.title),
      demoComponent: DEMO_COMPONENTS[example.demo]
    }));
  }

  // Explanations shown in an info alert under the main code block (see
  // ComponentNote), with a key for each paragraph.
  get notes() {
    return (this.entry?.notes ?? []).map((note) => ({
      title: note.title,
      paragraphs: note.paragraphs.map((text, index) => ({ key: `${note.title}-${index}`, text }))
    }));
  }

  // Mirrors the section headings in the template, in order.
  get tocItems() {
    return [
      { anchor: 'example', text: 'Example' },
      ...(this.customizeDemo ? [{ anchor: 'customize', text: 'Custom colors and parts' }] : []),
      { anchor: 'props', text: 'Props' },
      ...(this.hasParts ? [{ anchor: 'parts', text: 'Parts' }] : []),
      { anchor: 'code', text: 'Code' },
      ...this.extraExamples.map((example) => ({ anchor: example.anchor, text: example.title }))
    ];
  }

  get hasProps(): boolean {
    return !!this.entry?.props?.length;
  }

  get parts(): Array<{ name: string; description: string }> {
    return (this.entry?.parts ?? []).map((name) => ({ name, description: PART_DESCRIPTIONS[name] ?? '' }));
  }

  get hasParts(): boolean {
    return this.parts.length > 0;
  }

  get states(): Array<{ name: string; description: string }> {
    return (this.entry?.states ?? []).map((name) => ({ name, description: STATE_DESCRIPTIONS[name] ?? '' }));
  }

  get hasStates(): boolean {
    return this.states.length > 0;
  }

  /* The themed demo sits right under the default one, so the two can be
     compared; its code goes in the Parts section, where the parts it uses
     are listed. */
  get customizeDemo(): typeof LightningElement | undefined {
    const demo = this.entry?.customize?.demo;
    return demo ? DEMO_COMPONENTS[demo] : undefined;
  }

  get customizeCode(): string {
    return this.entry?.customize?.code ?? '';
  }

  get sidebarGroups() {
    return CATEGORY_ORDER.map((category) => ({
      category,
      items: COMPONENTS.filter((component) => component.category === category).map((component) => ({
        slug: component.slug,
        name: component.name,
        href: componentHref(component.slug),
        active: component.slug === this.slug
      }))
    }));
  }

  get adjacent() {
    return getAdjacentComponents(this.slug);
  }

  get previousHref(): string {
    const previous = this.adjacent.previous;
    return previous ? componentHref(previous.slug) : '';
  }

  get previousLabel(): string {
    return this.adjacent.previous?.name ?? '';
  }

  get nextHref(): string {
    const next = this.adjacent.next;
    return next ? componentHref(next.slug) : '';
  }

  get nextLabel(): string {
    return this.adjacent.next?.name ?? '';
  }
}
