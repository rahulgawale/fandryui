import{registerTemplate as g,freezeTemplate as v,registerComponent as u,LightningElement as P,registerDecorators as w,parseFragment as k}from"/1/bundle/esm/l/en-US/bi/0/module/mi/lwc%2Fv%2F9_4_3/s/sha256-EL643D_kgu-DxtuHjBiYhZdySKDFEWjBscF0aGwGo5I/bundle_lwc.js";function _t(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;}main"+t+` {background: radial-gradient(
 circle at 15% 0%,
 hsl(var(--site-primary) / 0.12),
 transparent 55%
 ),
 radial-gradient(
 circle at 85% 10%,
 hsl(var(--site-accent) / 0.12),
 transparent 55%
 );}`}var we=[_t];function St(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;position: sticky;top: 0;z-index: 40;}"+(e?":host(.palette-open) {":r+".palette-open {")+"z-index: calc(var(--fd-z-overlay, 50) + 1);}.header"+t+" {background: color-mix(in srgb, var(--fd-color-background) 85%, transparent);backdrop-filter: blur(8px);border-bottom: 1px solid var(--fd-color-border);}.container"+t+" {max-width: 72rem;margin: 0 auto;padding: 0 var(--fd-space-6);height: 4rem;display: flex;align-items: center;gap: var(--fd-space-6);}.logo"+t+" {display: block;}.logo"+t+"::part(link) {display: flex;align-items: center;gap: var(--fd-space-2);font-weight: var(--fd-font-weight-bold);font-size: var(--fd-font-size-lg, 1.125rem);color: var(--fd-color-text);text-decoration: none;white-space: nowrap;}.logo-mark"+t+" {display: block;width: 2rem;height: 2rem;}.nav"+t+" {flex: 1;display: flex;align-items: center;gap: var(--fd-space-5);}.nav-link"+t+"::part(link) {color: hsl(var(--site-text-quiet));text-decoration: none;font-weight: var(--fd-font-weight-medium);}.nav-link::part(link):hover"+t+",.nav-link"+t+"::part(link current) {color: hsl(var(--site-primary));}.nav-link"+t+"::part(link current) {font-weight: var(--fd-font-weight-semibold);}.actions"+t+" {display: flex;align-items: center;gap: var(--fd-space-4);}@media (max-width: 40rem) {.container"+t+" {height: auto;flex-wrap: wrap;row-gap: var(--fd-space-3);padding: var(--fd-space-3) var(--fd-space-4);}.nav"+t+" {order: 3;flex-basis: 100%;flex-wrap: wrap;justify-content: center;gap: var(--fd-space-2) var(--fd-space-4);}}.shortcut"+t+" {margin-left: var(--fd-space-2);opacity: 0.7;font-size: var(--fd-font-size-xs);}"}var xe=[St];function zt(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: inline;}.link"+t+` {color: hsl(var(--_fd-primary));font-family: inherit;font-size: inherit;text-decoration: underline;text-underline-offset: var(--_fd-link-underline-offset);cursor: pointer;transition: color var(--_fd-duration-fast) ease,
 box-shadow var(--_fd-duration-fast) var(--_fd-ease-standard);}.link:hover`+t+" {filter: brightness(var(--_fd-hover-brightness));}.link:visited"+t+" {color: hsl(var(--_fd-link-visited));}.link--muted"+t+" {color: hsl(var(--_fd-text-muted));}.link--muted:hover"+t+" {color: hsl(var(--_fd-text));filter: none;}.tab-stop:focus-visible"+t+" {outline: none;}.tab-stop:focus-visible"+t+" .link"+t+",.link:focus-visible"+t+" {outline: none;border-radius: var(--_fd-radius-sm);box-shadow: var(--_fd-ring-control);}.link--disabled"+t+" {color: hsl(var(--_fd-text-muted));opacity: var(--_fd-disabled-opacity);cursor: not-allowed;text-decoration: none;pointer-events: none;}"}var _e=[zt];const Ct={"tab-stop":!0},Mt={key:2},Tt=[];function E(a,e,s,t){const{ti:r,gid:n,b:o,ncls:i,fid:l,s:d,h:c}=a,{_m0:f}=t;return[c("span",{classMap:Ct,attrs:{part:"base",role:"link",tabindex:r(e.tabStopIndex),"aria-labelledby":n("anchor"),"aria-disabled":e.ariaDisabled,"aria-current":e.ariaCurrent},key:0,on:f||(t._m0={keydown:o(e.handleKeydown),click:o(e.handleClick)})},[c("a",{className:i(e.classes),attrs:{id:n("anchor"),part:e.linkPart,href:l(e.computedHref),target:e.target,rel:e.computedRel,"aria-disabled":e.ariaDisabled,"aria-hidden":"true",tabindex:"-1"},props:{...e.resolvedElementProps},key:1},[d("",Mt,Tt,s)])])]}var Pt=g(E);E.slots=[""],E.stylesheets=[],E.stylesheetToken="lwc-38j32sll441",E.legacyStylesheetToken="fandry-link_link",_e&&E.stylesheets.push.apply(E.stylesheets,_e),v(E);var Et=void 0;function It(a,e,s){var t=a?"["+a+"-host]":"";return(e?":host {":t+" {")+`--_fd-primary: var(--fd-primary, var(--brand-primary, 226 90% 50%));--_fd-primary-foreground: var(--fd-primary-foreground, 0 0% 100%);--_fd-accent: var(--fd-accent, var(--brand-accent, 162 72% 42%));--_fd-accent-foreground: var(--fd-accent-foreground, 160 40% 12%);--_fd-info: var(--fd-info, var(--fd-accent, var(--brand-accent, 199 89% 36%)));--_fd-success: var(--fd-success, 142 71% 30%);--_fd-success-foreground: var(--fd-success-foreground, 0 0% 100%);--_fd-warning: var(--fd-warning, 38 92% 32%);--_fd-warning-foreground: var(--fd-warning-foreground, 0 0% 100%);--_fd-danger: var(--fd-danger, 0 72% 51%);--_fd-danger-foreground: var(--fd-danger-foreground, 0 0% 100%);--_fd-link-visited: var(--fd-link-visited, 252 56% 44%);--_fd-bg: var(--fd-bg, 0 0% 100%);--_fd-bg-muted: var(--fd-bg-muted, 220 14% 96%);--_fd-bg-hover: var(--fd-bg-hover, var(--_fd-bg-muted));--_fd-text: var(--fd-text, 222 47% 11%);--_fd-text-muted: var(--fd-text-muted, 220 9% 46%);--_fd-border: var(--fd-border, 220 13% 91%);--_fd-border-focus: var(--fd-border-focus, 222 89% 56%);--_fd-border-width: var(--fd-border-width, 1px);--_fd-border-width-md: var(--fd-border-width-md, 1.5px);--_fd-border-width-lg: var(--fd-border-width-lg, 3px);--_fd-surface-tint: var(--fd-surface-tint, 12%);--_fd-pulse-opacity: var(--fd-pulse-opacity, 0.5);--_fd-disabled-opacity: var(--fd-disabled-opacity, 0.5);--_fd-shadow-sm: var(--fd-shadow-sm, 0 2px 8px);--_fd-shadow-color-floating: var(--fd-shadow-color-floating, 0 0% 0% / 0.15);--_fd-shadow-color-modal: var(--fd-shadow-color-modal, 0 0% 0% / 0.25);--_fd-shadow-color-subtle: var(--fd-shadow-color-subtle, 0 0% 0% / 0.1);--_fd-hover-brightness: var(--fd-hover-brightness, 1.1);--_fd-z-overlay: var(--fd-z-overlay, 50);--_fd-z-overlay-contained: var(--fd-z-overlay-contained, 1);--_fd-backdrop: var(--fd-backdrop, 222 47% 11%);--_fd-backdrop-opacity: var(--fd-backdrop-opacity, 0.6);--_fd-control-height-sm: var(--fd-control-height-sm, 32px);--_fd-control-height-md: var(--fd-control-height-md, 36px);--_fd-control-height-lg: var(--fd-control-height-lg, 40px);--_fd-field-height: var(--fd-field-height, 2rem);--_fd-control-max-width-sm: var(--fd-control-max-width-sm, 16rem);--_fd-control-min-width-sm: var(--fd-control-min-width-sm, 8rem);--_fd-listbox-max-height: var(--fd-listbox-max-height, 16rem);--_fd-overlay-min-width-sm: var(--fd-overlay-min-width-sm, 10rem);--_fd-overlay-max-width-sm: var(--fd-overlay-max-width-sm, 16rem);--_fd-overlay-max-width-md: var(--fd-overlay-max-width-md, 32rem);--_fd-overlay-offset-top: var(--fd-overlay-offset-top, 15vh);--_fd-ring-color: var(--fd-ring-color, 222 89% 56%);--_fd-ring-width: var(--fd-ring-width, 2px);--_fd-ring-offset: var(--fd-ring-offset, 0px);--_fd-ring-halo-width: var(--fd-ring-halo-width, 3px);--_fd-ring-halo-blur: var(--fd-ring-halo-blur, 4px);--_fd-ring-halo-opacity: var(--fd-ring-halo-opacity, 0.3);--_fd-ring-field: var(--fd-ring-field, inset 0 0 0 var(--_fd-border-width) hsl(var(--_fd-ring-color)),
 0 0 var(--_fd-ring-halo-blur) var(--_fd-ring-halo-width)
 hsl(var(--_fd-ring-color) / var(--_fd-ring-halo-opacity))
 );--_fd-ring-control: var(--fd-ring-control, 0 0 0 var(--_fd-ring-width) hsl(var(--_fd-ring-color)),
 0 0 var(--_fd-ring-halo-blur) calc(var(--_fd-ring-width) + var(--_fd-ring-halo-width))
 hsl(var(--_fd-ring-color) / var(--_fd-ring-halo-opacity))
 );--_fd-radius-sm: var(--fd-radius-sm, 0.25rem);--_fd-radius-md: var(--fd-radius-md, 0.375rem);--_fd-radius-lg: var(--fd-radius-lg, 0.5rem);--_fd-radius-full: var(--fd-radius-full, 999px);--_fd-space-1: var(--fd-space-1, 0.25rem);--_fd-space-2: var(--fd-space-2, 0.5rem);--_fd-space-3: var(--fd-space-3, 0.75rem);--_fd-space-4: var(--fd-space-4, 1rem);--_fd-space-5: var(--fd-space-5, 1.25rem);--_fd-size-xs: var(--fd-size-xs, 0.75rem);--_fd-size-sm: var(--fd-size-sm, 1rem);--_fd-size-md: var(--fd-size-md, 1.5rem);--_fd-size-lg: var(--fd-size-lg, 2rem);--_fd-chevron-size: var(--fd-chevron-size, 0.4em);--_fd-switch-padding: var(--fd-switch-padding, 0.125rem);--_fd-switch-width: var(--fd-switch-width, calc(var(--_fd-size-sm) * 2 + 2 * var(--_fd-switch-padding)));--_fd-tooltip-arrow-size: var(--fd-tooltip-arrow-size, 0.625rem);--_fd-spinner-thickness: var(--fd-spinner-thickness, 0.125em);--_fd-sidebar-width: var(--fd-sidebar-width, 16rem);--_fd-toast-width: var(--fd-toast-width, 20rem);--_fd-form-column-min-width: var(--fd-form-column-min-width, 16rem);--_fd-media-columns: var(--fd-media-columns, 4);--_fd-media-gap: var(--fd-media-gap, var(--_fd-space-3));--_fd-media-min-width: var(--fd-media-min-width, 8rem);--_fd-media-aspect-ratio: var(--fd-media-aspect-ratio, 1 / 1);--_fd-media-fit: var(--fd-media-fit, cover);--_fd-link-underline-offset: var(--fd-link-underline-offset, 0.125em);--_fd-avatar-size-sm: var(--fd-avatar-size-sm, 1.5rem);--_fd-avatar-size-md: var(--fd-avatar-size-md, 2.25rem);--_fd-avatar-size-lg: var(--fd-avatar-size-lg, 3rem);--_fd-duration-fast: var(--fd-duration-fast, 120ms);--_fd-duration-normal: var(--fd-duration-normal, 200ms);--_fd-duration-slow: var(--fd-duration-slow, 320ms);--_fd-duration-spin: var(--fd-duration-spin, 0.6s);--_fd-duration-slowest: var(--fd-duration-slowest, 1.5s);--_fd-loading-overlay-delay: var(--fd-loading-overlay-delay, 150ms);--_fd-ease-standard: var(--fd-ease-standard, cubic-bezier(0.2, 0, 0, 1));--_fd-ease-emphasized: var(--fd-ease-emphasized, cubic-bezier(0.05, 0.7, 0.1, 1));--_fd-ease-in-out: var(--fd-ease-in-out, var(--_fd-ease-standard));--_fd-font-sans: var(--fd-font-sans, var(--font-body, "Inter"), ui-sans-serif, system-ui,
 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue",
 Arial, sans-serif);--_fd-font-mono: var(--fd-font-mono, var(--font-code, "Geist Mono"), ui-monospace,
 SFMono-Regular, Menlo, monospace);--_fd-font-size-xs: var(--fd-font-size-xs, 0.75rem);--_fd-font-size-sm: var(--fd-font-size-sm, 0.875rem);--_fd-font-size-md: var(--fd-font-size-md, 1rem);--_fd-font-size-lg: var(--fd-font-size-lg, 1.125rem);--_fd-font-size-xl: var(--fd-font-size-xl, 1.5rem);--_fd-font-size-2xl: var(--fd-font-size-2xl, 1.875rem);--_fd-font-size-3xl: var(--fd-font-size-3xl, 2.25rem);--_fd-line-height-normal: var(--fd-line-height-normal, 1.5);--_fd-line-height-tight: var(--fd-line-height-tight, 1.25);--_fd-font-weight-medium: var(--fd-font-weight-medium, 500);--_fd-font-weight-semibold: var(--fd-font-weight-semibold, 600);--_fd-font-weight-bold: var(--fd-font-weight-bold, 700);--_fd-font-heading: var(--fd-font-heading, var(--font-heading, "Sora"), var(--_fd-font-sans));--_fd-heading-weight: var(--fd-heading-weight, 600);--_fd-heading-letter-spacing: var(--fd-heading-letter-spacing, -0.01em);}@media (prefers-reduced-motion: reduce) {`+(e?":host {":t+" {")+"--_fd-duration-fast: 0ms;--_fd-duration-normal: 0ms;--_fd-duration-slow: 0ms;}}"}var At=[It];function $t(a,e,s){var t=a?"-"+a:"";return"@keyframes fd-fade-in"+t+" {from {opacity: 0;}}@keyframes fd-fade-out"+t+" {to {opacity: 0;}}@keyframes fd-fade-up-in"+t+" {from {opacity: 0;translate: 0 var(--_fd-space-2);}}@keyframes fd-fade-up-out"+t+" {to {opacity: 0;translate: 0 var(--_fd-space-2);}}@keyframes fd-fade-scale-in"+t+" {from {opacity: 0;scale: 0.96;}}@keyframes fd-fade-scale-out"+t+" {to {opacity: 0;scale: 0.96;}}@keyframes fd-slide-in"+t+" {from {opacity: 0;translate: var(--_fd-slide-x, 0) var(--_fd-slide-y, 0);}}@keyframes fd-pulse"+t+" {50% {opacity: var(--_fd-pulse-opacity);}}@keyframes fd-slide-out"+t+" {to {opacity: 0;translate: var(--_fd-slide-x, 0) var(--_fd-slide-y, 0);}}"}var Lt=[$t];function Dt(a,e,s){var t=a?"["+a+"]":"";return"*"+t+",*"+t+"::before,*"+t+"::after {box-sizing: border-box;}body"+t+" {font-family: var(--_fd-font-sans);color: hsl(var(--_fd-text));line-height: var(--_fd-line-height-normal);}p"+t+" {margin: 0 0 1em;}:focus-visible"+t+" {outline: var(--_fd-ring-width) solid hsl(var(--_fd-ring-color));outline-offset: var(--_fd-ring-offset);}[hidden]"+t+" {display: none !important;}button:disabled"+t+",input:disabled"+t+",textarea:disabled"+t+",select:disabled"+t+" {opacity: var(--_fd-disabled-opacity);cursor: not-allowed;}h1"+t+",h2"+t+",h3"+t+",h4"+t+",h5"+t+",h6"+t+" {font-family: var(--_fd-font-heading);font-weight: var(--_fd-heading-weight);letter-spacing: var(--_fd-heading-letter-spacing);}"}var Nt=[At,Lt,Dt];const Se=new WeakMap;function I(a,e,s,t,r="elementProps"){const n={},o=[];for(const[i,l]of Object.entries(e))s.includes(i)?o.push(i):n[i]=l;return o.length&&Se.get(a)!==e&&(Se.set(a,e),console.warn(`${t}: ${r} included ${o.map(i=>`"${i}"`).join(", ")}, which ${t} already controls via its own @api props -- ignored to avoid desyncing its state.`)),n}function de(a,e){a.key!=="Enter"||a.target!==a.currentTarget||e.querySelector("a")?.dispatchEvent(Ce(a))}function ze(a,e){const s=e.querySelector("a");!s||a.target!==a.currentTarget||(a.stopPropagation(),s.dispatchEvent(Ce(a)))}function Ce(a){return new MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0,view:window,ctrlKey:a.ctrlKey,shiftKey:a.shiftKey,altKey:a.altKey,metaKey:a.metaKey})}function ce(a,e){if(!!e)return Number(a.tabIndex)===-1?"-1":"0"}function pe(a){const{tabIndex:e,...s}=a;return s}class he extends P{activateAnchorOnEnter(e){de(e,this.template)}resolveTabStopIndex(e,s){return ce(e,s)}withoutTabIndex(e){return pe(e)}resolveElementProps(e,s,t,r="elementProps"){return I(this,e,s,t,r)}}he.stylesheets=[Nt],he.shadowSupportMode="native";const x=u(he,{tmpl:Et,sel:"fandry-base",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function T(a,e={}){return[a,...Object.keys(e).filter(s=>e[s])].join(" ")}const Rt=["href","target","rel","class","ariaDisabled"];class Me extends x{constructor(...e){super(...e);this.href="",this.target="_self",this.rel="",this.variant="default",this.disabled=!1,this.elementProps={}}get classes(){return["link",`link--${this.variant}`,this.disabled?"link--disabled":""].filter(Boolean).join(" ")}get computedHref(){return this.disabled?void 0:this.href}get computedRel(){return this.rel?this.rel:this.target==="_blank"?"noopener noreferrer":void 0}get ariaDisabled(){return this.disabled?"true":void 0}get tabStopIndex(){return ce(this.elementProps,!this.disabled)}handleKeydown(e){de(e,this.template)}handleClick(e){ze(e,this.template)}get resolvedElementProps(){return pe(I(this,this.elementProps,Rt,"fandry-link"))}get ariaCurrent(){const e=this.elementProps?.ariaCurrent;return e&&e!=="false"?String(e):void 0}get linkPart(){return T("link",{[this.variant||"default"]:!0,disabled:this.disabled,current:!!this.ariaCurrent})}}w(Me,{publicProps:{href:{config:0},target:{config:0},rel:{config:0},variant:{config:0},disabled:{config:0},elementProps:{config:0}}});const m=u(Me,{tmpl:Pt,sel:"fandry-link",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Vt(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: inline-block;}.button"+t+` {display: inline-flex;align-items: center;justify-content: center;gap: var(--_fd-space-2);font-family: inherit;font-weight: var(--_fd-font-weight-medium);line-height: 1;border-radius: var(--_fd-button-radius, var(--fd-button-radius, var(--_fd-radius-md)));border: var(--fd-button-border-width, var(--_fd-border-width)) solid transparent;cursor: pointer;-webkit-user-select: none;user-select: none;transition: background-color var(--_fd-duration-fast) ease,
 border-color var(--_fd-duration-fast) ease,
 box-shadow var(--_fd-duration-fast) var(--_fd-ease-standard), color var(--_fd-duration-fast) ease;background: hsl(var(--_fd-primary));color: hsl(var(--_fd-primary-foreground));--_fd-button-lift: 0 0 transparent;box-shadow: var(--_fd-button-lift);}.button--sm`+t+" {height: var(--_fd-control-height-sm);padding: 0 var(--fd-button-padding-x, var(--_fd-space-3));font-size: var(--_fd-font-size-sm);}.button--md"+t+" {height: var(--_fd-control-height-md);padding: 0 var(--fd-button-padding-x, var(--_fd-space-4));font-size: var(--_fd-font-size-sm);}.button--lg"+t+" {height: var(--_fd-control-height-lg);padding: 0 var(--_fd-space-5);font-size: var(--_fd-font-size-md);}.button--default"+t+" {background: hsl(var(--_fd-primary));color: hsl(var(--_fd-primary-foreground));}@media (hover: hover) {.button--default:hover:not(:disabled):not([aria-disabled='true'])"+t+" {filter: brightness(var(--_fd-hover-brightness));--_fd-button-lift: var(--_fd-shadow-sm) hsla(var(--_fd-primary) / 0.3);}}.button--secondary"+t+" {background: hsl(var(--_fd-bg));color: hsl(var(--_fd-text));border-color: hsl(var(--_fd-border));}@media (hover: hover) {.button--secondary:hover:not(:disabled):not([aria-disabled='true'])"+t+" {background: hsl(var(--_fd-bg-muted));--_fd-button-lift: var(--_fd-shadow-sm) hsl(var(--_fd-shadow-color-floating));}}.button--ghost"+t+" {background: transparent;color: hsl(var(--_fd-text));border-color: transparent;}@media (hover: hover) {.button--ghost:hover:not(:disabled):not([aria-disabled='true'])"+t+" {background: hsl(var(--_fd-bg-muted));--_fd-button-lift: var(--_fd-shadow-sm) hsl(var(--_fd-shadow-color-subtle));}}.button:focus-visible"+t+" {outline: var(--_fd-ring-width) solid transparent;box-shadow: var(--_fd-ring-control), var(--_fd-button-lift);}.button--default:focus-visible"+t+` {box-shadow: inset 0 0 0 var(--_fd-ring-width)
 color-mix(in srgb, hsl(var(--_fd-primary-foreground)) 75%, hsl(var(--_fd-primary))),
 var(--_fd-ring-control), var(--_fd-button-lift);}.button:disabled`+t+",.button[aria-disabled='true']"+t+" {opacity: var(--_fd-disabled-opacity);cursor: not-allowed;}.button:active:not(:disabled):not([aria-disabled='true'])"+t+" {transform: translateY(1px);--_fd-button-lift: 0 0 transparent;}"}var Te=[Vt];const Ft={key:1},Ot=[];function A(a,e,s,t){const{ncls:r,b:n,s:o,h:i}=a,{_m0:l}=t;return[i("button",{className:r(e.classes),attrs:{part:e.basePart,type:e.type,disabled:e.disabled?"":null},props:{...e.resolvedElementProps},key:0,on:l||(t._m0={click:n(e.handleClick)})},[o("",Ft,Ot,s)])]}var Bt=g(A);A.slots=[""],A.stylesheets=[],A.stylesheetToken="lwc-4ejlbgtq1p9",A.legacyStylesheetToken="fandry-button_button",Te&&A.stylesheets.push.apply(A.stylesheets,Te),v(A);const qt=["type","class","disabled"];class Pe extends x{constructor(...e){super(...e);this.variant="default",this.size="md",this.disabled=!1,this.type="button",this.elementProps={tabIndex:0}}get classes(){return["button",`button--${this.variant}`,`button--${this.size}`].join(" ")}get resolvedElementProps(){return I(this,this.elementProps,qt,"fandry-button")}focus(){this.template.querySelector(".button")?.focus()}get basePart(){return T("base",{[this.variant||"default"]:!0,disabled:this.disabled||this.isAriaDisabled})}get isAriaDisabled(){return String(this.elementProps?.ariaDisabled)==="true"}handleClick(e){this.isAriaDisabled&&(e.preventDefault(),e.stopImmediatePropagation())}}w(Pe,{publicProps:{variant:{config:0},size:{config:0},disabled:{config:0},type:{config:0},elementProps:{config:0}},publicMethods:["focus"]});const re=u(Pe,{tmpl:Bt,sel:"fandry-button",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Ht(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: inline-flex;}.icon"+t+" {display: inline-flex;align-items: center;justify-content: center;flex-shrink: 0;color: inherit;}.icon--sm"+t+" {width: var(--fd-icon-size, var(--_fd-size-sm));height: var(--fd-icon-size, var(--_fd-size-sm));}.icon--md"+t+" {width: var(--fd-icon-size, var(--_fd-size-md));height: var(--fd-icon-size, var(--_fd-size-md));}.icon--lg"+t+" {width: var(--fd-icon-size, var(--_fd-size-lg));height: var(--fd-icon-size, var(--_fd-size-lg));}"+t+"::slotted(svg),"+t+"::slotted(img) {width: 100%;height: 100%;}"+t+"::slotted(svg) {fill: currentColor;}"}var Ee=[Ht];const jt={key:1},Ut=[];function $(a,e,s,t){const{ncls:r,s:n,h:o}=a;return[o("span",{className:r(e.classes),attrs:{part:"base",role:e.role,"aria-hidden":e.ariaHidden,"aria-label":e.accessibleLabel},key:0},[n("",jt,Ut,s)])]}var Gt=g($);$.slots=[""],$.stylesheets=[],$.stylesheetToken="lwc-17qhee1uo3s",$.legacyStylesheetToken="fandry-icon_icon",Ee&&$.stylesheets.push.apply($.stylesheets,Ee),v($);class Ie extends x{constructor(...e){super(...e);this.size="md",this.label="",this.ariaLabel=""}get classes(){return["icon",`icon--${this.size}`].join(" ")}get isDecorative(){return!this.ariaLabel&&!this.label}get role(){return this.isDecorative?void 0:"img"}get ariaHidden(){return this.isDecorative?"true":void 0}get accessibleLabel(){return this.isDecorative?void 0:this.ariaLabel||this.label}}w(Ie,{publicProps:{size:{config:0},label:{config:0},ariaLabel:{config:0}}});const se=u(Ie,{tmpl:Gt,sel:"fandry-icon",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Kt(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: contents;}.backdrop"+t+" {position: fixed;inset: 0;z-index: var(--_fd-z-overlay);box-sizing: border-box;width: 100%;max-width: none;height: 100%;max-height: none;margin: 0;border: 0;color: inherit;}.backdrop"+t+"::backdrop {background: transparent;}.backdrop[open]"+t+",.backdrop--closing"+t+" {display: flex;align-items: flex-start;justify-content: center;padding: var(--_fd-overlay-offset-top) var(--_fd-space-4) var(--_fd-space-4);background: hsl(var(--_fd-backdrop) / var(--_fd-backdrop-opacity));animation: fd-fade-in var(--_fd-duration-normal) var(--_fd-ease-standard);}.backdrop--closing"+t+" {animation: fd-fade-out var(--_fd-duration-fast) var(--_fd-ease-standard) forwards;}.panel"+t+" {display: flex;flex-direction: column;width: 100%;max-width: var(--_fd-overlay-max-width-md);max-height: calc(100vh - var(--_fd-overlay-offset-top) - var(--_fd-space-4));overflow: hidden;background: hsl(var(--_fd-bg));border-radius: var(--_fd-radius-lg);box-shadow: var(--_fd-shadow-sm) hsl(var(--_fd-shadow-color-modal));animation: fd-fade-scale-in var(--_fd-duration-normal) var(--_fd-ease-emphasized);}.backdrop--closing"+t+" .panel"+t+" {animation: fd-fade-scale-out var(--_fd-duration-fast) var(--_fd-ease-standard) forwards;}.search"+t+" {flex-shrink: 0;border-bottom: var(--_fd-border-width) solid hsl(var(--_fd-border));}.input"+t+" {display: block;width: 100%;box-sizing: border-box;padding: var(--_fd-space-3) var(--_fd-space-4);font: inherit;font-size: var(--_fd-font-size-md);color: hsl(var(--_fd-text));background: transparent;border: none;}.input"+t+"::placeholder {color: hsl(var(--_fd-text-muted));}.input:focus"+t+" {outline: none;}.listbox"+t+" {flex: 1;min-height: 0;overflow-y: auto;padding: var(--_fd-space-2);}.option"+t+" {display: flex;align-items: baseline;gap: var(--_fd-space-3);padding: var(--_fd-space-2) var(--_fd-space-3);border-radius: var(--_fd-radius-sm);cursor: pointer;}.option--active"+t+" {background: hsl(var(--_fd-bg-hover));}.option--disabled"+t+" {opacity: var(--_fd-disabled-opacity);cursor: not-allowed;}.option-description"+t+" {margin-left: auto;font-size: var(--_fd-font-size-xs);color: hsl(var(--_fd-text-muted));}.group-label"+t+" {padding: var(--_fd-space-2) var(--_fd-space-3) var(--_fd-space-1);font-size: var(--_fd-font-size-xs);color: hsl(var(--_fd-text-muted));}.status"+t+" {flex-shrink: 0;}.count"+t+" {position: absolute;width: 1px;height: 1px;margin: -1px;padding: 0;border: 0;clip: rect(0 0 0 0);clip-path: inset(50%);overflow: hidden;white-space: nowrap;}.empty"+t+" {padding: var(--_fd-space-4);text-align: center;font-size: var(--_fd-font-size-sm);color: hsl(var(--_fd-text-muted));}"}var Ae=[Kt];const Wt=k`<div class="group-label${0}" part="group-label" aria-hidden="true"${2}>${"t1"}</div>`,Yt=k`<span class="option-label${0}" part="option-label"${2}>${"t1"}</span>`,Qt=k`<span class="option-description${0}" part="option-description"${2}>${"t1"}</span>`,Xt=k`<span class="count${0}"${2}>${"t1"}</span>`,Jt={panel:!0},Zt={part:"panel"},ea={classMap:{search:!0},attrs:{part:"search"},key:2},ta={input:!0},aa={listbox:!0},ra={group:!0},na={classMap:{status:!0},attrs:{role:"status"},key:14},sa={classMap:{empty:!0},attrs:{part:"empty"},key:17},oa={attrs:{name:"empty"},key:18};function L(a,e,s,t){const{ncls:r,b:n,gid:o,h:i,k:l,d,sp:c,st:f,dc:b,i:z,f:C,t:p,s:bt}=a,{_m0:gt,_m1:vt,_m2:kt,_m3:wt,_m4:xt}=t;return[e.isMounted?i("dialog",{className:r(e.backdropClasses),attrs:{part:"backdrop","aria-label":e.accessibleLabel,inert:e.backdropInert},key:0,on:gt||(t._m0={click:n(e.handleBackdropClick),cancel:n(e.handleCancel)})},[i("div",{classMap:Jt,attrs:Zt,key:1,on:vt||(t._m1={mousedown:n(e.handlePanelMouseDown)})},[i("div",ea,[i("input",{classMap:ta,attrs:{id:o("input"),part:"input",type:"text",autocomplete:"off",placeholder:e.placeholder,role:"combobox","aria-label":e.accessibleLabel,"aria-autocomplete":"list","aria-expanded":"true","aria-controls":o("listbox"),"aria-activedescendant":o(e.activeDescendant)},props:{value:e.query},key:3,on:kt||(t._m2={input:n(e.handleInput),keydown:n(e.handleInputKeydown)})})]),i("div",{classMap:aa,attrs:{id:o("listbox"),part:"listbox",role:"listbox","aria-label":e.accessibleLabel},key:4,on:wt||(t._m3={mousedown:n(e.handleListboxMouseDown)})},z(e.renderGroups,function(ae){return i("div",{classMap:ra,attrs:{part:"group",role:"group","aria-label":ae.label},key:l(5,ae.key)},C([ae.hasLabel?f(Wt,7,[c(1,null,d(ae.label))]):null,z(ae.options,function(_){return i("div",{className:r(_.classes),attrs:{id:o(_.id),part:_.part,role:"option","data-option-id":_.id,"aria-selected":_.ariaSelected,"aria-disabled":_.ariaDisabled},key:l(8,_.id),on:xt||(t._m4={click:n(e.handleOptionClick),mousemove:n(e.handleOptionMouseMove)})},[_.component?b(_.component,{props:{..._.resolvedComponentProps},key:9}):null,_.component?null:f(Yt,11,[c(1,null,d(_.label))]),_.component?null:_.hasDescription?f(Qt,13,[c(1,null,d(_.description))]):null])})]))})),i("div",na,[e.hasResults?f(Xt,16,[c(1,null,d(e.resultsText))]):null,e.hasResults?null:i("div",sa,[bt("empty",oa,[p("No results found")],s)])])])]):null]}var ia=g(L);L.slots=["empty"],L.stylesheets=[],L.stylesheetToken="lwc-4bgejodik1n",L.legacyStylesheetToken="fandry-command_command",Ae&&L.stylesheets.push.apply(L.stylesheets,Ae),v(L);var la=void 0;const da=/[\s\-_/.]/;function oe(a,e,s){const t=a.toLowerCase().indexOf(e);return t===-1?0:t===0?s*3:da.test(a[t-1])?s*2:s}function ca(a,e){let s=0;for(const t of e){const r=Math.max(oe(a.label,t,10),...(a.keywords??[]).map(n=>oe(n,t,6)),oe(a.description??"",t,3),oe(a.group??"",t,2));if(r===0)return-1;s+=r}return s}class $e extends x{constructor(...e){super(...e);this.query="",this.activeId=null,this.scrollActivePending=!1,this.entriesCache={source:null,query:"",entries:[]}}get source(){return[]}isSelected(e){return!1}isAriaSelected(e,s){return e}get resultCount(){return this.entries.length}commit(e){}filterItems(e,s){const t=s.toLowerCase().split(/\s+/).filter(Boolean);return t.length?e.map((r,n)=>({item:r,index:n,score:ca(r,t)})).filter(r=>r.score>=0).sort((r,n)=>n.score-r.score||r.index-n.index).map(r=>r.item):e}setQuery(e){this.query=e,this.activeId=null}get entries(){const e=this.source,s=this.query,t=this.entriesCache;if(t.source===e&&t.query===s)return t.entries;const r=this.buildEntries(e,s);return t.source=e,t.query=s,t.entries=r,r}buildEntries(e,s){const t=this.filterItems(e,s),r=t.filter(i=>!i.group),n=Array.from(new Set(t.filter(i=>i.group).map(i=>i.group)));return[...r,...n.flatMap(i=>t.filter(l=>l.group===i))].map((i,l)=>({id:`option-${l}`,item:i}))}get enabledEntries(){return this.entries.filter(e=>!e.item.disabled)}get resolvedActiveId(){const e=this.enabledEntries;return this.activeId&&e.some(s=>s.id===this.activeId)?this.activeId:e.length?e[0].id:null}get activeDescendant(){return this.resolvedActiveId}get hasResults(){return this.entries.length>0}get renderGroups(){const e=this.resolvedActiveId,s=[];for(const t of this.entries){const r=t.item.group??"";let n=s.find(o=>o.label===r);n||(n={key:`group-${s.length}`,label:r,hasLabel:!!r,options:[]},s.push(n)),n.options.push(this.decorate(t,e))}return s}decorate(e,s){const{item:t,id:r}=e,n=!!t.disabled,o=this.isSelected(t);return{id:r,value:t.value,label:t.label,description:t.description??"",hasDescription:!!t.description,disabled:n,ariaSelected:this.isAriaSelected(o,r===s)?"true":"false",ariaDisabled:n?"true":"false",component:t.component,resolvedComponentProps:t.componentProps??{},classes:["option",o?"option--selected":"",r===s?"option--active":"",n?"option--disabled":""].filter(Boolean).join(" "),part:T("option",{selected:o,active:r===s,disabled:n})}}activateSelected(){const e=this.enabledEntries.find(s=>this.isSelected(s.item));this.activeId=e?e.id:null,this.scrollActivePending=!!e}moveActive(e){const s=this.enabledEntries;if(!s.length)return;const r=(s.findIndex(n=>n.id===this.resolvedActiveId)+e+s.length)%s.length;this.activeId=s[r].id,this.scrollActivePending=!0}renderedCallback(){if(!this.scrollActivePending)return;this.scrollActivePending=!1;const e=this.template.querySelector(".option--active");typeof e?.scrollIntoView=="function"&&e.scrollIntoView({block:"nearest"})}handleInput(e){e.stopPropagation(),this.setQuery(e.target.value)}handleInputKeydown(e){switch(e.key){case"ArrowDown":e.preventDefault(),this.moveActive(1);break;case"ArrowUp":e.preventDefault(),this.moveActive(-1);break;case"Enter":{if(e.isComposing)break;e.preventDefault();const s=this.enabledEntries.find(t=>t.id===this.resolvedActiveId);s&&this.commit(s.item);break}}}handleListboxMouseDown(e){e.preventDefault()}handleOptionClick(e){const s=e.currentTarget.dataset.optionId,t=this.entries.find(r=>r.id===s);t&&!t.item.disabled&&this.commit(t.item)}handleOptionMouseMove(e){if(!e.movementX&&!e.movementY)return;const s=e.currentTarget.dataset.optionId;if(s===this.resolvedActiveId)return;const t=this.entries.find(r=>r.id===s);t&&!t.item.disabled&&(this.activeId=t.id)}}w($e,{track:{query:1,activeId:1},fields:["scrollActivePending","entriesCache"]});const pa=u($e,{tmpl:la,sel:"fandry-search-state",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function ha(a){return!a||typeof a.getAnimations!="function"?Promise.resolve():Promise.allSettled(a.getAnimations({subtree:!0}).map(e=>e.finished))}const fa={results:a=>a===1?"1 result":`${a} results`},ua=[];class Le extends pa{constructor(...e){super(...e);this.label="",this.ariaLabel="",this.placeholder="",this.items=[],this.messages={},this._open=!1,this.isMounted=!1,this.previouslyFocused=null,this.previousBodyOverflow=null,this.focusPending=!1,this.handleDocumentKeydown=s=>{this.open&&s.key==="Escape"&&this.close()}}get open(){return this._open}set open(e){const s=this._open;this._open=e,e&&(this.isMounted=!0),typeof document!="undefined"&&(!s&&e?(this.setQuery(""),this.previouslyFocused=this.findActiveElement(),this.lockBodyScroll(),this.focusPending=!0):s&&!e&&(this.unlockBodyScroll(),this.dialog?.close?.(),this.previouslyFocused?.focus(),this.previouslyFocused=null))}get source(){return this.items??ua}isAriaSelected(e,s){return s}get resultsText(){return{...fa,...this.messages}.results(this.resultCount)}commit(e){this.dispatchEvent(new CustomEvent("select",{detail:{value:e.value},bubbles:!0})),this.close()}connectedCallback(){typeof document!="undefined"&&document.addEventListener("keydown",this.handleDocumentKeydown)}disconnectedCallback(){document.removeEventListener("keydown",this.handleDocumentKeydown),this.open&&this.unlockBodyScroll()}get accessibleLabel(){return this.ariaLabel||this.label}get backdropClasses(){return this.open?"backdrop":"backdrop backdrop--closing"}get backdropInert(){return this.open?void 0:""}renderedCallback(){if(super.renderedCallback(),this.focusPending&&this.open&&(this.focusPending=!1,this.showModal(),this.template.querySelector(".input")?.focus()),!this.open&&this.isMounted){const e=this.template.querySelector(".backdrop");ha(e).then(()=>{this.open||(this.isMounted=!1)})}}get dialog(){return this.template.querySelector("dialog")}showModal(){const e=this.dialog;e&&!e.open&&typeof e.showModal=="function"&&e.showModal()}handleCancel(e){e.preventDefault(),this.close()}handleBackdropClick(e){e.target===e.currentTarget&&this.close()}handlePanelMouseDown(e){e.target.tagName!=="INPUT"&&e.preventDefault()}handleInputKeydown(e){if(e.key==="Tab"){e.preventDefault();return}super.handleInputKeydown(e)}close(){!this.open||(this.open=!1,this.dispatchEvent(new CustomEvent("toggle",{detail:!1,bubbles:!0})))}lockBodyScroll(){this.previousBodyOverflow=document.body.style.overflow,document.body.style.overflow="hidden"}unlockBodyScroll(){document.body.style.overflow=this.previousBodyOverflow??"",this.previousBodyOverflow=null}findActiveElement(){let e=document.activeElement;for(;e&&e.shadowRoot&&e.shadowRoot.activeElement;)e=e.shadowRoot.activeElement;return e}}w(Le,{publicProps:{label:{config:0},ariaLabel:{config:0},placeholder:{config:0},items:{config:0},messages:{config:0},open:{config:3}},publicMethods:["close"],track:{isMounted:1},fields:["_open","previouslyFocused","previousBodyOverflow","focusPending","handleDocumentKeydown"]});const ma=u(Le,{tmpl:ia,sel:"fandry-command",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0}),ya=k`<img class="logo-mark${0}" src="/assets/logo.png" alt width="32" height="32"${2}>`,ba=k`<span class="shortcut${0}"${2}>${"t1"}</span>`,ga=k`<svg viewBox="0 0 24 24" fill="currentColor"${3}><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"${3}/></svg>`,va={classMap:{header:!0},key:0},ka={classMap:{container:!0},key:1},wa={classMap:{logo:!0},props:{href:"/"},key:2},xa={classMap:{nav:!0},attrs:{"aria-label":"Primary"},key:5},_a={"nav-link":!0},Sa={classMap:{actions:!0},key:7},za={variant:"secondary",size:"sm"},Ca={props:{href:"https://github.com/rahulgawale/fandryui",target:"_blank",ariaLabel:"View source on GitHub"},key:11},Ma={props:{size:"sm",label:"GitHub"},key:12};function U(a,e,s,t){const{st:r,t:n,c:o,k:i,d:l,i:d,h:c,b:f,sp:b}=a,{_m0:z,_m1:C}=t;return[c("header",va,[c("div",ka,[o("fandry-link",m,wa,[r(ya,4),n("Fandry UI")]),c("nav",xa,d(e.navItems,function(p){return o("fandry-link",m,{classMap:_a,props:{href:p.href,elementProps:p.elementProps},key:i(6,p.href)},[n(l(p.label))])})),c("div",Sa,[o("fandry-button",re,{props:za,key:8,on:z||(t._m0={click:f(e.handlePaletteOpen)})},[n("Search "),r(ba,10,[b(1,null,l(e.shortcutHint))])]),o("fandry-link",m,Ca,[o("fandry-icon",se,Ma,[r(ga,14)])])])])]),o("fandry-command",ma,{props:{label:"Search components and pages",placeholder:"Search components and pages\u2026",items:e.paletteItems,open:e.paletteOpen},key:15,on:C||(t._m1={toggle:f(e.handlePaletteToggle),select:f(e.handlePaletteSelect)})})]}var Ta=g(U);U.stylesheets=[],U.stylesheetToken="lwc-2hoqs8gnsf6",U.legacyStylesheetToken="fandryui-siteHeader_siteHeader",xe&&U.stylesheets.push.apply(U.stylesheets,xe),v(U);const Pa=["Layout","Typography","Forms","Feedback","Overlays & Data","Salesforce"],Ea=[{slug:"breadcrumb",name:"Breadcrumb",tag:"fandry-breadcrumb",parts:["base","list"],customize:{title:"Custom colors and parts",demo:"breadcrumb-theme",code:`<!-- template -->
<div class="brand" onclick={handleNoopClick}>
  <fandry-breadcrumb>
    <fandry-breadcrumb-item href="#">Home</fandry-breadcrumb-item>
    <fandry-breadcrumb-item href="#">Shoes</fandry-breadcrumb-item>
    <fandry-breadcrumb-item current>Stride Runner</fandry-breadcrumb-item>
  </fandry-breadcrumb>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-text-muted: 160 15% 38%;
}

fandry-breadcrumb::part(list) {
  padding: 0.5rem 1rem;
  background: hsl(160 40% 96%);
  border-radius: 999px;
}

fandry-breadcrumb-item::part(separator) {
  color: hsl(160 84% 26%);
}

fandry-breadcrumb-item::part(link) {
  font-weight: 600;
  text-decoration: none;
}`},category:"Layout",description:"A navigation trail of ancestor pages \u2014 pair with fandry-breadcrumb-item for each crumb.",props:[{name:"aria-label",type:"string",default:"\u2014",description:'Names this nav landmark, e.g. "Folder path". Overrides messages.label.'},{name:"messages",type:"{ label }",default:"{}",description:'Replaces the default name ("Breadcrumb") for every instance, e.g. to translate it.'}],code:`<fandry-breadcrumb>
  <fandry-breadcrumb-item href="/">Home</fandry-breadcrumb-item>
  <fandry-breadcrumb-item href="/components">Components</fandry-breadcrumb-item>
  <fandry-breadcrumb-item current>Breadcrumb</fandry-breadcrumb-item>
</fandry-breadcrumb>`},{slug:"breadcrumb-item",name:"Breadcrumb Item",tag:"fandry-breadcrumb-item",parts:["base","separator","link"],states:["current"],customize:{title:"Custom colors and parts",demo:"breadcrumb-theme",code:`<!-- template -->
<div class="brand" onclick={handleNoopClick}>
  <fandry-breadcrumb>
    <fandry-breadcrumb-item href="#">Home</fandry-breadcrumb-item>
    <fandry-breadcrumb-item href="#">Shoes</fandry-breadcrumb-item>
    <fandry-breadcrumb-item current>Stride Runner</fandry-breadcrumb-item>
  </fandry-breadcrumb>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-text-muted: 160 15% 38%;
}

fandry-breadcrumb::part(list) {
  padding: 0.5rem 1rem;
  background: hsl(160 40% 96%);
  border-radius: 999px;
}

fandry-breadcrumb-item::part(separator) {
  color: hsl(160 84% 26%);
}

fandry-breadcrumb-item::part(link) {
  font-weight: 600;
  text-decoration: none;
}`},category:"Layout",description:"A single crumb inside fandry-breadcrumb, with a current-page state.",props:[{name:"href",type:"string",default:"''",description:"Link target \u2014 omitted (along with the current page) renders as plain text."},{name:"current",type:"boolean",default:"false",description:"Marks this as the current page (plain text, not a link, + aria-current)."}],code:'<fandry-breadcrumb-item href="/components">Components</fandry-breadcrumb-item>'},{slug:"card",name:"Card",tag:"fandry-card",parts:["base"],customize:{title:"Custom colors and parts",demo:"card-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-card class="promo">
    <fandry-heading level="4">Summer sale</fandry-heading>
    <fandry-text variant="muted">Up to 40% off trail gear, this week only.</fandry-text>
  </fandry-card>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-lg: 1.25rem;
  --fd-border: 160 30% 85%;
  --fd-text-muted: 160 15% 38%;
}

fandry-card::part(base) {
  padding: 1.5rem;
  box-shadow: 0 8px 24px hsl(160 40% 20% / 0.12);
}

/* One card only, gradient and all. */
.promo::part(base) {
  background: linear-gradient(135deg, hsl(160 60% 95%), hsl(45 90% 93%));
}`},category:"Layout",description:"A bordered, padded surface for grouping related content.",props:[],code:`<fandry-card>
  <fandry-heading level="3">Pro Plan</fandry-heading>
  <fandry-text variant="muted">Everything in Free, plus priority support.</fandry-text>
</fandry-card>`},{slug:"divider",name:"Divider",tag:"fandry-divider",parts:["base"],customize:{title:"Custom colors and parts",demo:"divider-theme",code:`<!-- template -->
<div class="brand stack narrow">
  <fandry-text>Free shipping over $50</fandry-text>
  <fandry-divider></fandry-divider>
  <fandry-text>30-day returns</fandry-text>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-border: 160 84% 26%;
  --fd-border-width: 3px;
}

fandry-divider::part(base) {
  border-radius: 999px;
  opacity: 0.35;
}`},category:"Layout",description:"A horizontal or vertical rule for separating content.",props:[{name:"orientation",type:"'horizontal' | 'vertical'",default:"'horizontal'",description:"Rule direction."}],code:`<fandry-divider></fandry-divider>
<fandry-divider orientation="vertical"></fandry-divider>`},{slug:"pagination",name:"Pagination",tag:"fandry-pagination",parts:["base","link","previous","eyebrow","title","next","status","button"],states:["disabled"],customize:{title:"Custom colors and parts",demo:"pagination-theme",code:`<!-- template -->
<div class="brand stack">
  <fandry-pagination
    previous-href="#"
    previous-label="Sizing guide"
    next-href="#"
    next-label="Care instructions"
    onclick={handleNoopClick}
  ></fandry-pagination>
  <fandry-pagination page-index={pageIndex} page-count="5" onchange={handlePageChange}></fandry-pagination>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-radius-lg: 1rem;
  --fd-radius-md: 999px;
  --fd-border: 160 30% 85%;
}

fandry-pagination::part(link) {
  background: hsl(160 40% 97%);
}

fandry-pagination::part(eyebrow) {
  color: hsl(160 84% 26%);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

fandry-pagination::part(title) {
  font-weight: 700;
}

fandry-pagination::part(status) {
  font-weight: 600;
}`},category:"Layout",description:"Previous/next navigation between pages. Links between two adjacent pages, or Previous / Page N of M / Next buttons for paging a collection.",props:[{name:"previous-href",type:"string",default:"''",description:"Omit to hide the previous link (e.g. on the first page)."},{name:"previous-label",type:"string",default:"''",description:"Title of the previous page."},{name:"next-href",type:"string",default:"''",description:"Omit to hide the next link (e.g. on the last page)."},{name:"next-label",type:"string",default:"''",description:"Title of the next page."},{name:"page-index",type:"number",default:"undefined",description:"Zero-based current page. Setting it switches from links to Previous/Next buttons; listen for `change` (detail.pageIndex) and update it. Replace controls via the previous, status and next slots, or just the buttons' words via previous-text and next-text."},{name:"page-count",type:"number",default:"-1",description:"Total pages in page mode; -1 means unknown (Next stays enabled)."},{name:"aria-label",type:"string",default:"\u2014",description:'Names this nav landmark, e.g. "Results pages". Overrides messages.label.'},{name:"messages",type:"{ label, status(page, pageCount) }",default:"{}",description:`Replaces the default landmark name ("Pagination") and page mode's status line, e.g. to translate them. Link mode's "Previous" / "Next" lines are the previous-eyebrow and next-eyebrow slots.`}],code:`<fandry-pagination
  previous-href="/components/pagination"
  previous-label="Pagination"
  next-href="/components/sidebar"
  next-label="Sidebar"
></fandry-pagination>`,examples:[{title:"Page mode",demo:"pagination-pages",code:`<!-- template -->
<fandry-pagination
  page-index={pageIndex}
  page-count={pageCount}
  onchange={handlePageChange}
></fandry-pagination>

// component
pageIndex = 0;
pageCount = 5;

handlePageChange(event) {
  this.pageIndex = event.detail.pageIndex;
}`}]},{slug:"sidebar",name:"Sidebar",tag:"fandry-sidebar",parts:["base"],customize:{title:"Custom colors and parts",demo:"sidebar-theme",code:`<!-- template -->
<div class="brand narrow" onclick={handleNoopClick}>
  <fandry-sidebar aria-label="Shop">
    <fandry-sidebar-item href="#" active>Shoes</fandry-sidebar-item>
    <fandry-sidebar-item href="#">Bags</fandry-sidebar-item>
    <fandry-sidebar-item href="#">Home</fandry-sidebar-item>
  </fandry-sidebar>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-radius-md: 999px;
}

fandry-sidebar::part(base) {
  padding: 0.5rem;
  background: hsl(160 40% 97%);
  border-radius: 1rem;
}

fandry-sidebar-item::part(link) {
  font-weight: 600;
}`},category:"Layout",description:"A vertical navigation rail \u2014 pair with fandry-sidebar-item for links.",props:[{name:"aria-label",type:"string",default:"\u2014",description:'Names this nav landmark, e.g. "Components". Overrides messages.label.'},{name:"messages",type:"{ label }",default:"{}",description:'Replaces the default name ("Sidebar") for every instance, e.g. to translate it.'}],code:`<fandry-sidebar aria-label="Components">
  <fandry-sidebar-item href="/components/button" active>Button</fandry-sidebar-item>
  <fandry-sidebar-item href="/components/card">Card</fandry-sidebar-item>
</fandry-sidebar>`},{slug:"sidebar-item",name:"Sidebar Item",tag:"fandry-sidebar-item",parts:["base","link"],states:["current"],customize:{title:"Custom colors and parts",demo:"sidebar-theme",code:`<!-- template -->
<div class="brand narrow" onclick={handleNoopClick}>
  <fandry-sidebar aria-label="Shop">
    <fandry-sidebar-item href="#" active>Shoes</fandry-sidebar-item>
    <fandry-sidebar-item href="#">Bags</fandry-sidebar-item>
    <fandry-sidebar-item href="#">Home</fandry-sidebar-item>
  </fandry-sidebar>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-radius-md: 999px;
}

fandry-sidebar::part(base) {
  padding: 0.5rem;
  background: hsl(160 40% 97%);
  border-radius: 1rem;
}

fandry-sidebar-item::part(link) {
  font-weight: 600;
}`},category:"Layout",description:"A single navigation row for fandry-sidebar, with an active/current-page state.",props:[{name:"href",type:"string",default:"''",description:"Link target."},{name:"active",type:"boolean",default:"false",description:"Marks this as the current page (styling + aria-current)."}],code:'<fandry-sidebar-item href="/components/card" active>Card</fandry-sidebar-item>'},{slug:"tabs",name:"Tabs",tag:"fandry-tabs",parts:["base","list"],customize:{title:"Custom colors and parts",demo:"tabs-theme",code:`<!-- template -->
<div class="brand">
  <fandry-tabs value="account" aria-label="Settings">
    <fandry-tab slot="tab" value="account">Account</fandry-tab>
    <fandry-tab slot="tab" value="billing">Billing</fandry-tab>
    <fandry-tab slot="tab" value="team">Team</fandry-tab>
    <fandry-tab-panel value="account">
      <fandry-text>Update your name, email and password.</fandry-text>
    </fandry-tab-panel>
    <fandry-tab-panel value="billing">
      <fandry-text>Manage your plan and payment method.</fandry-text>
    </fandry-tab-panel>
    <fandry-tab-panel value="team">
      <fandry-text>Invite people to your workspace.</fandry-text>
    </fandry-tab-panel>
  </fandry-tabs>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
}

fandry-tabs::part(list) {
  gap: 0.5rem;
  box-shadow: none;
}

fandry-tab::part(base) {
  border-radius: 999px;
  border-bottom-color: transparent;
}

fandry-tab::part(base selected) {
  background: hsl(160 84% 26%);
  color: white;
}`},category:"Layout",description:"A set of tabs that switch between panels \u2014 pair with fandry-tab and fandry-tab-panel.",props:[{name:"value",type:"string",default:"''",description:"The `value` of the selected tab. Updates as the user picks a tab. Unset, or matching no tab, the first enabled tab is selected."},{name:"aria-label",type:"string",default:"\u2014",description:'Names the tab list, e.g. "Settings".'},{name:"change (event)",type:"CustomEvent<{ value }>",default:"\u2014",description:"Fires when the user picks a different tab, by click or keyboard; `event.detail.value` is that tab's `value`. Not fired when `value` is set from code or the tab is already selected."}],code:`<fandry-tabs value="account" aria-label="Settings" onchange={handleChange}>
  <fandry-tab slot="tab" value="account">Account</fandry-tab>
  <fandry-tab slot="tab" value="billing">Billing</fandry-tab>
  <fandry-tab-panel value="account">Account settings</fandry-tab-panel>
  <fandry-tab-panel value="billing">Billing settings</fandry-tab-panel>
</fandry-tabs>

handleChange(event) {
  this.selectedTab = event.detail.value;
}`,notes:[{title:"Tabs and panels are siblings",paragraphs:["Put each fandry-tab in the `tab` slot and each fandry-tab-panel in the default slot, as direct children (a wrapper element in between hides them from fandry-tabs), matched by `value`, which every tab and panel needs. They stay separate children so a panel can hold anything, and a tab can be restyled or replaced without touching the panels.","A focused tab is selected: the arrow keys, Home and End move between enabled tabs. Every panel stays in the page, hidden until its tab is selected. A tab and its panel are in different shadow roots, so they cannot point at each other with ids; set `aria-label` on a panel to name it. A panel is a Tab stop only when it has nothing focusable inside, so keyboard users can reach its content: a native control, or a component with its own `focus()`, in the page's own markup counts."]}]},{slug:"tab",name:"Tab",tag:"fandry-tab",parts:["base"],states:["selected","disabled"],customize:{title:"Custom colors and parts",demo:"tabs-theme",code:`<!-- template -->
<div class="brand">
  <fandry-tabs value="account" aria-label="Settings">
    <fandry-tab slot="tab" value="account">Account</fandry-tab>
    <fandry-tab slot="tab" value="billing">Billing</fandry-tab>
    <fandry-tab slot="tab" value="team">Team</fandry-tab>
    <fandry-tab-panel value="account">
      <fandry-text>Update your name, email and password.</fandry-text>
    </fandry-tab-panel>
    <fandry-tab-panel value="billing">
      <fandry-text>Manage your plan and payment method.</fandry-text>
    </fandry-tab-panel>
    <fandry-tab-panel value="team">
      <fandry-text>Invite people to your workspace.</fandry-text>
    </fandry-tab-panel>
  </fandry-tabs>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
}

fandry-tabs::part(list) {
  gap: 0.5rem;
  box-shadow: none;
}

fandry-tab::part(base) {
  border-radius: 999px;
  border-bottom-color: transparent;
}

fandry-tab::part(base selected) {
  background: hsl(160 84% 26%);
  color: white;
}`},category:"Layout",description:"A single tab inside fandry-tabs.",props:[{name:"value",type:"string",default:"''",description:"Required. Matches the `value` of one fandry-tab-panel, and is what fandry-tabs reports in `change`."},{name:"disabled",type:"boolean",default:"false",description:"Cannot be selected, and the arrow keys skip it."},{name:"selected",type:"boolean",default:"false",description:"Set by fandry-tabs from its `value`; read it, but set `value` on fandry-tabs to change the tab."}],code:'<fandry-tab slot="tab" value="billing">Billing</fandry-tab>'},{slug:"tab-panel",name:"Tab Panel",tag:"fandry-tab-panel",parts:["base"],customize:{title:"Custom colors and parts",demo:"tabs-theme",code:`<!-- template -->
<div class="brand">
  <fandry-tabs value="account" aria-label="Settings">
    <fandry-tab slot="tab" value="account">Account</fandry-tab>
    <fandry-tab slot="tab" value="billing">Billing</fandry-tab>
    <fandry-tab slot="tab" value="team">Team</fandry-tab>
    <fandry-tab-panel value="account">
      <fandry-text>Update your name, email and password.</fandry-text>
    </fandry-tab-panel>
    <fandry-tab-panel value="billing">
      <fandry-text>Manage your plan and payment method.</fandry-text>
    </fandry-tab-panel>
    <fandry-tab-panel value="team">
      <fandry-text>Invite people to your workspace.</fandry-text>
    </fandry-tab-panel>
  </fandry-tabs>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
}

fandry-tabs::part(list) {
  gap: 0.5rem;
  box-shadow: none;
}

fandry-tab::part(base) {
  border-radius: 999px;
  border-bottom-color: transparent;
}

fandry-tab::part(base selected) {
  background: hsl(160 84% 26%);
  color: white;
}`},category:"Layout",description:"The content shown for one fandry-tab.",props:[{name:"value",type:"string",default:"''",description:"Required. Matches the `value` of one fandry-tab. The panel is shown while that tab is selected."},{name:"aria-label",type:"string",default:"\u2014",description:"Names the panel, normally the same as its tab."},{name:"selected",type:"boolean",default:"false",description:"Set by fandry-tabs from its `value`; read it, but set `value` on fandry-tabs to change the tab."}],code:'<fandry-tab-panel value="billing">Billing settings</fandry-tab-panel>'},{slug:"heading",name:"Heading",tag:"fandry-heading",parts:["base"],customize:{title:"Custom colors and parts",demo:"heading-theme",code:`<!-- template -->
<div class="brand stack">
  <fandry-heading level="4" class="eyebrow">New arrivals</fandry-heading>
  <fandry-heading level="2">The summer collection</fandry-heading>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-font-heading: Georgia, "Times New Roman", serif;
  --fd-text: 160 40% 14%;
  --fd-heading-letter-spacing: -0.02em;
}

fandry-heading.eyebrow::part(base) {
  font-family: system-ui, sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: hsl(160 84% 26%);
}`},category:"Typography",description:"A semantically-leveled heading, sized off the shared type scale.",props:[{name:"level",type:"1 | 2 | 3 | 4 | 5 | 6",default:"2",description:"Heading level: renders the matching h1-h6."}],code:'<fandry-heading level="2">Section title</fandry-heading>'},{slug:"icon",name:"Icon",tag:"fandry-icon",parts:["base"],customize:{title:"Custom colors and parts",demo:"icon-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-icon size="md">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.9L22 9.3l-5.5 4.8L18 21l-6-3.6L6 21l1.5-6.9L2 9.3l7.1-.4z"></path>
    </svg>
  </fandry-icon>
  <fandry-icon size="md" class="large">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.9L22 9.3l-5.5 4.8L18 21l-6-3.6L6 21l1.5-6.9L2 9.3l7.1-.4z"></path>
    </svg>
  </fandry-icon>
</div>

/* css */
fandry-icon::part(base) {
  box-sizing: content-box;
  padding: 0.5rem;
  color: hsl(45 90% 45%);
  background: hsl(45 90% 94%);
  border-radius: 999px;
}

/* One icon only, at any size. */
.large::part(base) {
  width: 2.5rem;
  height: 2.5rem;
}`},category:"Typography",description:"A sizing/color frame around a slotted glyph \u2014 brings no icon set of its own.",props:[{name:"size",type:"'sm' | 'md' | 'lg'",default:"'md'",description:"Icon size."},{name:"label",type:"string",default:"''",description:"Set only when the icon is the sole content conveying meaning (icon-only button)."},{name:"aria-label",type:"string",default:"\u2014",description:"The same name, set the standard way. Wins over label."}],code:`<fandry-icon size="md" label="Favorite">
  <svg viewBox="0 0 24 24">...</svg>
</fandry-icon>`},{slug:"label",name:"Label",tag:"fandry-label",parts:["base","required"],customize:{title:"Custom colors and parts",demo:"label-theme",code:`<!-- template -->
<div class="brand stack narrow">
  <label for="theme-email"><fandry-label required>Email</fandry-label></label>
  <input id="theme-email" type="email" class="native-input" placeholder="you@brand.com" />
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-text: 160 40% 14%;
}

fandry-label::part(base) {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

fandry-label::part(required) {
  color: hsl(160 84% 26%);
}`},category:"Typography",description:"The text of a form label, with an optional required indicator. Put it inside your own `<label>`, or in the `label` slot of a field.",notes:[{title:"Why you write the <label> yourself",paragraphs:["A label finds its control by id, and the browser looks an id up inside one shadow root only. A `<label>` rendered inside `fandry-label` could never reach a control outside it: it would look right, give the control no name for a screen reader, and do nothing when clicked.","So you write the `<label>`, beside its control, and `fandry-label` goes inside it as the text. That is how web components work, not something particular to this library: each component is a tree of its own, so two elements that refer to each other have to be in the same one.","The fields (`fandry-input`, `fandry-textarea`, `fandry-select`, `fandry-combobox`, `fandry-lookup`) follow the same rule from the inside. Each renders its own `<label>` next to its own control, so they take the label as a prop or a slot and need no `fandry-label`."]}],props:[{name:"required",type:"boolean",default:"false",description:"Shows the required asterisk. It is only the mark: set `required` on your control as well. In a field's `label` slot the field shows it instead, from its own `required`."},{name:"html-for",type:"string",default:"\u2014",description:"Deprecated: it does nothing. The `for` goes on the `<label>` you wrap this in."}],code:`<!-- with your own control -->
<label for="username"><fandry-label required>Username</fandry-label></label>
<input id="username" />

<!-- in a field's label slot: it looks like the field's label, and the
     field shows the asterisk -->
<fandry-input required>
  <fandry-label slot="label">Username</fandry-label>
</fandry-input>`},{slug:"text",name:"Text",tag:"fandry-text",parts:["base"],states:["default","muted"],customize:{title:"Custom colors and parts",demo:"text-theme",code:`<!-- template -->
<div class="brand stack narrow">
  <fandry-text>Every pair is made to order in our Porto workshop.</fandry-text>
  <fandry-text variant="muted" size="sm">Ships in 5 to 7 days.</fandry-text>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-font-sans: Georgia, "Times New Roman", serif;
  --fd-text: 160 40% 14%;
  --fd-text-muted: 160 15% 38%;
}

fandry-text::part(base) {
  line-height: 1.7;
}`},category:"Typography",description:"Body text \u2014 pick the rendered tag and size independently.",props:[{name:"as",type:"'p' | 'span' | 'div'",default:"'p'",description:"The element rendered: a paragraph (p), a block (div) or inline text (span)."},{name:"size",type:"'xs' | 'sm' | 'md'",default:"'md'",description:"Font size."},{name:"variant",type:"'default' | 'muted'",default:"'default'",description:"Text color."}],code:'<fandry-text variant="muted" size="sm">Helper text</fandry-text>'},{slug:"button",name:"Button",tag:"fandry-button",examples:[{title:"A loading state, with a slot",demo:"button-loading",code:`<!-- template: the spinner is just slotted content -->
<fandry-button element-props={saveButtonProps} onclick={handleSave}>
  <template lwc:if={saving}>
    <fandry-spinner size="sm" aria-hidden="true"></fandry-spinner>
  </template>
  {saveLabel}
</fandry-button>

// js
saving = false;

// The text says what's happening; the spinner beside it is decoration.
get saveLabel() {
  return this.saving ? 'Saving\u2026' : 'Save';
}

// aria-disabled, not disabled: disabling the focused button would drop
// focus to the page. It keeps focus but ignores clicks, so handleSave
// can't run twice. tabIndex: 0 is fandry-button's own default.
get saveButtonProps() {
  return { tabIndex: 0, ariaDisabled: this.saving ? 'true' : null };
}

async handleSave() {
  this.saving = true;
  try {
    await this.save();
  } finally {
    this.saving = false;
  }
}

<!-- Need it on many screens? Wrap it once in your own small component that
     renders fandry-button like this: composition, nothing copied. -->`}],parts:["base"],states:["default","secondary","ghost","disabled"],customize:{title:"Custom colors and parts",demo:"button-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-button class="cta">Add to cart</fandry-button>
  <fandry-button variant="secondary">Save for later</fandry-button>
  <fandry-button variant="ghost">Share</fandry-button>
  <fandry-button class="rainbow">Launch sale</fandry-button>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-ring-color: 160 84% 36%;
  --fd-radius-md: 999px;
}

fandry-button::part(base) {
  font-weight: 700;
  letter-spacing: 0.02em;
}

fandry-button.cta::part(base) {
  padding-inline: 1.5rem;
}

/* The glow goes on the element, not the part: a box-shadow on the part
   would replace the button's focus ring. */
fandry-button.cta {
  filter: drop-shadow(0 6px 12px hsl(160 84% 26% / 0.35));
}

/* A variant is a state too: only secondary buttons. */
fandry-button::part(base secondary) {
  color: hsl(160 84% 26%);
  border-color: hsl(160 84% 26%);
}

/* Even a rainbow border is only CSS: two layers under the label, on the
   part's own ::before and ::after. No copy of the component needed. */
fandry-button.rainbow::part(base) {
  position: relative;
  isolation: isolate;
  border-color: transparent;
  background: transparent;
  color: hsl(160 40% 14%);
}

fandry-button.rainbow::part(base)::before,
fandry-button.rainbow::part(base)::after {
  content: '';
  position: absolute;
  border-radius: inherit;
}

fandry-button.rainbow::part(base)::before {
  inset: -1px;
  z-index: -2;
  background: conic-gradient(#ff4d4d, #ffb84d, #f5f54d, #4dff88, #4dd2ff, #7a4dff, #ff4de1, #ff4d4d);
  animation: rainbow-turn 4s linear infinite;
}

fandry-button.rainbow::part(base)::after {
  inset: 2px;
  z-index: -1;
  background: hsl(0 0% 100%);
}

@keyframes rainbow-turn {
  to {
    filter: hue-rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  fandry-button.rainbow::part(base)::before {
    animation: none;
  }
}`},category:"Forms",description:"A native button with `default`/`secondary`/`ghost` variants and three sizes.",props:[{name:"variant",type:"'default' | 'secondary' | 'ghost'",default:"'default'",description:"Visual style."},{name:"size",type:"'sm' | 'md' | 'lg'",default:"'md'",description:"Button size."},{name:"disabled",type:"boolean",default:"false",description:"Disables the button. A button that must keep focus (one that is saving) takes `element-props={ tabIndex: 0, ariaDisabled: 'true' }` instead: it looks the same, has the same `disabled` state, and its clicks are ignored."},{name:"type",type:"'button' | 'submit' | 'reset'",default:"'button'",description:"Native button type."}],code:'<fandry-button variant="secondary" size="lg">Save</fandry-button>'},{slug:"checkbox",name:"Checkbox",tag:"fandry-checkbox",parts:["base","control","indicator","label","error-text"],states:["checked","indeterminate","disabled","invalid"],customize:{title:"Custom colors and parts",demo:"checkbox-theme",code:`<!-- template -->
<div class="brand stack">
  <fandry-checkbox label="Gift wrap this order" checked></fandry-checkbox>
  <fandry-checkbox label="Email me about new arrivals"></fandry-checkbox>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-ring-color: 160 84% 36%;
  --fd-radius-sm: 0.375rem;
}

fandry-checkbox::part(control) {
  border-color: hsl(160 84% 26%);
}

fandry-checkbox::part(label) {
  font-weight: 600;
}

/* A state: only the checked box. A glow, as a filter: the box draws
   its focus ring with box-shadow. */
fandry-checkbox::part(control checked) {
  filter: drop-shadow(0 0 3px hsl(160 84% 26% / 0.45));
}`},category:"Forms",description:"A checkbox with a built-in label and indeterminate support.",props:[{name:"label",type:"string",default:"''",description:"Visible label."},{name:"checked",type:"boolean",default:"false",description:"Checked state."},{name:"indeterminate",type:"boolean",default:"false",description:"Visual mixed state (synced onto the native input imperatively)."},{name:"disabled",type:"boolean",default:"false",description:"Disables the checkbox."},{name:"required",type:"boolean",default:"false",description:"Must be checked. The browser's own rule, checked by the browser; the error shows when the box is left, then follows the value."},{name:"error-text",type:"string",default:"''",description:"An error shown under the checkbox, which makes it invalid. It wins over the browser's message. Also a slot."},{name:"messages",type:"{ valueMissing?: string }",default:"{}",description:"Your wording for the failed rule; otherwise the browser's own message."},{name:"validity \xB7 validationMessage \xB7 checkValidity() \xB7 reportValidity() \xB7 clearValidity()",type:"native API",default:"-",description:"As on `fandry-input`."},{name:"default slot",type:"slot",default:"the label prop",description:"Markup in place of the label. Shown even without the label prop."}],code:'<fandry-checkbox label="Accept terms" onchange={handleChange}></fandry-checkbox>',examples:[{title:"A checkbox list",demo:"checkbox-list",code:`<!-- template -->
<fieldset class="list">
  <legend>Toppings</legend>
  <template for:each={toppings} for:item="topping">
    <fandry-checkbox key={topping.value} label={topping.label}
      value={topping.value} checked={topping.checked}
      onchange={handleChange}></fandry-checkbox>
  </template>
</fieldset>

// component
handleChange(event) {
  const { value, checked } = event.target;
  this.toppings = this.toppings.map((t) =>
    t.value === value ? { ...t, checked } : t);
}

/* css */
.list { display: flex; flex-direction: column; gap: var(--fd-space-2); border: 0; padding: 0; }

// A list of checkboxes is not a component: each box is its own tab stop,
// so there is no focus or state to share. A native <fieldset> and <legend>
// name the group for assistive technology, and CSS lays it out. In a form,
// use the form block's \`checkboxes\` field type, which does this for you
// (and takes a required rule, help text and an error); fandry-multi-select
// folds the same options into a dropdown.`}]},{slug:"combobox",name:"Combobox",tag:"fandry-combobox",parts:["base","label","required","control","input","chevron","panel","listbox","group","group-label","option","option-label","option-description","empty","help-text","error-text"],states:["disabled","invalid","selected","active"],customize:{title:"Custom colors and parts",demo:"combobox-theme",code:`<!-- template -->
<div class="brand narrow">
  <fandry-combobox
    label="Category"
    placeholder="Search categories"
    options={options}
    value={value}
    onchange={handleChange}
  ></fandry-combobox>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-md: 0.75rem;
  --fd-border-focus: 160 84% 36%;
  --fd-ring-color: 160 84% 36%;
  --fd-bg-muted: 160 40% 94%;
}

fandry-combobox::part(control) {
  background: hsl(160 40% 98%);
  font-weight: 600;
}

fandry-combobox::part(group-label) {
  color: hsl(160 84% 26%);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

fandry-combobox::part(option-description) {
  font-style: italic;
}`},category:"Forms",description:"A searchable select \u2014 type to narrow the options, then pick one.",props:[{name:"label",type:"string",default:"''",description:"Visible label."},{name:"placeholder",type:"string",default:"''",description:"Shown when nothing is selected or typed."},{name:"help-text",type:"string",default:"''",description:"Helper text below the field."},{name:"error-text",type:"string",default:"''",description:"An error shown under the field: the field is invalid while it has one (`aria-invalid`, the `invalid` state), and a screen reader hears it when it appears and when the field is focused."},{name:"name",type:"string",default:"''",description:"Exposed as `data-name` on the input."},{name:"options",type:"{ label, value, description?, group?, keywords?, disabled? }[]",default:"[]",description:"The options. Search matches label, description, keywords and group; a prefix in the label ranks first."},{name:"value",type:"string",default:"''",description:"Selected value. Listen for `change` (detail is the new value)."},{name:"disabled",type:"boolean",default:"false",description:"Disables the field."},{name:"required",type:"boolean",default:"false",description:"Marks the field required (asterisk + aria-required)."},{name:"element-props",type:"Record<string, unknown>",default:"{}",description:"Spread onto the native input (e.g. `{ tabIndex: 2 }`); keys the component controls are ignored with a warning."},{name:"empty (slot)",type:"slot",default:"'No results'",description:"Replaces the message shown when nothing matches."},{name:"label \xB7 help-text \xB7 error-text (slots)",type:"slot",default:"the props",description:"Markup in place of the label, help text or error text. Shown even without the matching prop."}],code:`<fandry-combobox
  label="Framework"
  placeholder="Search frameworks"
  options={frameworkOptions}
  value={value}
  onchange={handleChange}
></fandry-combobox>`,examples:[{title:"Custom rows and empty state",demo:"combobox-custom",code:`<!-- template -->
<fandry-combobox label="Plan" options={planOptions}
  value={value} onchange={handleChange}>
  <span slot="empty">No plan matches.</span>
</fandry-combobox>

// component
import PlanRow from 'my/planRow'; // your LWC: @api icon, label, hint

planOptions = [
  {
    label: 'Free', value: 'free', component: PlanRow,
    componentProps: { icon: '\u{1F331}', label: 'Free' }
  },
  {
    label: 'Pro', value: 'pro', component: PlanRow,
    componentProps: { icon: '\u{1F48E}', label: 'Pro', hint: 'Popular' }
  }
];

// The component draws only the inside of the row; the row keeps its
// highlight, hover and click. Search still matches on \`label\`
// (and keywords/description), so give every item a real one.`},{title:"Build on the base class: own template, async search",demo:"search-custom",code:`<!-- template: your own markup, bound to the inherited handlers -->
<input role="combobox" aria-expanded="true"
  aria-controls="people"
  aria-activedescendant={activeDescendant}
  oninput={handleInput}
  onkeydown={handleInputKeydown} />
<ul id="people" role="listbox"
  onmousedown={handleListboxMouseDown}>
  <template for:each={renderGroups} for:item="group">
    <template for:each={group.options} for:item="option">
      <li key={option.id} id={option.id} class={option.classes}
        role="option" data-option-id={option.id}
        onclick={handleOptionClick}
        onmousemove={handleOptionMouseMove}>
        {option.label}
      </li>
    </template>
  </template>
</ul>

// component
import FdSearchState from 'fandry/searchState';

export default class PeopleSearch extends FdSearchState {
  results = [];

  // what to list
  protected get source() { return this.results; }
  // the server already filtered
  protected filterItems(items) { return items; }
  // what picking one does
  protected commit(item) { this.picked = item.label; }

  // start the search
  protected setQuery(value) {
    super.setQuery(value);
    fetchPeople(value).then((people) => (this.results = people));
  }
}

// Keep the input and the options in the same template: aria-activedescendant
// can't point across a shadow boundary.`}]},{slug:"input",name:"Input",tag:"fandry-input",examples:[{title:"Validation",demo:"input-validation",code:`<!-- template -->
<fandry-input label="Username" required min-length="3" pattern="[a-z0-9_]+"
  messages={messages} validate={noReserved}></fandry-input>

// component
// The browser decides what is valid (required, type, pattern, min-length,
// max-length, min, max, step) and words the message in the user's language.
// \`messages\` words a rule yourself, by ValidityState name:
messages = { valueMissing: 'Pick a username.', patternMismatch: 'Use a-z, 0-9 and _ only.' };

// \`validate\` is a rule the browser has no attribute for. Return the message,
// or nothing. It runs for a non-empty value, and shows up as customError.
noReserved(value) {
  return ['admin', 'root'].includes(value) ? 'That name is reserved.' : '';
}

// The error appears when the field is left, then follows the value. On
// submit, check every field and focus the first that fails:
handleSubmit() {
  const fields = [...this.template.querySelectorAll('fandry-input')];
  fields.filter((field) => !field.reportValidity())[0]?.focus();
}

// Also on the element: validity, validationMessage, checkValidity().
// A server's verdict is not a rule the browser can check: use error-text,
// which wins over the browser's message.`},{title:"An error",demo:"input-error",code:`<!-- template -->
<fandry-input label="Email" type="email" required
  help-text="We'll send the receipt here."
  error-text={emailError} value={email}
  oninput={handleInput} onchange={handleChange}></fandry-input>

// component
email = '';
emailError = '';

// Checked when the field is left: an error while still typing is noise.
handleChange(event) {
  this.email = event.detail;
  this.emailError = this.check(this.email);
}

// Once there is an error, it goes as soon as the value is right.
handleInput(event) {
  this.email = event.detail;
  if (this.emailError) this.emailError = this.check(this.email);
}

// A field is invalid while it has error text: there is no separate flag.
// The control gets aria-invalid and the error as its description, and a
// screen reader hears the error when it appears. Textarea, select,
// combobox and lookup take error-text the same way.
//
// Markup instead of a string goes in the slot:
//   <span slot="error-text">Taken. <a href="/login">Sign in?</a></span>

/* css: the field while it is invalid, and the message */
fandry-input::part(control invalid) { background: hsl(0 80% 98%); }
fandry-input::part(error-text) { font-weight: 600; }`}],parts:["base","label","control","prefix","input","suffix","help-text","error-text","required"],states:["sm","md","lg","disabled","invalid"],customize:{title:"Custom colors and parts",demo:"input-theme",code:`<!-- template -->
<div class="brand narrow">
  <fandry-input label="Email" type="email" placeholder="you@brand.com" required>
    <span slot="help-text">We'll send your receipt here. <a href="#privacy">How we use it</a></span>
  </fandry-input>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-md: 999px;
  --fd-border: 160 30% 80%;
  --fd-border-focus: 160 84% 36%;
  --fd-ring-color: 160 84% 36%;
}

fandry-input::part(control) {
  padding-inline: 1rem;
  background: hsl(160 40% 98%);
}

fandry-input::part(label) {
  font-weight: 700;
}

fandry-input::part(required) {
  color: hsl(160 84% 26%);
}

fandry-input::part(help-text) {
  font-style: italic;
}`},category:"Forms",description:"A text input with a label, help text, and prefix/suffix slots.",props:[{name:"label",type:"string",default:"''",description:"Visible label."},{name:"help-text",type:"string",default:"''",description:"Helper text below the field."},{name:"error-text",type:"string",default:"''",description:"An error shown under the field: the field is invalid while it has one (`aria-invalid`, the `invalid` state), and a screen reader hears it when it appears and when the field is focused."},{name:"type",type:"string",default:"'text'",description:"Native input type (email, password, ...)."},{name:"size",type:"'sm' | 'md' | 'lg'",default:"'md'",description:"Field size, also a state of the control part: `::part(control lg)`."},{name:"disabled",type:"boolean",default:"false",description:"Disables the field."},{name:"required \xB7 pattern \xB7 min-length \xB7 max-length \xB7 min \xB7 max \xB7 step",type:"native",default:"none",description:"The browser's own constraints, set on the native input and checked by the browser. The error shows when the field is left, then follows the value."},{name:"messages",type:"Partial<Record<ValidityState key, string>>",default:"{}",description:"Your wording for a failed rule (`valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`, `tooLong`, `rangeUnderflow`, `rangeOverflow`, `stepMismatch`, `badInput`). A rule with no entry shows the browser's own message."},{name:"validate",type:"(value) => string | void",default:"undefined",description:"A rule the browser has no attribute for. Return the error text, or nothing. Runs for a non-empty value; shows up as `customError`."},{name:"validity \xB7 validationMessage \xB7 checkValidity() \xB7 reportValidity() \xB7 clearValidity()",type:"native API",default:"-",description:"The native names. `reportValidity()` shows the error now and returns whether the field is valid; the page focuses the first one that fails. `clearValidity()` hides that error until the field is next left or reported, for a form that was reset. A number field takes whole numbers unless `step` says otherwise (`any` for decimals)."},{name:"label \xB7 help-text \xB7 error-text (slots)",type:"slot",default:"the props",description:"Markup in place of the label, help text or error text (a link, an icon). Shown even without the matching prop."}],code:'<fandry-input label="Email" type="email" placeholder="you@company.com"></fandry-input>'},{slug:"link",name:"Link",tag:"fandry-link",parts:["base","link"],states:["default","muted","disabled","current"],customize:{title:"Custom colors and parts",demo:"link-theme",code:`<!-- template -->
<div class="brand" onclick={handleNoopClick}>
  <fandry-text>
    Not the right size? See <fandry-link href="#">shipping and returns</fandry-link>.
  </fandry-text>
</div>

/* css */
fandry-link::part(link) {
  color: hsl(160 84% 26%);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 2px solid hsl(160 84% 26% / 0.3);
}

fandry-link::part(link):hover {
  border-bottom-color: currentColor;
}`},category:"Forms",description:"Anchor styling with default/muted variants and a disabled state.",props:[{name:"href",type:"string",default:"''",description:"Link target."},{name:"target",type:"'_self' | '_blank' | '_parent' | '_top'",default:"'_self'",description:"Native anchor target."},{name:"variant",type:"'default' | 'muted'",default:"'default'",description:"Visual style."},{name:"disabled",type:"boolean",default:"false",description:"Renders with no href, removing it from tab order."},{name:"element-props",type:"Record<string, unknown>",default:"{}",description:"Spread onto the native `<a>` (e.g. `{ title: 'Docs' }`). `{ ariaCurrent: 'page' }` marks a nav's current page for assistive tech and adds the `current` state."}],code:'<fandry-link href="https://github.com/rahulgawale/fandryui" target="_blank">GitHub</fandry-link>'},{slug:"radio",name:"Radio",tag:"fandry-radio",parts:["base","control","indicator","label"],states:["checked","disabled"],customize:{title:"Custom colors and parts",demo:"radio-theme",code:`<!-- template -->
<div class="brand">
  <fandry-radio-group name="theme-shipping" value="standard" label="Shipping">
    <fandry-radio name="theme-shipping" value="standard" label="Standard" checked></fandry-radio>
    <fandry-radio name="theme-shipping" value="express" label="Express"></fandry-radio>
    <fandry-radio name="theme-shipping" value="pickup" label="Pick up in store"></fandry-radio>
  </fandry-radio-group>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-ring-color: 160 84% 36%;
}

fandry-radio-group::part(label) {
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

fandry-radio-group::part(list) {
  flex-direction: row;
  flex-wrap: wrap;
  gap: 1.5rem;
}

fandry-radio::part(control) {
  border-color: hsl(160 84% 26%);
}

fandry-radio::part(label) {
  font-weight: 600;
}`},category:"Forms",description:"A single radio input \u2014 pair with fandry-radio-group for the roving-tabindex group.",props:[{name:"label",type:"string",default:"''",description:"Visible label."},{name:"name",type:"string",default:"''",description:"Radio group name (must match the group)."},{name:"value",type:"string",default:"''",description:"This option's value."},{name:"checked",type:"boolean",default:"false",description:"Checked state."},{name:"default slot",type:"slot",default:"the label prop",description:"Markup in place of the label. Shown even without the label prop."}],code:`<fandry-radio-group name="plan" value="pro" label="Choose a plan">
  <fandry-radio name="plan" value="free" label="Free"></fandry-radio>
  <fandry-radio name="plan" value="pro" label="Pro"></fandry-radio>
</fandry-radio-group>`},{slug:"radio-group",name:"Radio Group",tag:"fandry-radio-group",parts:["base","label","list"],customize:{title:"Custom colors and parts",demo:"radio-theme",code:`<!-- template -->
<div class="brand">
  <fandry-radio-group name="theme-shipping" value="standard" label="Shipping">
    <fandry-radio name="theme-shipping" value="standard" label="Standard" checked></fandry-radio>
    <fandry-radio name="theme-shipping" value="express" label="Express"></fandry-radio>
    <fandry-radio name="theme-shipping" value="pickup" label="Pick up in store"></fandry-radio>
  </fandry-radio-group>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-ring-color: 160 84% 36%;
}

fandry-radio-group::part(label) {
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

fandry-radio-group::part(list) {
  flex-direction: row;
  flex-wrap: wrap;
  gap: 1.5rem;
}

fandry-radio::part(control) {
  border-color: hsl(160 84% 26%);
}

fandry-radio::part(label) {
  font-weight: 600;
}`},category:"Forms",description:"A roving-tabindex container for a set of fandry-radio buttons.",props:[{name:"name",type:"string",default:"''",description:"Shared name for every radio in the group."},{name:"value",type:"string",default:"''",description:"Selected value."},{name:"label",type:"string",default:"''",description:"Group label (rendered as the fieldset legend equivalent)."},{name:"label (slot)",type:"slot",default:"the label prop",description:"Markup in place of the group label. Shown even without the label prop."}],code:`<fandry-radio-group name="plan" value="pro" label="Choose a plan">
  <fandry-radio name="plan" value="free" label="Free"></fandry-radio>
  <fandry-radio name="plan" value="pro" label="Pro"></fandry-radio>
  <fandry-radio name="plan" value="enterprise" label="Enterprise"></fandry-radio>
</fandry-radio-group>`},{slug:"select",name:"Select",tag:"fandry-select",parts:["base","label","required","control","value","chevron","listbox","option","group","group-label","help-text","error-text","panel"],states:["sm","md","lg","disabled","invalid","selected","active"],customize:{title:"Custom colors and parts",demo:"select-theme",code:`<!-- template -->
<div class="brand narrow">
  <fandry-select label="Size" placeholder="Choose a size" options={options} value="m"></fandry-select>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-md: 0.75rem;
  --fd-border-focus: 160 84% 36%;
  --fd-ring-color: 160 84% 36%;
  --fd-bg-muted: 160 40% 94%;
}

fandry-select::part(control) {
  background: hsl(160 40% 98%);
  font-weight: 600;
}

fandry-select::part(panel) {
  box-shadow: 0 12px 32px hsl(160 40% 20% / 0.18);
}

fandry-select::part(option) {
  padding-block: 0.5rem;
}

/* A state: only the chosen option. */
fandry-select::part(option selected) {
  font-weight: 700;
  color: hsl(160 84% 26%);
}`},category:"Forms",description:"A custom listbox-style select, with optional grouped options.",props:[{name:"size",type:"'sm' | 'md' | 'lg'",default:"'md'",description:"Field size, matching fandry-input's; the options use the same text size. Left unset, the select inherits its font size from the page instead; set `md` to line up with an input."},{name:"label",type:"string",default:"''",description:"Visible label."},{name:"placeholder",type:"string",default:"''",description:"Shown when nothing is selected."},{name:"options",type:"{ label, value, disabled?, component?, componentProps? }[]",default:"[]",description:"Flat option list. An option's `component` (with `componentProps`) draws its own row instead of the label -- see the custom options example."},{name:"groups",type:"{ label, options }[]",default:"[]",description:"Grouped option list (used instead of options)."},{name:"value",type:"string",default:"''",description:"Selected value. `''` (or null) is no selection and shows the placeholder, unless an option has that value: give one `value: ''` to offer \"None\"."},{name:"change (event)",type:"CustomEvent<string>",default:"\u2014",description:"Fires when the user picks a different value; `event.detail` is the new value. Not fired when `value` is set from code."},{name:"help-text",type:"string",default:"''",description:"Helper text below the field."},{name:"error-text",type:"string",default:"''",description:"An error shown under the field: the field is invalid while it has one (`aria-invalid`, the `invalid` state), and a screen reader hears it when it appears and when the field is focused."},{name:"label \xB7 help-text \xB7 error-text (slots)",type:"slot",default:"the props",description:"Markup in place of the label, help text or error text. Shown even without the matching prop."}],code:`<fandry-select
  label="Plan"
  placeholder="Choose a plan"
  options={planOptions}
  value="pro"
></fandry-select>`,examples:[{title:"Sizes, beside an input",demo:"select-sizes",code:`<!-- template -->
<fandry-input label="Small input" size="sm" placeholder="Search"></fandry-input>
<fandry-select label="Small select" size="sm" options={planOptions} value="pro"></fandry-select>

<fandry-input label="Medium input" size="md" placeholder="Search"></fandry-input>
<fandry-select label="Medium select" size="md" options={planOptions} value="pro"></fandry-select>

<fandry-input label="Large input" size="lg" placeholder="Search"></fandry-input>
<fandry-select label="Large select" size="lg" options={planOptions} value="pro"></fandry-select>

<fandry-input label="Large input, empty" size="lg"></fandry-input>
<fandry-select label="Large select, empty" size="lg" options={planOptions}></fandry-select>

/* css: the size is a state of the control part */
fandry-select::part(control lg) {
  font-weight: 600;
}`},{title:"Custom options",demo:"select-custom",code:`<!-- template -->
<fandry-select label="Plan" options={planOptions}
  value={value} onchange={handleChange}></fandry-select>

// component
import PlanRow from 'my/planRow'; // your LWC: @api icon, label, hint

planOptions = [
  {
    label: 'Free', value: 'free', component: PlanRow,
    componentProps: { icon: '\u{1F331}', label: 'Free' }
  },
  {
    label: 'Pro', value: 'pro', component: PlanRow,
    componentProps: { icon: '\u{1F48E}', label: 'Pro', hint: 'Popular' }
  },
  { label: 'Enterprise', value: 'enterprise', disabled: true } // plain option
];

// The component draws only the inside of the row; the row keeps its
// highlight, hover, keyboard and click, and \`label\` stays the accessible
// name and what typeahead matches, so give every option a real one.
// The chosen option's component is also shown in the closed control.
//
// On Salesforce this uses lwc:is: fandry-select's .js-meta.xml needs the
// lightning__dynamicComponent capability (API 55+), which \`fandry add\` writes.`},{title:"A long list, with the keyboard",demo:"select-long",code:`<!-- template -->
<fandry-select label="Country" placeholder="Choose a country"
  options={countryOptions} value={value} onchange={handleChange}></fandry-select>

// component
handleChange(event) {
  this.value = event.detail;
}

// The list scrolls once it is taller than --fd-listbox-max-height, and
// the option the keyboard is on is kept in view. Hovering never scrolls.
//
// Closed:  Enter, Space, ArrowDown or ArrowUp open the list
//          ArrowLeft / ArrowRight choose the previous or next option
//          typing chooses the option that starts with what was typed
// Open:    ArrowUp / ArrowDown move, and stop at the first and last option
//          Home / End, Page Up / Page Down move further
//          typing moves to a match: "new z" finds New Zealand, and "s"
//          pressed again steps through the options that start with s
//          Enter or Space choose; Escape or Tab close without choosing`}]},{slug:"multi-select",name:"Multi-select",tag:"fandry-multi-select",parts:["base","label","required","control","value","chevron","listbox","option","indicator","option-label","help-text","error-text","panel"],states:["disabled","invalid","selected","active"],customize:{title:"Custom colors and parts",demo:"multi-select-theme",code:`<!-- template -->
<div class="brand narrow">
  <fandry-multi-select label="Sizes" placeholder="Choose sizes" options={options} value={value}></fandry-multi-select>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-md: 0.75rem;
  --fd-border-focus: 160 84% 36%;
  --fd-ring-color: 160 84% 36%;
  --fd-primary: 160 84% 36%;
  --fd-bg-muted: 160 40% 94%;
}

fandry-multi-select::part(control) {
  background: hsl(160 40% 98%);
  font-weight: 600;
}

/* A state of a part: only the boxes that are checked. */
fandry-multi-select::part(indicator selected) {
  border-radius: 50%;
}`},category:"Forms",description:"A select that keeps several options: each row has a check box, and picking one leaves the list open.",props:[{name:"label",type:"string",default:"''",description:"Visible label."},{name:"placeholder",type:"string",default:"''",description:"Shown when nothing is chosen."},{name:"options",type:"{ label, value, disabled? }[]",default:"[]",description:"The option list."},{name:"value",type:"string[]",default:"[]",description:"The chosen values, in option order. Like a native control it updates itself as the user picks."},{name:"messages",type:"FdMultiSelectMessages",default:"DEFAULT_MULTI_SELECT_MESSAGES",description:'The text that is not markup: `selected(count)` is what the closed field shows once more than one option is chosen ("3 selected"). One option shows its label.'},{name:"change (event)",type:"CustomEvent<string[]>",default:"\u2014",description:"Fires each time the user checks or unchecks an option; `event.detail` is the new list. Not fired when `value` is set from code."},{name:"help-text",type:"string",default:"''",description:"Helper text below the field."},{name:"error-text",type:"string",default:"''",description:"An error shown under the field: the field is invalid while it has one (`aria-invalid`, the `invalid` state)."},{name:"label \xB7 help-text \xB7 error-text (slots)",type:"slot",default:"the props",description:"Markup in place of the label, help text or error text. Shown even without the matching prop."}],code:`<fandry-multi-select
  label="Toppings"
  placeholder="Choose toppings"
  options={toppingOptions}
  value={value}
  onchange={handleChange}
></fandry-multi-select>

// component
handleChange(event) {
  this.value = event.detail; // ['olives', 'peppers']
}

// Closed:  Enter, Space, ArrowDown or ArrowUp open the list
// Open:    ArrowUp / ArrowDown, Home / End move
//          Enter or Space check or uncheck the option, and the list stays open
//          Escape or Tab close it; what is checked stays`,examples:[{title:"Label, help text and error as slots",demo:"multi-select-slots",code:`<!-- template -->
<fandry-multi-select placeholder="Choose toppings"
  options={toppingOptions} value={value} onchange={handleChange}>
  <span slot="label">Toppings <em>(pick any)</em></span>
  <span slot="help-text">Extra toppings are <strong>free</strong> this week.</span>
  <span slot="error-text" if:true={empty}>Pick <strong>at least one</strong> topping.</span>
</fandry-multi-select>

// component
get empty() {
  return this.value.length === 0;
}

// Each slot takes the place of its prop and works without it. A slotted
// error text makes the field invalid, as the error-text prop does, and the
// field tells a screen reader about it. The label and help text stay
// hidden until they have content.`}]},{slug:"switch",name:"Switch",tag:"fandry-switch",parts:["base","control","indicator","label","error-text"],states:["checked","disabled","invalid"],customize:{title:"Custom colors and parts",demo:"switch-theme",code:`<!-- template -->
<div class="brand stack">
  <fandry-switch label="Email me when it's back in stock" checked></fandry-switch>
  <fandry-switch label="Text me delivery updates"></fandry-switch>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-border: 160 20% 80%;
  --fd-ring-color: 160 84% 36%;
}

fandry-switch::part(indicator) {
  box-shadow: 0 1px 3px hsl(0 0% 0% / 0.3);
}

fandry-switch::part(label) {
  font-weight: 600;
}`},category:"Forms",description:"A toggle switch with a built-in label.",props:[{name:"label",type:"string",default:"''",description:"Visible label."},{name:"checked",type:"boolean",default:"false",description:"On/off state."},{name:"disabled",type:"boolean",default:"false",description:"Disables the switch."},{name:"required",type:"boolean",default:"false",description:"Must be on. The browser's own rule, checked by the browser; the error shows when the switch is left, then follows the value."},{name:"error-text",type:"string",default:"''",description:"An error shown under the switch, which makes it invalid. It wins over the browser's message. Also a slot."},{name:"messages",type:"{ valueMissing?: string }",default:"{}",description:"Your wording for the failed rule; otherwise the browser's own message."},{name:"validity \xB7 validationMessage \xB7 checkValidity() \xB7 reportValidity() \xB7 clearValidity()",type:"native API",default:"-",description:"As on `fandry-input`."},{name:"default slot",type:"slot",default:"the label prop",description:"Markup in place of the label. Shown even without the label prop."}],code:'<fandry-switch label="Enable notifications" checked></fandry-switch>'},{slug:"textarea",name:"Textarea",tag:"fandry-textarea",parts:["base","label","control","textarea","help-text","error-text","required"],states:["disabled","invalid"],customize:{title:"Custom colors and parts",demo:"textarea-theme",code:`<!-- template -->
<div class="brand narrow">
  <fandry-textarea label="Gift message" placeholder="Add a note for the recipient" rows="3"></fandry-textarea>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-md: 1rem;
  --fd-border-focus: 160 84% 36%;
  --fd-ring-color: 160 84% 36%;
}

fandry-textarea::part(control) {
  padding: 0.75rem 1rem;
  font-family: Georgia, "Times New Roman", serif;
  background: hsl(45 90% 97%);
}

fandry-textarea::part(label) {
  font-weight: 700;
}`},category:"Forms",description:"A multi-line text input with a label and help text.",props:[{name:"label",type:"string",default:"''",description:"Visible label."},{name:"help-text",type:"string",default:"''",description:"Helper text below the field."},{name:"error-text",type:"string",default:"''",description:"An error shown under the field: the field is invalid while it has one (`aria-invalid`, the `invalid` state), and a screen reader hears it when it appears and when the field is focused."},{name:"rows",type:"number",default:"3",description:"Visible row count."},{name:"disabled",type:"boolean",default:"false",description:"Disables the field."},{name:"required \xB7 min-length \xB7 max-length",type:"native",default:"none",description:"The browser's own constraints, set on the native textarea and checked by the browser. The error shows when the field is left, then follows the value."},{name:"messages \xB7 validate",type:"object \xB7 function",default:"none",description:"As on `fandry-input`: your wording for a failed rule, and a rule the browser has no attribute for."},{name:"validity \xB7 validationMessage \xB7 checkValidity() \xB7 reportValidity() \xB7 clearValidity()",type:"native API",default:"-",description:"As on `fandry-input`."},{name:"label \xB7 help-text \xB7 error-text (slots)",type:"slot",default:"the props",description:"Markup in place of the label, help text or error text. Shown even without the matching prop."}],code:'<fandry-textarea label="Notes" rows="4"></fandry-textarea>'},{slug:"button-group",name:"Button Group",tag:"fandry-button-group",parts:["base"],customize:{title:"Custom colors and parts",demo:"button-group-theme",code:`<!-- template -->
<div class="brand">
  <fandry-button-group aria-label="Text alignment">
    <fandry-button variant="secondary">Left</fandry-button>
    <fandry-button variant="secondary">Center</fandry-button>
    <fandry-button variant="secondary">Right</fandry-button>
  </fandry-button-group>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-ring-color: 160 84% 36%;
  --fd-border: 160 30% 70%;
}

fandry-button::part(base secondary) {
  color: hsl(160 84% 26%);
  letter-spacing: 0.02em;
}`},category:"Forms",description:"Joins the fandry-buttons inside it into one bar.",props:[{name:"aria-label",type:"string",default:"\u2014",description:'Names the group, e.g. "Text alignment".'}],code:`<fandry-button-group aria-label="Text alignment">
  <fandry-button variant="secondary" onclick={handleLeft}>Left</fandry-button>
  <fandry-button variant="secondary" onclick={handleCenter}>Center</fandry-button>
  <fandry-button variant="secondary" onclick={handleRight}>Right</fandry-button>
</fandry-button-group>`,notes:[{title:"Layout only",paragraphs:["The group squares the inner corners and shares one border between neighbors; every button keeps its own click, focus and disabled state, and the group emits no events. Variants, sizes and parts are the buttons' own. The `secondary` variant shows the seams best; solid buttons merge, so put a gap or a divider between them if you need one.","Buttons must be direct children. A page rule on a button (`margin-inline-start`, or `::part(base)` `border-radius`) wins over the group's."]}]},{slug:"toggle-button",name:"Toggle Button",tag:"fandry-toggle-button",parts:["base"],states:["default","secondary","ghost","pressed","disabled"],customize:{title:"Custom colors and parts",demo:"toggle-button-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-toggle-button pressed>Favorite</fandry-toggle-button>
  <fandry-toggle-button>Mute</fandry-toggle-button>
  <fandry-toggle-button>Bookmark</fandry-toggle-button>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-ring-color: 160 84% 36%;
}

.row {
  display: flex;
  gap: 0.5rem;
}

fandry-toggle-button::part(base) {
  border-radius: 999px;
  font-weight: 600;
}

/* A state is part of the name: only a pressed button. */
fandry-toggle-button::part(base pressed) {
  letter-spacing: 0.02em;
}`},category:"Forms",description:"A button that stays on or off when pressed. Use it alone, or inside fandry-toggle-group.",props:[{name:"variant",type:"'default' | 'secondary' | 'ghost'",default:"'default'",description:"How the button looks while it is off: `default` is outlined, `secondary` has a muted fill, `ghost` is bare. Pressed fills with the primary color; `secondary` turns a deeper muted and `ghost` a light one. Set it on each button, also inside a group."},{name:"pressed",type:"boolean",default:"false",description:"Whether the button is on. Updates as the user presses it, like a checkbox's `checked`. Inside a fandry-toggle-group the group's `value` decides it."},{name:"value",type:"string",default:"''",description:"Names the button inside a fandry-toggle-group, which matches it against its `value`. Not needed on its own."},{name:"disabled",type:"boolean",default:"false",description:"Cannot be pressed, and a group's arrow keys skip it."},{name:"change (event)",type:"CustomEvent<{ pressed: boolean }>",default:"\u2014",description:"Fires when the user presses the button; `event.detail.pressed` is the new state. Not fired when `pressed` is set from code. Inside a group, the group handles it and fires its own `change` instead."}],code:`<fandry-toggle-button variant="ghost" pressed={favorite} onchange={handleChange}>
  <fandry-icon size="sm">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 2l2.9 6.9L22 9.3l-5.5 4.8L18 21l-6-3.6L6 21l1.5-6.9L2 9.3l7.1-.4z"></path>
    </svg>
  </fandry-icon>
  Favorite
</fandry-toggle-button>

favorite = true;

handleChange(event) {
  this.favorite = event.detail.pressed;
}`},{slug:"toggle-group",name:"Toggle Group",tag:"fandry-toggle-group",parts:["base"],customize:{title:"Custom colors and parts",demo:"toggle-group-theme",code:`<!-- template -->
<div class="brand">
  <fandry-toggle-group value={value} aria-label="View">
    <fandry-toggle-button value="list">List</fandry-toggle-button>
    <fandry-toggle-button value="grid">Grid</fandry-toggle-button>
    <fandry-toggle-button value="map">Map</fandry-toggle-button>
  </fandry-toggle-group>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-ring-color: 160 84% 36%;
}

/* A page's rule beats the group's: separate pills instead of one bar. */
fandry-toggle-group::part(base) {
  gap: 0.5rem;
}

fandry-toggle-button {
  margin-inline-start: 0;
}

fandry-toggle-button::part(base) {
  border-radius: 999px;
}`},category:"Forms",description:"A bar of toggle buttons that hold on or off \u2014 one at a time, or several. Pair with fandry-toggle-button.",props:[{name:"value",type:"string[]",default:"[]",description:"The `value` of every pressed button. Updates as the user presses buttons. Without `multiple`, only the first entry counts."},{name:"multiple",type:"boolean",default:"false",description:"Lets more than one button be pressed. Without it, pressing a button releases the others, and pressing the pressed button releases it too."},{name:"aria-label",type:"string",default:"\u2014",description:'Names the group, e.g. "Text style".'},{name:"change (event)",type:"CustomEvent<{ value: string[] }>",default:"\u2014",description:"Fires when the user presses or releases a button; `event.detail.value` lists every pressed button. Not fired when `value` is set from code."}],code:`<fandry-toggle-group multiple value={styles} aria-label="Text style" onchange={handleChange}>
  <fandry-toggle-button value="bold">
    <fandry-icon size="sm">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M6 4h8a4 4 0 0 1 0 8H6zM6 12h9a4 4 0 0 1 0 8H6z"></path>
      </svg>
    </fandry-icon>
    Bold
  </fandry-toggle-button>
  <fandry-toggle-button value="italic">
    <fandry-icon size="sm">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M19 4h-9M14 20H5M15 4L9 20"></path>
      </svg>
    </fandry-icon>
    Italic
  </fandry-toggle-button>
</fandry-toggle-group>

styles = ['bold'];

handleChange(event) {
  this.styles = event.detail.value;
}`,notes:[{title:"Buttons are toggle buttons",paragraphs:["Each fandry-toggle-button flips itself and says so; the group turns that into one `value`. Put them in the default slot as direct children, each with a `value`. The group is one Tab stop (the first pressed button, or the first enabled one); the arrow keys, Home and End move focus between enabled buttons, and Space or Enter presses, as on any button."]}]},{slug:"alert",name:"Alert",tag:"fandry-alert",parts:["base","title","body"],states:["info","success","warning","danger"],customize:{title:"Custom colors and parts",demo:"alert-theme",code:`<!-- template -->
<div class="brand stack">
  <fandry-alert title="Free shipping">Orders over $50 ship free, anywhere in the EU.</fandry-alert>
  <fandry-alert variant="success" title="Order placed">We'll email you when it ships.</fandry-alert>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-info: 45 90% 40%;
  --fd-success: 160 84% 26%;
  --fd-radius-md: 0.75rem;
  --fd-surface-tint: 10%;
}

fandry-alert::part(base) {
  border-left-width: 6px;
}

fandry-alert::part(title) {
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}`},category:"Feedback",description:"An inline banner for a status message, with an optional title.",props:[{name:"variant",type:"'info' | 'success' | 'warning' | 'danger'",default:"'info'",description:"Status color and icon."},{name:"title",type:"string",default:"''",description:"Optional bold title above the message."},{name:"title (slot)",type:"slot",default:"the title prop",description:"Markup in place of the title. Shown even without the title prop."}],code:'<fandry-alert variant="success" title="Saved">Your changes have been saved.</fandry-alert>'},{slug:"badge",name:"Badge",tag:"fandry-badge",parts:["base"],states:["default","primary","success","warning","danger"],customize:{title:"Custom colors and parts",demo:"badge-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-badge variant="danger">Sale</fandry-badge>
  <fandry-badge variant="success">New</fandry-badge>
  <fandry-badge variant="primary">Buy 2, get 1 free</fandry-badge>
  <fandry-badge>Bestseller</fandry-badge>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-success: 160 84% 26%;
  --fd-danger: 350 80% 42%;
  --fd-bg-muted: 45 90% 90%;
}

fandry-badge::part(base) {
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: 999px;
}`},category:"Feedback",description:"A small status/label pill.",props:[{name:"variant",type:"'default' | 'primary' | 'success' | 'warning' | 'danger'",default:"'default'",description:"Color variant. The colored ones are soft, not solid, so a column of badges stays quieter than the data beside it. Each derives its fill, border and text from its own color (`--fd-primary`, `--fd-success`, `--fd-warning`, `--fd-danger`) with `--fd-bg`, `--fd-text` and `--fd-surface-tint`, so it follows a rebrand and dark themes."}],code:'<fandry-badge variant="primary">New</fandry-badge>'},{slug:"progress",name:"Progress",tag:"fandry-progress",parts:["base","indicator"],states:["indeterminate"],customize:{title:"Custom colors and parts",demo:"progress-theme",code:`<!-- template -->
<div class="brand stack narrow">
  <fandry-progress value="35" label="Free shipping progress"></fandry-progress>
  <fandry-progress value="80" label="Order progress"></fandry-progress>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-bg-muted: 160 30% 90%;
}

fandry-progress::part(base) {
  height: 0.75rem;
  border-radius: 999px;
}

fandry-progress::part(indicator) {
  border-radius: 999px;
  background: linear-gradient(90deg, hsl(160 84% 26%), hsl(45 90% 50%));
}`},category:"Feedback",description:"A determinate or indeterminate progress bar.",props:[{name:"value",type:"number",default:"0",description:"Current progress, from 0 to max."},{name:"max",type:"number",default:"100",description:"Maximum value."},{name:"label",type:"string",default:"''",description:"Accessible label."},{name:"aria-label",type:"string",default:"\u2014",description:"The same name, set the standard way. Wins over label."},{name:"indeterminate",type:"boolean",default:"false",description:"Shows an animated bar of unknown duration instead of value/max."}],code:'<fandry-progress value="60" label="Uploading"></fandry-progress>'},{slug:"skeleton",name:"Skeleton",tag:"fandry-skeleton",parts:["base"],customize:{title:"Custom colors and parts",demo:"skeleton-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-skeleton variant="circle"></fandry-skeleton>
  <div class="stack grow">
    <fandry-skeleton variant="text"></fandry-skeleton>
    <fandry-skeleton variant="rect"></fandry-skeleton>
  </div>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-bg-muted: 160 40% 90%;
  --fd-radius-md: 1rem;
  --fd-radius-sm: 999px;
}

fandry-skeleton::part(base) {
  background: linear-gradient(90deg, hsl(160 40% 90%), hsl(45 80% 92%));
}`},category:"Feedback",description:"A loading placeholder shaped like the content it stands in for.",props:[{name:"variant",type:"'text' | 'circle' | 'rect'",default:"'text'",description:"Placeholder shape."}],code:`<fandry-skeleton variant="circle"></fandry-skeleton>
<fandry-skeleton variant="text"></fandry-skeleton>`},{slug:"spinner",name:"Spinner",tag:"fandry-spinner",parts:["base","label"],customize:{title:"Custom colors and parts",demo:"spinner-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-spinner size="sm" label="Loading"></fandry-spinner>
  <fandry-spinner size="md" label="Loading"></fandry-spinner>
  <fandry-spinner size="lg" label="Loading"></fandry-spinner>
  <fandry-spinner size="sm">Saving record\u2026</fandry-spinner>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-spinner-thickness: 0.2em;
}

/* The track is the border color. Set on the spinner alone, it is a tint
   of the primary color here and the border color everywhere else. */
fandry-spinner {
  --fd-border: 160 84% 26% / 0.2;
}

fandry-spinner::part(base) {
  border-right-color: hsl(45 90% 50%);
}

fandry-spinner::part(label) {
  color: hsl(160 84% 26%);
  font-weight: 600;
}`},category:"Feedback",description:"A loading spinner in three sizes, with optional text beside it.",props:[{name:"size",type:"'sm' | 'md' | 'lg'",default:"'md'",description:"Spinner size. The ring's thickness follows it (`--fd-spinner-thickness`, in em of the ring)."},{name:"default slot",type:"slot",default:"\u2014",description:'Text shown beside the ring, e.g. "Loading fields\u2026". It becomes the status a screen reader reads, in place of label.'},{name:"label",type:"string",default:"''",description:'Names a spinner that shows no text, e.g. "Saving changes". Not displayed. Overrides messages.label.'},{name:"aria-label",type:"string",default:"\u2014",description:"The same name, set the standard way. Wins over label, and is read in place of slotted text."},{name:"messages",type:"{ label }",default:"{}",description:'Replaces the default name ("Loading") for every instance, e.g. to translate it.'}],examples:[{title:"With a label",demo:"spinner-label",code:`<!-- Text in the default slot shows beside the ring. Style it with ::part(label). -->
<fandry-spinner size="sm">Loading fields\u2026</fandry-spinner>
<fandry-spinner size="md">Saving record\u2026</fandry-spinner>
<fandry-spinner size="lg">Converting lead\u2026</fandry-spinner>`}],code:'<fandry-spinner size="md"></fandry-spinner>'},{slug:"loading-overlay",name:"Loading Overlay",tag:"fandry-loading-overlay",parts:["backdrop","panel","spinner","label"],customize:{title:"Custom colors and parts",demo:"loading-overlay-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-button onclick={handleSave}>Save record</fandry-button>
  <fandry-loading-overlay open={saving} label="Saving record\u2026"></fandry-loading-overlay>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-backdrop: 160 40% 10%;
  --fd-backdrop-opacity: 0.4;
  --fd-loading-overlay-delay: 0ms;
}

/* The spinner's track is the border color: a tint of the primary here. */
fandry-loading-overlay {
  --fd-border: 160 84% 26% / 0.2;
}

fandry-loading-overlay::part(backdrop) {
  backdrop-filter: blur(4px);
}

fandry-loading-overlay::part(panel) {
  flex-direction: row;
  padding: 1rem 1.5rem;
  border-radius: 999px;
}

/* The ring is 1em square: its font-size is its size. */
fandry-loading-overlay::part(spinner) {
  font-size: 1.25rem;
}

fandry-loading-overlay::part(label) {
  font-weight: 600;
}`},category:"Feedback",description:"Covers the page, or one panel, while it is busy. A backdrop blocks the pointer and the keyboard, and a panel shows a spinner and a label.",props:[{name:"open",type:"boolean",default:"false",description:"Whether the page or panel is busy. Bind it rather than wrapping the overlay in `lwc:if`: it stays in the page so its label is announced, and so it can fade out."},{name:"contained",type:"boolean",default:"false",description:"Covers the nearest positioned ancestor (position: relative) instead of the viewport, and blocks keys inside its parent element. Put the overlay directly inside the panel it covers."},{name:"label",type:"string",default:"''",description:'The text under the spinner, e.g. "Saving record\u2026". Wins over messages.label. To restyle it (bold, color), use `::part(label)`, not the slot.'},{name:"messages",type:"{ label }",default:"{}",description:'Replaces the default label ("Loading") for every instance, e.g. to translate it.'},{name:"default slot",type:"slot",default:"spinner and label",description:"The whole content of the panel, spinner included: your own indicator, markup in the text, a progress bar, a Cancel button. Its text (minus anything `aria-hidden`) is what is announced, or the label when it has none."}],notes:[{title:"Not a dialog",paragraphs:["It blocks the pointer and the keyboard the moment it opens, but takes no focus and has nothing to close: the page must always set open back to false, on errors and timeouts too. It only shows after `--fd-loading-overlay-delay` (`150ms`), so an operation that finishes sooner never flashes an overlay.","Focus stays where it was. Over the page, keys do nothing until it closes (typing, Tab, Enter, Space, arrow-key scrolling, paste, the page's own shortcuts); the browser's shortcuts and wheel or touch scrolling still work. A contained overlay blocks keys inside the element it is in and lets Tab leave it. Keys still reach content in the overlay once it has focus: focus a Cancel button you put there yourself.","It blocks hardware keys, not every input method: text from an IME or an on-screen keyboard, and a screen reader's own click, can still reach what is behind it. Guard the actions that must not run twice.",'It keeps a polite status region in the page at all times and puts the content\'s text into it once the overlay shows, so a screen reader announces it. A label edited in place while it is open is not announced again. Mark a slotted spinner `aria-hidden="true"`: the region already says what is happening.']}],examples:[{title:"Your own content",demo:"loading-overlay-custom",code:`<!-- template: the default slot replaces the spinner and label, so bring your own indicator -->
<fandry-button onclick={handleImport}>Import contacts</fandry-button>
<fandry-loading-overlay open={importing}>
  <fandry-progress value={percent} label="Import progress"></fandry-progress>
  <fandry-text>Importing contacts\u2026</fandry-text>
  <fandry-button variant="secondary" onclick={handleCancel}>Cancel</fandry-button>
</fandry-loading-overlay>

// js: keys are blocked outside the overlay, so put focus on the action
async handleImport() {
  this.importing = true;
  await Promise.resolve();
  this.template.querySelector('fandry-loading-overlay fandry-button').focus();
}`},{title:"Over one panel",demo:"loading-overlay-contained",code:`<!-- template: the overlay goes directly inside the panel it covers -->
<div class="panel">
  <fandry-card>
    ...
    <fandry-button variant="secondary" onclick={handleRefresh}>Refresh</fandry-button>
  </fandry-card>
  <fandry-loading-overlay open={refreshing} contained label="Refreshing\u2026"></fandry-loading-overlay>
</div>

/* css */
.panel {
  position: relative;
}

/* Follow the panel's corners */
.panel fandry-loading-overlay::part(backdrop) {
  border-radius: var(--fd-radius-lg, 0.5rem);
}`}],code:`<fandry-button onclick={handleConvert}>Convert lead</fandry-button>
<fandry-loading-overlay open={converting} label="Converting lead\u2026"></fandry-loading-overlay>`},{slug:"toast",name:"Toast",tag:"fandry-toast",parts:["base"],states:["info","success","warning","danger"],customize:{title:"Custom colors and parts",demo:"toast-theme",code:`<!-- template -->
<div class="brand panel">
  <fandry-button variant="secondary" onclick={handleAdd}>Add to cart</fandry-button>
  <fandry-toast-viewport placement="bottom-right" contained label="Notifications">
    <template for:each={toasts} for:item="toast">
      <fandry-toast key={toast.id} data-id={toast.id} variant="success" duration="3000" ondismiss={handleDismiss}>
        {toast.message}
      </fandry-toast>
    </template>
  </fandry-toast-viewport>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-success: 160 84% 26%;
  --fd-radius-md: 0.75rem;
}

fandry-toast::part(base) {
  font-weight: 600;
  border-left-width: 6px;
  background: hsl(160 40% 97%);
}

fandry-toast-viewport::part(base) {
  gap: 0.75rem;
}`},category:"Feedback",description:"An auto-dismissing notification \u2014 pair with `fandry-toast-viewport` for placement.",props:[{name:"variant",type:"'info' | 'success' | 'warning' | 'danger'",default:"'info'",description:"Status color."},{name:"duration",type:"number",default:"4000",description:"Milliseconds before auto-dismiss."}],code:`<fandry-toast variant="success" duration="4000" ondismiss={handleDismiss}>
  Changes saved.
</fandry-toast>`},{slug:"toast-viewport",name:"Toast Viewport",tag:"fandry-toast-viewport",parts:["base"],customize:{title:"Custom colors and parts",demo:"toast-theme",code:`<!-- template -->
<div class="brand panel">
  <fandry-button variant="secondary" onclick={handleAdd}>Add to cart</fandry-button>
  <fandry-toast-viewport placement="bottom-right" contained label="Notifications">
    <template for:each={toasts} for:item="toast">
      <fandry-toast key={toast.id} data-id={toast.id} variant="success" duration="3000" ondismiss={handleDismiss}>
        {toast.message}
      </fandry-toast>
    </template>
  </fandry-toast-viewport>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-success: 160 84% 26%;
  --fd-radius-md: 0.75rem;
}

fandry-toast::part(base) {
  font-weight: 600;
  border-left-width: 6px;
  background: hsl(160 40% 97%);
}

fandry-toast-viewport::part(base) {
  gap: 0.75rem;
}`},category:"Feedback",description:"A fixed or contained stacking region that positions `fandry-toast`.",props:[{name:"placement",type:"'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'",default:"'bottom-right'",description:"Corner to stack from."},{name:"contained",type:"boolean",default:"false",description:"position: absolute against the nearest positioned ancestor instead of the viewport."},{name:"label",type:"string",default:"''",description:"Accessible label for the stacking region."},{name:"aria-label",type:"string",default:"\u2014",description:"The same name, set the standard way. Wins over label."}],code:`<fandry-toast-viewport placement="bottom-right" label="Notifications">
  <fandry-toast variant="info">Heads up.</fandry-toast>
</fandry-toast-viewport>`},{slug:"tooltip",name:"Tooltip",tag:"fandry-tooltip",parts:["trigger","panel","arrow"],customize:{title:"Custom colors and parts",demo:"tooltip-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-tooltip placement="top" open-delay="0">
    <fandry-button slot="trigger" variant="secondary">Hover me</fandry-button>
    Free returns within 30 days
  </fandry-tooltip>
</div>

/* css */
fandry-tooltip::part(panel) {
  padding: 0.5rem 0.75rem;
  font-weight: 600;
  background: hsl(160 84% 26%);
  border-radius: 0.5rem;
}

fandry-tooltip::part(arrow) {
  background: hsl(160 84% 26%);
}`},category:"Feedback",description:"A hover/focus description bubble for a slotted trigger.",props:[{name:"placement",type:"'top' | 'bottom' | 'left' | 'right'",default:"'top'",description:"Bubble position relative to the trigger."},{name:"open-delay",type:"number",default:"300",description:"Milliseconds of hover before the bubble opens."}],code:`<fandry-tooltip placement="top">
  <fandry-button slot="trigger" variant="secondary">Hover me</fandry-button>
  Saves your changes
</fandry-tooltip>`},{slug:"avatar",name:"Avatar",tag:"fandry-avatar",parts:["base","image","initials"],customize:{title:"Custom colors and parts",demo:"avatar-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-avatar initials="AL" size="sm"></fandry-avatar>
  <fandry-avatar initials="GH" size="md"></fandry-avatar>
  <fandry-avatar initials="KJ" size="lg"></fandry-avatar>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-bg-muted: 160 40% 90%;
  --fd-text-muted: 160 84% 22%;
}

fandry-avatar::part(base) {
  border-radius: 0.75rem;
  font-weight: 700;
}

fandry-avatar::part(initials) {
  letter-spacing: 0.04em;
}`},category:"Overlays & Data",description:"A circular avatar with an image and initials fallback.",props:[{name:"src",type:"string",default:"''",description:"Image URL \u2014 falls back to initials on error."},{name:"initials",type:"string",default:"''",description:"Fallback initials."},{name:"size",type:"'sm' | 'md' | 'lg'",default:"'md'",description:"Avatar size."}],code:'<fandry-avatar initials="JD" size="md"></fandry-avatar>'},{slug:"command",name:"Command",tag:"fandry-command",parts:["backdrop","panel","search","input","listbox","group","group-label","option","option-label","option-description","empty"],states:["selected","active","disabled"],customize:{title:"Custom colors and parts",demo:"command-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-button variant="secondary" onclick={handleOpen}>Search the shop</fandry-button>
  <fandry-command
    label="Search the shop"
    placeholder="Search products and pages\u2026"
    items={items}
    open={isOpen}
    ontoggle={handleToggle}
  ></fandry-command>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-lg: 1.25rem;
  --fd-backdrop: 160 40% 10%;
  --fd-backdrop-opacity: 0.45;
  --fd-bg-muted: 160 40% 94%;
}

fandry-command::part(search) {
  border-bottom: 2px solid hsl(160 84% 26%);
}

fandry-command::part(group-label) {
  color: hsl(160 84% 26%);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

fandry-command::part(option-description) {
  font-style: italic;
}`},category:"Overlays & Data",description:"A command palette \u2014 a modal search box over a list of actions. Generic: it reports the chosen value and leaves what it does (and the `Cmd+K`/`Ctrl+K` shortcut) to you.",props:[{name:"open",type:"boolean",default:"false",description:"Whether the palette is shown. Listen for `toggle` (detail is the new state) and update it."},{name:"label",type:"string",default:"''",description:"Accessible name of the palette."},{name:"aria-label",type:"string",default:"\u2014",description:"The same name, set the standard way. Wins over label."},{name:"placeholder",type:"string",default:"''",description:"Hint shown in the empty search box."},{name:"messages",type:"{ results(count) }",default:"{}",description:'Replaces what a screen reader hears as the list narrows ("3 results"), e.g. to translate it. "No results" is the `empty` slot.'},{name:"items",type:"{ label, value, description?, group?, keywords?, disabled? }[]",default:"[]",description:"The commands. Ungrouped items list first; grouped items sit under their heading."},{name:"select (event)",type:"CustomEvent<{ value }>",default:"\u2014",description:"Fired when an item is picked; the palette then closes itself."},{name:"empty (slot)",type:"slot",default:"'No results found'",description:"Replaces the message shown when nothing matches."}],code:`<fandry-command
  label="Command palette"
  placeholder="Type a command or search\u2026"
  items={items}
  open={isOpen}
  ontoggle={handleToggle}
  onselect={handleSelect}
></fandry-command>

// component
handleToggle(event) { this.isOpen = event.detail; }
handleSelect(event) { run(event.detail.value); }`,examples:[{title:"Custom rows and empty state",demo:"command-custom",code:`<!-- template -->
<fandry-command label="Command palette" items={items}
  open={isOpen} ontoggle={handleToggle} onselect={handleSelect}>
  <span slot="empty">Nothing to run for that.</span>
</fandry-command>

// component
import CommandRow from 'my/commandRow'; // your LWC: @api icon, label, hint

items = [
  {
    label: 'New file', value: 'new-file', group: 'File',
    component: CommandRow,
    componentProps: { icon: '\u{1F4C4}', label: 'New file', hint: '\u2318N' }
  },
  {
    label: 'Toggle theme', value: 'toggle-theme', group: 'View',
    component: CommandRow,
    componentProps: { icon: '\u{1F317}', label: 'Toggle theme' }
  }
];

// The component draws only the inside of the row; the row keeps its
// highlight, hover and click. Search still matches on \`label\`
// (and keywords/description), so give every item a real one.`},{title:"Build on the base class: own template, async search",demo:"search-custom",code:`<!-- template: your own markup, bound to the inherited handlers -->
<input role="combobox" aria-expanded="true"
  aria-controls="people"
  aria-activedescendant={activeDescendant}
  oninput={handleInput}
  onkeydown={handleInputKeydown} />
<ul id="people" role="listbox"
  onmousedown={handleListboxMouseDown}>
  <template for:each={renderGroups} for:item="group">
    <template for:each={group.options} for:item="option">
      <li key={option.id} id={option.id} class={option.classes}
        role="option" data-option-id={option.id}
        onclick={handleOptionClick}
        onmousemove={handleOptionMouseMove}>
        {option.label}
      </li>
    </template>
  </template>
</ul>

// component
import FdSearchState from 'fandry/searchState';

export default class PeopleSearch extends FdSearchState {
  results = [];

  // what to list
  protected get source() { return this.results; }
  // the server already filtered
  protected filterItems(items) { return items; }
  // what picking one does
  protected commit(item) { this.picked = item.label; }

  // start the search
  protected setQuery(value) {
    super.setQuery(value);
    fetchPeople(value).then((people) => (this.results = people));
  }
}

// Keep the input and the options in the same template: aria-activedescendant
// can't point across a shadow boundary.`}]},{slug:"dialog",name:"Dialog",tag:"fandry-dialog",parts:["backdrop","panel"],customize:{title:"Custom colors and parts",demo:"dialog-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-button onclick={handleOpen}>Remove from cart</fandry-button>
  <fandry-dialog open={isOpen} label="Remove from cart" ontoggle={handleToggle}>
    <fandry-heading level="3">Remove Stride Runner?</fandry-heading>
    <fandry-text variant="muted">You can add it back any time.</fandry-text>
    <div class="row actions">
      <fandry-button variant="secondary" autofocus onclick={handleClose}>Keep it</fandry-button>
      <fandry-button onclick={handleClose}>Remove</fandry-button>
    </div>
  </fandry-dialog>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-radius-lg: 1.25rem;
  --fd-backdrop: 160 40% 10%;
}

fandry-dialog::part(panel) {
  padding: 2rem;
  border-top: 6px solid hsl(160 84% 26%);
}

fandry-dialog::part(backdrop) {
  backdrop-filter: blur(4px);
}`},category:"Overlays & Data",description:"A modal panel over a backdrop, with Escape/backdrop-click to close and focus returned to the trigger. On open the panel takes focus; mark one slotted element `autofocus` to focus it instead (a safe choice such as Cancel, or the first field).",props:[{name:"open",type:"boolean",default:"false",description:"Open state (consumer-controlled via ontoggle)."},{name:"label",type:"string",default:"''",description:"Accessible name for the dialog."},{name:"aria-label",type:"string",default:"\u2014",description:"The same name, set the standard way. Wins over label."}],code:`<fandry-dialog open={isOpen} label="Delete item" ontoggle={handleToggle}>
  <fandry-heading level="3">Delete item?</fandry-heading>
  <fandry-text variant="muted">This action can't be undone.</fandry-text>
  <fandry-button variant="secondary" autofocus onclick={handleCancel}>Cancel</fandry-button>
</fandry-dialog>`},{slug:"menu",name:"Menu",tag:"fandry-menu",parts:["base"],customize:{title:"Custom colors and parts",demo:"menu-theme",code:`<!-- template -->
<div class="brand narrow">
  <fandry-menu>
    <fandry-menu-item value="edit" label="Edit order"></fandry-menu-item>
    <fandry-menu-item value="track" label="Track package"></fandry-menu-item>
    <fandry-menu-item value="cancel" label="Cancel order" class="danger"></fandry-menu-item>
  </fandry-menu>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-bg-muted: 160 40% 94%;
  --fd-radius-sm: 0.5rem;
}

fandry-menu::part(base) {
  padding: 0.375rem;
  border: 1px solid hsl(160 30% 85%);
  border-radius: 0.75rem;
}

fandry-menu-item::part(base) {
  font-weight: 600;
}

fandry-menu-item.danger::part(base) {
  color: hsl(0 72% 42%);
}`},category:"Overlays & Data",description:"A listbox-style menu \u2014 composes with fandry-popover for its own trigger and positioning.",props:[],code:`<fandry-menu onselect={handleSelect}>
  <fandry-menu-item value="edit" label="Edit"></fandry-menu-item>
  <fandry-menu-item value="delete" label="Delete"></fandry-menu-item>
</fandry-menu>`},{slug:"menu-item",name:"Menu Item",tag:"fandry-menu-item",parts:["base"],states:["disabled"],customize:{title:"Custom colors and parts",demo:"menu-theme",code:`<!-- template -->
<div class="brand narrow">
  <fandry-menu>
    <fandry-menu-item value="edit" label="Edit order"></fandry-menu-item>
    <fandry-menu-item value="track" label="Track package"></fandry-menu-item>
    <fandry-menu-item value="cancel" label="Cancel order" class="danger"></fandry-menu-item>
  </fandry-menu>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-bg-muted: 160 40% 94%;
  --fd-radius-sm: 0.5rem;
}

fandry-menu::part(base) {
  padding: 0.375rem;
  border: 1px solid hsl(160 30% 85%);
  border-radius: 0.75rem;
}

fandry-menu-item::part(base) {
  font-weight: 600;
}

fandry-menu-item.danger::part(base) {
  color: hsl(0 72% 42%);
}`},category:"Overlays & Data",description:"A single selectable row inside `fandry-menu`.",props:[{name:"value",type:"string",default:"''",description:"Value reported to onselect."},{name:"label",type:"string",default:"''",description:"Visible label."},{name:"disabled",type:"boolean",default:"false",description:"Excludes the item from selection."}],code:'<fandry-menu-item value="edit" label="Edit"></fandry-menu-item>'},{slug:"popover",name:"Popover",tag:"fandry-popover",parts:["trigger","panel"],customize:{title:"Custom colors and parts",demo:"popover-theme",code:`<!-- template -->
<div class="brand row">
  <fandry-popover placement="bottom">
    <fandry-button slot="trigger" variant="secondary">Delivery options</fandry-button>
    <fandry-text size="sm">Standard: 3 to 5 days. Express: next day.</fandry-text>
  </fandry-popover>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-md: 1rem;
}

fandry-popover::part(panel) {
  padding: 1rem;
  border-top: 4px solid hsl(160 84% 26%);
  box-shadow: 0 12px 32px hsl(160 40% 20% / 0.18);
}`},category:"Overlays & Data",description:"An anchored floating panel \u2014 owns positioning, not the trigger or content. The panel is never narrower than its trigger; set `display: block` on the popover for a trigger that fills its row.",props:[{name:"placement",type:"'top' | 'bottom' | 'left' | 'right'",default:"'bottom'",description:"Side of the trigger the panel opens on. It opens on the opposite side instead when it would run off the viewport and that side has more room."},{name:"align",type:"'start' | 'end'",default:"'start'",description:"Which edge of the trigger the panel aligns to, for 'top'/'bottom' placement."},{name:"open",type:"boolean",default:"false",description:"Open state (consumer-controlled via ontoggle)."}],code:`<fandry-popover placement="bottom" open={isOpen} ontoggle={handleToggle}>
  <fandry-button slot="trigger" variant="secondary">Actions</fandry-button>
  <div>Popover content</div>
</fandry-popover>`},{slug:"table",name:"Table",tag:"fandry-table",parts:["toolbar","container","table","caption","header-row","header-cell","selection-cell","sort-button","header-label","sort-indicator","row","loading-row","cell","empty-row","empty","footer","selection-status","pagination"],states:["selected","sorted","ascending","descending"],customize:{title:"Custom colors and parts",demo:"table-theme",code:`<!-- template -->
<div class="brand">
  <fandry-table columns={columns} data={data} caption="Recent orders"></fandry-table>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-primary: 160 84% 26%;
  --fd-bg-muted: 160 40% 96%;
  --fd-border: 160 30% 88%;
}

fandry-table::part(container) {
  border: 1px solid hsl(160 30% 88%);
  border-radius: 1rem;
}

fandry-table::part(caption) {
  padding: 0.75rem 1rem 0;
}

fandry-table::part(header-cell) {
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: hsl(160 84% 22%);
}

fandry-table::part(row):hover {
  background: hsl(160 40% 97%);
}`},category:"Overlays & Data",description:"A data table with sorting, pagination, selection, and filtering \u2014 wraps `@tanstack/table-core`.",props:[{name:"columns",type:"ColumnDef[]",default:"[]",description:"Column definitions."},{name:"data",type:"RowData[]",default:"[]",description:"Row data."},{name:"enable-pagination",type:"boolean",default:"false",description:"Turns on page-size-driven pagination."},{name:"enable-row-selection",type:"boolean",default:"false",description:"Turns on checkbox row selection."},{name:"enable-global-filter",type:"boolean",default:"false",description:"Turns on a search box that filters all columns."},{name:"messages",type:"{ selectionStatus, selectRow, selectAll, pageStatus, paginationLabel, previousPage, nextPage }",default:"{}",description:`Replaces the table's own text ("2 of 5 selected", checkbox names, the pagination's name, Previous/Next and "Page 1 of 3"), e.g. to translate it. Any key left out keeps its English default.`}],code:`<fandry-table
  columns={columns}
  data={data}
  caption="Team members"
  enable-pagination
></fandry-table>`},{slug:"lookup",name:"Lookup",tag:"fandry-lookup",parts:["base","label","required","control","selection","selection-label","clear-button","chips","chip","chip-label","chip-remove","input","clear-all","panel","listbox","group","group-label","option","option-label","option-description","status","empty","help-text","error-text"],states:["disabled","invalid","selected","active"],customize:{title:"Custom colors and parts",demo:"lookup-theme",code:`<!-- template -->
<div class="brand narrow">
  <fandry-lookup
    label="Account"
    placeholder="Search accounts"
    debounce-ms="300"
    results={results}
    loading={loading}
    record={account}
    onsearch={handleSearch}
    onchange={handleChange}
  ></fandry-lookup>
</div>

/* css */
/* Scoped to this demo. Set the same --fd-* tokens on :root to theme
   every fandry-* component on the site. */
.brand {
  --fd-radius-md: 999px;
  --fd-border-focus: 160 84% 36%;
  --fd-ring-color: 160 84% 36%;
  --fd-bg-muted: 160 40% 94%;
}

fandry-lookup::part(control) {
  padding-inline: 0.75rem;
  background: hsl(160 40% 98%);
}

fandry-lookup::part(panel) {
  border-radius: 1rem;
  box-shadow: 0 12px 32px hsl(160 40% 20% / 0.18);
}

fandry-lookup::part(option-description) {
  font-style: italic;
}`},category:"Salesforce",description:"Find and pick a record \u2014 one by default, or several with `multiple`. It fetches nothing itself: it reports what was typed, you run the query and hand the records back.",props:[{name:"label",type:"string",default:"''",description:"Visible label."},{name:"placeholder",type:"string",default:"''",description:"Shown in the empty search box."},{name:"help-text",type:"string",default:"''",description:"Helper text below the field."},{name:"error-text",type:"string",default:"''",description:"An error shown under the field: the field is invalid while it has one (`aria-invalid`, the `invalid` state), and a screen reader hears it when it appears and when the field is focused."},{name:"name",type:"string",default:"''",description:"Exposed as `data-name` on the input."},{name:"results",type:"{ id, label, description?, disabled?, \u2026 }[]",default:"[]",description:"Matches for the current search, shown exactly as given (never re-filtered). Extra fields ride along and come back in `change`."},{name:"loading",type:"boolean",default:"false",description:"Shows a searching indicator while your query is in flight."},{name:"multiple",type:"boolean",default:"false",description:"Allow any number of records, shown as removable chips with a \u201CClear all\u201D. The list stays open after each pick, already-chosen records are not offered again, and Backspace in an empty field removes the last chip."},{name:"debounce-ms",type:"number",default:"250",description:"Milliseconds typing must pause before `search` fires; 0 searches on every keystroke. Opening the list still searches at once."},{name:"value",type:"string | string[]",default:"''",description:"The selected id (an array of ids with `multiple`). Set it to render existing data; it updates when the user picks or clears. The lookup names each id from `record`/`records` or `results`; for any it can't, it fires `resolve` and shows the raw id (muted) until you supply the record."},{name:"record",type:"{ id, label, \u2026 } | null",default:"null",description:"Single mode: the selected record, shown as the field's value with a clear button. On its own it preselects; once `value` has been set it only supplies the name for that id."},{name:"records",type:"{ id, label, \u2026 }[]",default:"[]",description:"Multiple mode: the selected records. On its own it preselects; once `value` has been set it only supplies names for those ids (any subset is fine)."},{name:"required",type:"boolean",default:"false",description:"Marks the field required (asterisk + aria-required)."},{name:"disabled",type:"boolean",default:"false",description:"Disables the field and the pill's clear button."},{name:"element-props",type:"Record<string, unknown>",default:"{}",description:"Spread onto the native input; keys the component controls are ignored with a warning."},{name:"search (event)",type:"CustomEvent<{ query }>",default:"\u2014",description:"Fires when the list opens by click or ArrowDown (immediately, so an empty query can offer recent records), after typing pauses, and in `multiple` mode after each pick."},{name:"resolve (event)",type:"CustomEvent<{ values }>",default:"\u2014",description:"Fires once for ids set through `value` that the lookup can't name yet. Look them up and set `record`/`records`. It does not repeat for an id already asked about."},{name:"change (event)",type:"CustomEvent<{ value, record }> | CustomEvent<{ values, records }>",default:"\u2014",description:"Single mode: `{ value, record }` on pick, and `{ value: '', record: null }` on clear. Multiple mode: `{ values, records }` on every pick, removal and Clear all."},{name:"empty (slot)",type:"slot",default:"'No records found'",description:"Replaces the message shown when a search has no matches."},{name:"clear-all \xB7 searching (slots)",type:"slot",default:"'Clear all' \xB7 'Searching\u2026'",description:"Replace the Clear all button's text and the searching line."},{name:"messages",type:"{ searching, clear(name), remove(name) }",default:"{}",description:"Replaces the accessible names of the spinner and the clear and remove buttons, e.g. to translate them."},{name:"label \xB7 help-text \xB7 error-text (slots)",type:"slot",default:"the props",description:"Markup in place of the label, help text or error text. Shown even without the matching prop."}],code:`<!-- template -->
<fandry-lookup
  label="Account"
  placeholder="Search accounts"
  results={results}
  loading={loading}
  record={account}
  onsearch={handleSearch}
  onchange={handleChange}
></fandry-lookup>

// component
async handleSearch(event) {
  this.loading = true;
  // Apex, GraphQL, UI API -- whatever you already use:
  this.results = await findAccounts(event.detail.query);
  this.loading = false;
}

handleChange(event) {
  this.account = event.detail.record; // null when cleared
}

// Ignore a slow earlier answer landing after a newer one: keep a request
// counter and only apply the result of the latest.`,examples:[{title:"Multiple records",demo:"lookup-multiple",code:`<!-- template: bind \`records\` instead of \`record\` -->
<fandry-lookup
  label="Accounts"
  multiple
  results={results}
  loading={loading}
  records={accounts}
  onsearch={handleSearch}
  onchange={handleChange}
></fandry-lookup>

// component
handleChange(event) {
  this.accounts = event.detail.records; // also event.detail.values (the ids)
}

// The list stays open after each pick and fires \`search\` again with an
// empty query, so refresh it (recent records, minus what's now chosen).
// Records already chosen are hidden from \`results\` automatically.`},{title:"Existing value (single and multiple)",demo:"lookup-value",code:`<!-- template: bind \`value\`. Bind \`record\`/\`records\` too, to supply names. -->
<fandry-lookup
  label="Account"
  value={accountId}
  record={account}
  onresolve={handleResolve}
  onchange={handleChange}
></fandry-lookup>

<fandry-lookup
  label="Accounts"
  multiple
  value={accountIds}
  records={accounts}
  onresolve={handleResolveMany}
  onchange={handleChangeMany}
></fandry-lookup>

// component
accountId = '001C';               // straight off a saved record
accountIds = ['001A', '001D'];

// The lookup can't name an id it has no record for. It shows the id, and asks:
async handleResolve(event) {
  const [account] = await getAccounts(event.detail.values);
  this.account = account;
}

async handleResolveMany(event) {
  const found = await getAccounts(event.detail.values);
  this.accounts = [...this.accounts, ...found];
}

// Only the ids it asked about are in event.detail.values. Records for ids
// that aren't in \`value\` are ignored: value decides what's selected.
handleChange(event) {
  this.accountId = event.detail.value;
}
handleChangeMany(event) {
  this.accountIds = event.detail.values;
  this.accounts = event.detail.records;
}`}]}],De=["breadcrumb","breadcrumb-item","card","divider","pagination","sidebar","sidebar-item","tabs","tab","tab-panel","heading","icon","label","text","button","checkbox","combobox","input","link","multi-select","radio","radio-group","select","switch","textarea","button-group","toggle-button","toggle-group","alert","badge","progress","skeleton","spinner","loading-overlay","toast","toast-viewport","tooltip","avatar","command","dialog","menu","menu-item","popover","table","lookup"];function Ne(a){return`/components/${a}/`}function Ia(a){const e=a.replace(/^fandry-/,"");return a.startsWith("fandry-")&&De.includes(e)?Ne(e):""}const Aa=[{label:"Home",value:"/"},{label:"Why Fandry UI",value:"/why-fandry/"},{label:"Getting started",value:"/getting-started/"},{label:"Getting started: LWR / LWC OSS",value:"/getting-started/lwr-oss/"},{label:"Getting started: Salesforce DX",value:"/getting-started/salesforce/"},{label:"Theming",value:"/getting-started/theming/"},{label:"Components",value:"/components/"},{label:"Blocks",value:"/blocks/"},{label:"Blocks: Data table",value:"/blocks/data-table/"},{label:"Blocks: Form",value:"/blocks/form/"},{label:"Blocks: Media gallery",value:"/blocks/media-gallery/"},{label:"Examples",value:"/examples/"}],$a=[{label:"Why Fandry",href:"/why-fandry/"},{label:"Get started",href:"/getting-started/"},{label:"Examples",href:"/examples/"},{label:"Components",href:"/components/"},{label:"Blocks",href:"/blocks/"}],Re=/Mac|iPhone|iPad/.test(navigator.platform);class Ve extends P{constructor(...e){super(...e);this.paletteOpen=!1,this.paletteItems=[...Aa.map(s=>({...s,group:"Pages"})),...Pa.flatMap(s=>Ea.filter(t=>t.category===s).map(t=>({label:t.name,value:Ne(t.slug),group:s,description:t.tag,keywords:[t.slug]})))],this.handleDocumentKeydown=s=>{(Re?s.metaKey:s.ctrlKey)&&s.key?.toLowerCase()==="k"&&(s.preventDefault(),this.setPaletteOpen(!this.paletteOpen))}}get navItems(){const e=window.location.pathname.replace(/\/?$/,"/");return $a.map(s=>({...s,elementProps:e.startsWith(s.href)?{ariaCurrent:"page"}:{}}))}get shortcutHint(){return Re?"\u2318K":"Ctrl K"}connectedCallback(){document.addEventListener("keydown",this.handleDocumentKeydown)}disconnectedCallback(){document.removeEventListener("keydown",this.handleDocumentKeydown)}setPaletteOpen(e){this.paletteOpen=e,this.classList.toggle("palette-open",e)}handlePaletteOpen(){this.setPaletteOpen(!0)}handlePaletteToggle(e){this.setPaletteOpen(e.detail)}handlePaletteSelect(e){window.location.assign(e.detail.value)}}w(Ve,{fields:["paletteOpen","paletteItems","handleDocumentKeydown"]});const La=u(Ve,{tmpl:Ta,sel:"fandryui-site-header",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Da(a,e,s){var t=a?"["+a+"]":"";return[".lede",t," {display: block;margin-top: var(--fd-space-3);max-width: 38rem;}.lede",t,"::part(base) {font-size: var(--fd-font-size-lg);}:not(pre)",t," > code",t,' {font-family: var(--font-code, "Geist Mono", monospace);font-size: 0.875em;padding: 0.1em 0.35em;border-radius: var(--fd-radius-sm);background: color-mix(in srgb, var(--fd-color-text) 6%, transparent);border: 1px solid color-mix(in srgb, var(--fd-color-text) 10%, transparent);overflow-wrap: anywhere;}.list',t," {margin: 0;padding-left: var(--fd-space-5);}.list",t," li",t," + li",t," {margin-top: var(--fd-space-2);}.props-table-wrap",t," {overflow-x: auto;border: 1px solid var(--fd-color-border);border-radius: var(--fd-radius-md);}.props-table",t," {width: 100%;border-collapse: collapse;font-size: var(--fd-font-size-sm);}.props-table",t," th",t,",.props-table",t," td",t," {text-align: left;padding: var(--fd-space-2) var(--fd-space-3);border-bottom: 1px solid var(--fd-color-border);vertical-align: top;}.props-table",t," thead",t," th",t," {color: var(--fd-color-muted);font-weight: var(--fd-font-weight-semibold);font-size: var(--fd-font-size-xs);text-transform: uppercase;letter-spacing: 0.04em;}.props-table",t," tbody",t," tr:last-child",t," td",t," {border-bottom: none;}fandry-link.chip",t,"::part(link) {text-decoration: none;filter: none;}fandry-link.chip:hover",t," > fandry-badge",t,"::part(base),fandry-link.chip:focus-within",t," > fandry-badge",t,"::part(base) {border-color: hsl(var(--fd-primary, var(--site-primary)));color: hsl(var(--fd-primary, var(--site-primary)));}.props-table",t," td",t," > code",t," {padding: 0;border: 0;background: none;font-size: 0.85em;overflow-wrap: normal;}.toc",t," {display: none;}@media (min-width: 72rem) {.toc",t," {display: block;flex: none;width: 11rem;position: sticky;top: 4rem;padding: var(--fd-space-6) 0;}}.props-table-wrap",t," + fandryui-code-block",t," {display: block;margin-top: var(--fd-space-3);}.link-card",t," {position: relative;border-radius: var(--fd-radius-lg);transition: transform 160ms ease, box-shadow 160ms ease;}@media (hover: hover) {.link-card:hover",t," {transform: translateY(-2px);box-shadow: 0 12px 24px -12px color-mix(in srgb, var(--fd-color-text) 25%, transparent);}}.link-card-heading",t,"::part(base) {font-size: var(--_fd-font-size-xl);}.link-card-title",t,"::part(link) {color: inherit;text-decoration: none;box-shadow: none;}.link-card-title",t,"::part(link)::after {content: '';position: absolute;inset: 0;}.link-card-title::part(link):hover",t," {filter: none;}.link-card-title",t,"::part(base)::after {content: '';position: absolute;inset: 0;border-radius: var(--fd-radius-lg);pointer-events: none;}.link-card-title::part(base):focus-visible",t,"::after {box-shadow: var(--_fd-ring-control);}:where(.block-page)",t," {max-width: 72rem;margin: 0 auto;padding: var(--fd-space-6) var(--fd-space-6) calc(var(--fd-space-6) * 2);}:where(.block-page)",t," .kind",t," {margin-top: var(--fd-space-4);}:where(.block-page)",t," .title",t," {display: block;margin-top: var(--fd-space-2);}:where(.block-page)",t," .lede",t," {margin-top: var(--fd-space-2);max-width: 44rem;}:where(.block-page)",t," .section",t," {margin-top: calc(var(--fd-space-6) * 2);}:where(.block-page)",t," .section-title",t," {display: block;margin-bottom: var(--fd-space-3);}:where(.block-page)",t," .demo-controls",t," {display: flex;flex-wrap: wrap;align-items: center;gap: var(--fd-space-4);margin-bottom: var(--fd-space-3);}:where(.block-page)",t," .demo-frame",t," {display: block;}:where(.block-page)",t," .two-up",t," {display: grid;grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));gap: var(--fd-space-4);}:where(.block-page)",t," .label",t,",:where(.block-page)",t," .note",t," {display: block;margin: var(--fd-space-3) 0 var(--fd-space-2);}:where(.block-page)",t," .chip",t," {margin-right: var(--fd-space-1);}"].join("")}var Fe=[Da];function Na(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;}.intro"+t+" {padding: calc(var(--fd-space-6) * 1.5) 0 var(--fd-space-6);text-align: center;}.container"+t+" {max-width: 40rem;margin: 0 auto;padding: 0 var(--fd-space-6);display: flex;flex-direction: column;align-items: center;gap: var(--fd-space-3);}.subhead"+t+" {max-width: 32rem;}"}var Oe=[Fe,Na];function Ra(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;}.heading"+t+" {margin: 0;font-family: var(--_fd-font-heading);font-weight: var(--_fd-heading-weight);letter-spacing: var(--_fd-heading-letter-spacing);color: hsl(var(--_fd-text));line-height: var(--_fd-line-height-tight);}.heading--1"+t+" {font-size: var(--_fd-font-size-3xl);}.heading--2"+t+" {font-size: var(--_fd-font-size-2xl);}.heading--3"+t+" {font-size: var(--_fd-font-size-xl);}.heading--4"+t+" {font-size: var(--_fd-font-size-lg);}.heading--5"+t+" {font-size: var(--_fd-font-size-md);}.heading--6"+t+" {font-size: var(--_fd-font-size-sm);}"}var Be=[Ra];const Z={part:"base"},Va={key:2},ee=[],Fa={key:4},Oa={key:6},Ba={key:8},qa={key:10},Ha={key:12};function D(a,e,s,t){const{ncls:r,s:n,h:o,fr:i}=a;return[e.isLevel1?i(0,[o("h1",{className:r(e.classes),attrs:Z,key:1},[n("",Va,ee,s)])],0):e.isLevel2?i(0,[o("h2",{className:r(e.classes),attrs:Z,key:3},[n("",Fa,ee,s)])],0):e.isLevel3?i(0,[o("h3",{className:r(e.classes),attrs:Z,key:5},[n("",Oa,ee,s)])],0):e.isLevel4?i(0,[o("h4",{className:r(e.classes),attrs:Z,key:7},[n("",Ba,ee,s)])],0):e.isLevel5?i(0,[o("h5",{className:r(e.classes),attrs:Z,key:9},[n("",qa,ee,s)])],0):i(0,[o("h6",{className:r(e.classes),attrs:Z,key:11},[n("",Ha,ee,s)])],0)]}var ja=g(D);D.slots=[""],D.stylesheets=[],D.stylesheetToken="lwc-4htp61u8vnv",D.legacyStylesheetToken="fandry-heading_heading",Be&&D.stylesheets.push.apply(D.stylesheets,Be),v(D);class qe extends x{constructor(...e){super(...e);this._level=2}get level(){return this._level}set level(e){const s=Number(e);this._level=Number.isInteger(s)&&s>=1&&s<=6?s:2}get isLevel1(){return this.level===1}get isLevel2(){return this.level===2}get isLevel3(){return this.level===3}get isLevel4(){return this.level===4}get isLevel5(){return this.level===5}get classes(){return["heading",`heading--${this.level}`].join(" ")}}w(qe,{publicProps:{level:{config:3}},fields:["_level"]});const y=u(qe,{tmpl:ja,sel:"fandry-heading",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0}),Ua=k`<code${3}>${"t1"}</code>`,Ga=k`<code${3}>${"t1"}</code>`,Ka=k`<span${3}>${"t1"}</span>`;function te(a,e,s,t){const{k:r,d:n,sp:o,st:i,fr:l,t:d,c,i:f}=a;return f(e.segments,function(b){return b.href?l(0,[c("fandry-link",m,{props:{href:b.href},key:r(1,b.key)},[b.code?l(2,[i(Ua,4,[o(1,null,n(b.text))])],0):l(2,[d(n(b.text))],0)])],0):b.code?l(0,[i(Ga,r(6,b.key),[o(1,null,n(b.text))])],0):l(0,[i(Ka,r(8,b.key),[o(1,null,n(b.text))])],0)})}var Wa=g(te);te.renderMode="light",te.stylesheets=[],te.stylesheetToken="lwc-dbe5maib8n",te.legacyStylesheetToken="fandryui-docText_docText",v(te);function Ya(a="",e){const s=a.split("`");s.length%2==0&&s.splice(-2,2,`${s[s.length-2]}\`${s[s.length-1]}`);const t=s.map((r,n)=>({key:String(n),text:r,code:n%2==1})).filter(r=>r.text);return e?Xa(t,e):t}const Qa=new RegExp(`((?<![\\w-])fandry-(?:${[...De].sort((a,e)=>e.length-a.length).join("|")})(?!\\w))`);function Xa(a,{current:e=""}){const s=new Set(e?[`fandry-${e}`]:[]),t=r=>{const n=s.has(r)?"":Ia(r);return n&&s.add(r),n};return a.flatMap(r=>{if(r.code){const o=t(r.text);return o?[{...r,href:o}]:[r]}const n=r.text.split(Qa);return n.length===1?[r]:n.map((o,i)=>{const l=i%2==1?t(o):"",d=`${r.key}.${i}`;return l?{key:d,text:o,code:!1,href:l}:{key:d,text:o,code:!1}}).filter(o=>o.text)})}class fe extends P{constructor(...e){super(...e);this.text="",this.links=!1,this.current=""}get segments(){return Ya(this.text,this.links?{current:this.current}:void 0)}}fe.renderMode="light",w(fe,{publicProps:{text:{config:0},links:{config:0},current:{config:0}}});const Ja=u(fe,{tmpl:Wa,sel:"fandryui-doc-text",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Za(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: contents;}.text"+t+" {font-family: var(--_fd-font-sans);line-height: var(--_fd-line-height-normal);}.text--p"+t+" {display: block;margin: 0 0 1em;}.text--div"+t+" {display: block;margin: 0;}.text--span"+t+" {display: inline;}.text--xs"+t+" {font-size: var(--_fd-font-size-xs);}.text--sm"+t+" {font-size: var(--_fd-font-size-sm);}.text--md"+t+" {font-size: var(--_fd-font-size-md);}.text--default"+t+" {color: hsl(var(--_fd-text));}.text--muted"+t+" {color: hsl(var(--_fd-text-muted));}"}var He=[Za];const er={key:2},ue=[],tr={key:4},ar={key:6};function N(a,e,s,t){const{ncls:r,s:n,h:o,fr:i}=a;return[e.isSpan?i(0,[o("span",{className:r(e.classes),attrs:{part:e.basePart},key:1},[n("",er,ue,s)])],0):e.isDiv?i(0,[o("div",{className:r(e.classes),attrs:{part:e.basePart},key:3},[n("",tr,ue,s)])],0):i(0,[o("p",{className:r(e.classes),attrs:{part:e.basePart},key:5},[n("",ar,ue,s)])],0)]}var rr=g(N);N.slots=[""],N.stylesheets=[],N.stylesheetToken="lwc-4f041bjpr1h",N.legacyStylesheetToken="fandry-text_text",He&&N.stylesheets.push.apply(N.stylesheets,He),v(N);class je extends x{constructor(...e){super(...e);this.as="p",this.size="md",this.variant="default"}get tag(){return this.as==="span"||this.as==="div"?this.as:"p"}get isSpan(){return this.tag==="span"}get isDiv(){return this.tag==="div"}get classes(){return["text",`text--${this.tag}`,`text--${this.size}`,`text--${this.variant}`].join(" ")}get basePart(){return T("base",{[this.variant||"default"]:!0})}}w(je,{publicProps:{as:{config:0},size:{config:0},variant:{config:0}}});const h=u(je,{tmpl:rr,sel:"fandry-text",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0}),nr={classMap:{intro:!0},key:0},sr={classMap:{container:!0},key:1},or={props:{level:"1"},key:2},ir={classMap:{subhead:!0},props:{variant:"muted"},key:3};function G(a,e,s,t){const{d:r,t:n,c:o,h:i}=a;return[i("section",nr,[i("div",sr,[o("fandry-heading",y,or,[n(r(e.pageTitle))]),o("fandry-text",h,ir,[o("fandryui-doc-text",Ja,{props:{links:!0,text:e.subtitle},key:4})])])])]}var lr=g(G);G.stylesheets=[],G.stylesheetToken="lwc-k2m23m8iid",G.legacyStylesheetToken="fandryui-pageIntro_pageIntro",Oe&&G.stylesheets.push.apply(G.stylesheets,Oe),v(G);class Ue extends P{constructor(...e){super(...e);this.pageTitle="",this.subtitle=""}}w(Ue,{publicProps:{pageTitle:{config:0},subtitle:{config:0}}});const dr=u(Ue,{tmpl:lr,sel:"fandryui-page-intro",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function cr(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;}.section"+t+" {padding: var(--fd-space-6) 0 calc(var(--fd-space-6) * 2);}.container"+t+" {max-width: 72rem;margin: 0 auto;padding: 0 var(--fd-space-6);}.gallery"+t+" {display: grid;grid-template-columns: repeat(2, minmax(0, 1fr));gap: var(--fd-space-6);}@media (max-width: 48rem) {.gallery"+t+" {grid-template-columns: 1fr;}}.pattern"+t+" {display: flex;flex-direction: column;align-items: center;text-align: center;gap: var(--fd-space-1);}.pattern-head"+t+" {width: 100%;max-width: 24rem;display: flex;align-items: center;justify-content: space-between;}.pattern"+t+" > fandry-heading"+t+" {margin-top: var(--fd-space-1);}.pattern-title"+t+"::part(base) {font-size: var(--_fd-font-size-xl);}.demo-title"+t+"::part(base) {font-size: var(--_fd-font-size-lg);}.pattern"+t+" > fandry-text"+t+" {max-width: 24rem;}.demo"+t+" {width: 100%;max-width: 24rem;margin-top: var(--fd-space-3);}.demo"+t+" > *"+t+" + *"+t+" {margin-top: var(--fd-space-3);display: block;}.price-heading"+t+" {margin-top: var(--fd-space-2) !important;}.price"+t+" {display: flex;align-items: baseline;gap: var(--fd-space-1);}.amount"+t+" {font-size: var(--fd-font-size-2xl, 1.875rem);font-weight: var(--fd-font-weight-bold);}.period"+t+" {color: var(--fd-color-muted);font-size: var(--fd-font-size-sm);}.check-list"+t+" {list-style: none;margin: 0;padding: 0;display: flex;flex-direction: column;gap: var(--fd-space-2);}.check-list"+t+" li"+t+" {display: flex;align-items: center;gap: var(--fd-space-2);color: hsl(142 71% 30%);}.check-list"+t+" li"+t+" fandry-text"+t+" {color: var(--fd-color-text);}.form-row"+t+" {display: flex;align-items: center;justify-content: space-between;gap: var(--fd-space-3);}.setting-row"+t+" {display: flex;align-items: center;justify-content: space-between;gap: var(--fd-space-4);}.setting-copy"+t+" {display: flex;flex-direction: column;gap: 2px;}.empty-state"+t+" {text-align: center;}.empty-state"+t+" > *"+t+" + *"+t+" {margin-left: auto;margin-right: auto;}.empty-icon"+t+" {display: inline-flex;align-items: center;justify-content: center;width: 3rem;height: 3rem;border-radius: var(--fd-radius-lg);background: hsl(var(--site-primary) / 0.1);color: hsl(var(--site-primary-dark));}.notif-list"+t+" {display: flex;flex-direction: column;gap: var(--fd-space-2);}.team-list"+t+" {display: flex;flex-direction: column;gap: var(--fd-space-3);}.team-row"+t+" {display: flex;align-items: center;gap: var(--fd-space-3);}.team-copy"+t+" {flex: 1;display: flex;flex-direction: column;gap: 2px;}.file-list"+t+" {display: flex;flex-direction: column;gap: var(--fd-space-3);}.file-row"+t+" {display: flex;align-items: center;gap: var(--fd-space-3);}.file-copy"+t+" {flex: 1;display: flex;flex-direction: column;gap: 2px;}.checklist"+t+" {display: flex;flex-direction: column;gap: var(--fd-space-2);}.search-results"+t+" {display: flex;flex-direction: column;gap: var(--fd-space-1);}.search-result"+t+" {display: flex;align-items: center;justify-content: space-between;gap: var(--fd-space-3);padding: var(--fd-space-2) 0;border-bottom: 1px solid var(--fd-color-border);}.search-result:last-child"+t+" {border-bottom: none;}.crumb-nav"+t+" {width: 100%;max-width: 24rem;margin-top: var(--fd-space-3);}.kpi-row"+t+" {display: grid;grid-template-columns: repeat(3, minmax(0, 1fr));gap: var(--fd-space-3);}.kpi"+t+" {display: flex;flex-direction: column;align-items: flex-start;gap: var(--fd-space-1);}"}var Ge=[cr];function pr(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: inline-block;}.badge"+t+" {display: inline-flex;align-items: center;gap: var(--_fd-space-1);font-family: inherit;font-size: var(--_fd-font-size-xs);font-weight: var(--_fd-font-weight-medium);line-height: 1;padding: var(--_fd-space-1) var(--_fd-space-2);border: var(--_fd-border-width) solid hsl(var(--_fd-border));border-radius: var(--_fd-radius-lg);background: hsl(var(--_fd-bg-muted));color: hsl(var(--_fd-text));}.badge--primary"+t+" {--_fd-badge-color: var(--_fd-primary);}.badge--success"+t+" {--_fd-badge-color: var(--_fd-success);}.badge--warning"+t+" {--_fd-badge-color: var(--_fd-warning);}.badge--danger"+t+" {--_fd-badge-color: var(--_fd-danger);}.badge--primary"+t+",.badge--success"+t+",.badge--warning"+t+",.badge--danger"+t+" {background: color-mix(in srgb, hsl(var(--_fd-badge-color)) var(--_fd-surface-tint), hsl(var(--_fd-bg)));border-color: color-mix(in srgb, hsl(var(--_fd-badge-color)) min(var(--_fd-surface-tint) * 3, 100%), hsl(var(--_fd-bg)));color: color-mix(in srgb, hsl(var(--_fd-badge-color)) max(100% - var(--_fd-surface-tint) * 3.5, 0%), hsl(var(--_fd-text)));}"}var Ke=[pr];const hr={key:1},fr=[];function R(a,e,s,t){const{ncls:r,s:n,h:o}=a;return[o("span",{className:r(e.classes),attrs:{part:e.basePart},key:0},[n("",hr,fr,s)])]}var ur=g(R);R.slots=[""],R.stylesheets=[],R.stylesheetToken="lwc-7jnsj78lpql",R.legacyStylesheetToken="fandry-badge_badge",Ke&&R.stylesheets.push.apply(R.stylesheets,Ke),v(R);class We extends x{constructor(...e){super(...e);this.variant="default"}get classes(){return["badge",`badge--${this.variant}`].join(" ")}get basePart(){return T("base",{[this.variant||"default"]:!0})}}w(We,{publicProps:{variant:{config:0}}});const S=u(We,{tmpl:ur,sel:"fandry-badge",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function mr(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;height: var(--fd-card-height, auto);}.card"+t+" {border: var(--_fd-border-width) solid hsl(var(--_fd-border));border-radius: var(--_fd-radius-lg);padding: var(--_fd-space-3);background: var(--fd-card-bg, hsl(var(--_fd-bg)));box-sizing: border-box;height: var(--fd-card-height, auto);}"}var Ye=[mr];const yr={classMap:{card:!0},attrs:{part:"base"},key:0},br={key:1},gr=[];function V(a,e,s,t){const{s:r,h:n}=a;return[n("div",yr,[r("",br,gr,s)])]}var vr=g(V);V.slots=[""],V.stylesheets=[],V.stylesheetToken="lwc-66cpcf0iuus",V.legacyStylesheetToken="fandry-card_card",Ye&&V.stylesheets.push.apply(V.stylesheets,Ye),v(V);class kr extends x{}const M=u(kr,{tmpl:vr,sel:"fandry-card",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function wr(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;}.form-control"+t+" {display: flex;flex-direction: column;gap: var(--_fd-space-1);}.label"+t+" {display: inline-flex;align-items: center;align-self: flex-start;gap: var(--_fd-space-1);font-size: var(--_fd-font-size-sm);font-weight: var(--_fd-font-weight-medium);color: hsl(var(--_fd-text));}.required"+t+" {color: hsl(var(--_fd-danger));}"+t+"::slotted(fandry-label) {font: inherit;color: inherit;--_fd-label-asterisk: none;}.input"+t+" {flex: 1;min-width: 0;border: none;outline: none;font: inherit;background: transparent;}.help-text"+t+" {font-size: var(--_fd-font-size-xs);color: hsl(var(--_fd-text-muted));}.control"+t+` {display: flex;align-items: center;min-height: var(--_fd-field-height);box-sizing: border-box;border: var(--_fd-border-width) solid hsl(var(--_fd-border));border-radius: var(--_fd-radius-md);padding: var(--_fd-space-1) var(--_fd-space-2);background: hsl(var(--_fd-bg));transition: border-color var(--_fd-duration-fast) var(--_fd-ease-standard),
 box-shadow var(--_fd-duration-fast) var(--_fd-ease-standard);}.control:focus-within`+t+" {outline: var(--_fd-ring-width) solid transparent;border-color: hsl(var(--_fd-border-focus));box-shadow: var(--_fd-ring-field);}.input:focus"+t+" {outline: none;}.control--sm"+t+" {padding: var(--_fd-space-1) var(--_fd-space-2);font-size: var(--_fd-font-size-xs);}.control--md"+t+" {padding: var(--_fd-space-1) var(--_fd-space-2);font-size: var(--_fd-font-size-md);}.control--lg"+t+" {padding: var(--_fd-space-2) var(--_fd-space-3);font-size: var(--_fd-font-size-md);}.error-text"+t+" {font-size: var(--_fd-font-size-xs);color: hsl(var(--_fd-danger));}.error-text--empty"+t+" {position: absolute;}.control[part~='invalid']"+t+" {border-color: hsl(var(--_fd-danger));}"}var Qe=[wr];const xr=k`<span class="required${0}" part="required" aria-hidden="true"${2}>*</span>`,_r={classMap:{"form-control":!0},attrs:{part:"base"},key:0},Sr={label:!0},zr={name:"label"},Cr={classMap:{prefix:!0},attrs:{part:"prefix"},key:6},Mr={attrs:{name:"prefix"},key:7},Xe=[],Tr={input:!0},Pr={classMap:{suffix:!0},attrs:{part:"suffix"},key:9},Er={attrs:{name:"suffix"},key:10},Ir={name:"error-text"},Ar={"help-text":!0},$r={name:"help-text"};function F(a,e,s,t){const{gid:r,b:n,d:o,t:i,s:l,st:d,h:c,ncls:f}=a,{_m0:b,_m1:z,_m2:C,_m3:p}=t;return[c("div",_r,[c("label",{classMap:Sr,attrs:{part:"label",for:r("input"),hidden:e.labelHidden?"":null},key:1},[l("label",{attrs:zr,key:2,on:b||(t._m0={slotchange:n(e.handleTextSlotChange)})},[i(o(e.label))],s),e.required?d(xr,4):null]),c("div",{className:f(e.controlClasses),attrs:{part:e.controlPart},key:5},[c("span",Cr,[l("prefix",Mr,Xe,s)]),c("input",{classMap:Tr,attrs:{part:"input",id:r("input"),type:e.type,name:e.name,placeholder:e.placeholder,disabled:e.disabled?"":null,readonly:e.readonly?"":null,required:e.required?"":null,pattern:e.patternAttribute,minlength:e.minLength,maxlength:e.maxLength,min:e.min,max:e.max,step:e.step,"aria-describedby":r(e.describedBy),"aria-invalid":e.ariaInvalid},props:{value:e.inputValue,...e.resolvedElementProps},key:8,on:z||(t._m1={input:n(e.handleInput),change:n(e.handleChange),focus:n(e.handleFocus),blur:n(e.handleBlur)})}),c("span",Pr,[l("suffix",Er,Xe,s)])]),c("div",{className:f(e.errorTextClasses),attrs:{id:r("error-text"),part:"error-text","aria-live":"polite"},key:11},[l("error-text",{attrs:Ir,key:12,on:C||(t._m2={slotchange:n(e.handleTextSlotChange)})},[i(o(e.shownErrorText))],s)]),c("div",{classMap:Ar,attrs:{id:r("help-text"),part:"help-text",hidden:e.helpTextHidden?"":null},key:13},[l("help-text",{attrs:$r,key:14,on:p||(t._m3={slotchange:n(e.handleTextSlotChange)})},[i(o(e.helpText))],s)])])]}var Lr=g(F);F.slots=["error-text","help-text","label","prefix","suffix"],F.stylesheets=[],F.stylesheetToken="lwc-24cs3ca29bn",F.legacyStylesheetToken="fandry-input_input",Qe&&F.stylesheets.push.apply(F.stylesheets,Qe),v(F);function ie(a){return a.assignedNodes().some(e=>e.nodeType===Node.ELEMENT_NODE||e.nodeType===Node.TEXT_NODE&&!!e.textContent?.trim())}function me(a,e){return a||String(e?.ariaInvalid)==="true"}function Dr(a,e){return[a?"error-text":"",e?"help-text":""].filter(Boolean).join(" ")||null}function ye(a){const{ariaInvalid:e,...s}=a;return s}const Nr=["valueMissing","typeMismatch","patternMismatch","tooShort","tooLong","rangeUnderflow","rangeOverflow","stepMismatch","badInput","customError"];function le(a){return!a.willValidate||a.validity.valid}function Rr(a){return a.valid?null:Nr.find(e=>a[e])??null}function be(a,e,s){const t=a.value!==""&&e?e(a.value):"";a.setCustomValidity(t||"");const r=le(a)?null:Rr(a.validity);return r?r==="customError"?a.validationMessage:s?.[r]||a.validationMessage:""}const Vr=["id","type","name","value","disabled","readonly","required","class","ariaDescribedBy","ariaDescribedByElements","oninput","onchange","onfocus","onblur"];class Je extends x{constructor(...e){super(...e);this.label="",this.helpText="",this.errorText="",this.value="",this.type="text",this.name="",this.placeholder="",this.disabled=!1,this.readonly=!1,this.required=!1,this.size="md",this.pattern="",this.minLength=null,this.maxLength=null,this.min=null,this.max=null,this.step=null,this.validate=void 0,this.messages={},this.elementProps={},this.hasFocus=!1,this.validationError="",this.validationShown=!1,this.textSlots={}}get resolvedElementProps(){return ye(I(this,this.elementProps,Vr,"fandry-input"))}get hasLabel(){return!!this.label||!!this.textSlots.label}get hasHelpText(){return!!this.helpText||!!this.textSlots["help-text"]}get shownErrorText(){return this.messages,this.validate,this.errorText||(this.validationShown?this.validationError:"")}get hasErrorText(){return!!this.shownErrorText||!!this.textSlots["error-text"]}get errorTextClasses(){return this.hasErrorText?"error-text":"error-text error-text--empty"}get invalid(){return me(this.hasErrorText,this.elementProps)}get ariaInvalid(){return this.invalid?"true":null}get inputValue(){return this.value??""}get describedBy(){return Dr(this.hasErrorText,this.hasHelpText)}get resolvedSize(){return this.size==="sm"||this.size==="lg"?this.size:"md"}get controlClasses(){return`control control--${this.resolvedSize}`}focus(){this.template.querySelector("input")?.focus()}get patternAttribute(){return this.pattern||null}get nativeInput(){return this.template.querySelector("input")}renderedCallback(){const e=this.nativeInput;e&&(this.validationError=be(e,this.validate,this.messages))}get validity(){return this.nativeInput?.validity}get validationMessage(){return this.validationError}checkValidity(){const e=this.nativeInput;return e&&e.value!==this.inputValue&&(e.value=this.inputValue),this.renderedCallback(),!e||le(e)}reportValidity(){const e=this.checkValidity();return this.validationShown=!0,e}handleInput(e){e.stopPropagation();const s=e.target;this.value=s.value,this.dispatchEvent(new CustomEvent("input",{detail:this.value,bubbles:!0}))}handleChange(e){const s=e.target;this.value=s.value,this.dispatchEvent(new CustomEvent("change",{detail:this.value,bubbles:!0}))}handleFocus(){this.hasFocus=!0}clearValidity(){this.validationShown=!1}handleBlur(){this.hasFocus=!1,this.validationShown=!0}get controlPart(){const e=this.resolvedSize;return T("control",{sm:e==="sm",md:e==="md",lg:e==="lg",disabled:this.disabled,invalid:this.invalid})}handleTextSlotChange(e){const s=e.target;this.textSlots={...this.textSlots,[s.name||"default"]:ie(s)}}get labelHidden(){return!this.hasLabel}get helpTextHidden(){return!this.hasHelpText}}w(Je,{publicProps:{label:{config:0},helpText:{config:0},errorText:{config:0},value:{config:0},type:{config:0},name:{config:0},placeholder:{config:0},disabled:{config:0},readonly:{config:0},required:{config:0},size:{config:0},pattern:{config:0},minLength:{config:0},maxLength:{config:0},min:{config:0},max:{config:0},step:{config:0},validate:{config:0},messages:{config:0},elementProps:{config:0},validity:{config:1},validationMessage:{config:1}},publicMethods:["focus","checkValidity","reportValidity","clearValidity"],track:{hasFocus:1,validationError:1,validationShown:1},fields:["textSlots"]});const ge=u(Je,{tmpl:Lr,sel:"fandry-input",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Fr(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: inline-block;}.box"+t+` {width: var(--_fd-size-sm);height: var(--_fd-size-sm);flex: 0 0 var(--_fd-size-sm);border-radius: var(--_fd-radius-sm);border: var(--_fd-border-width) solid hsl(var(--_fd-border));background: hsl(var(--_fd-bg));display: inline-flex;align-items: center;justify-content: center;transition: border-color var(--_fd-duration-fast) ease,
 background-color var(--_fd-duration-fast) ease,
 box-shadow var(--_fd-duration-fast) var(--_fd-ease-standard);}.control`+t+" {position: relative;display: inline-flex;align-items: center;gap: var(--_fd-space-2);cursor: pointer;user-select: none;}.input"+t+" {position: absolute;width: 1px;height: 1px;margin: -1px;padding: 0;border: 0;clip: rect(0 0 0 0);clip-path: inset(50%);overflow: hidden;white-space: nowrap;}.check"+t+` {width: calc(var(--_fd-size-sm) * 0.625);height: calc(var(--_fd-size-sm) * 0.375);border-left: calc(var(--_fd-size-sm) * 0.125) solid hsl(var(--_fd-primary-foreground));border-bottom: calc(var(--_fd-size-sm) * 0.125) solid hsl(var(--_fd-primary-foreground));transform: translateY(-1px) rotate(-45deg) scale(0.9);opacity: 0;transition: opacity var(--_fd-duration-fast) ease,
 transform var(--_fd-duration-fast) ease;}.input:checked`+t+" + .box"+t+" {background: hsl(var(--_fd-primary));border-color: hsl(var(--_fd-primary));}.input:checked"+t+" + .box"+t+" .check"+t+" {opacity: 1;transform: translateY(-1px) rotate(-45deg) scale(1);}.input[aria-invalid='true']"+t+" + .box"+t+" {border-color: hsl(var(--_fd-danger));}.error-text"+t+" {font-size: var(--_fd-font-size-xs);color: hsl(var(--_fd-danger));}.error-text--empty"+t+" {position: absolute;}.control:focus-within"+t+" .box"+t+" {box-shadow: var(--_fd-ring-control);}.input:disabled"+t+" + .box"+t+",.input:disabled"+t+" ~ .label"+t+" {opacity: var(--_fd-disabled-opacity);cursor: not-allowed;}.label"+t+" {font-size: var(--_fd-font-size-sm);}"+t+"::slotted(fandry-label) {font: inherit;color: inherit;}"}var Ze=[Fr];const Or=k`<span class="box${0}"${"a0:part"} aria-hidden="true"${2}><span class="check${0}" part="indicator"${2}></span></span>`,Br={control:!0},qr={input:!0},Hr={label:!0},jr={name:"error-text"};function O(a,e,s,t){const{gid:r,b:n,h:o,sp:i,st:l,d,t:c,s:f,ncls:b}=a,{_m0:z,_m1:C,_m2:p}=t;return[o("label",{classMap:Br,attrs:{part:"base","aria-disabled":e.disabled},key:0},[o("input",{classMap:qr,attrs:{type:"checkbox",name:e.name,disabled:e.disabled?"":null,required:e.required?"":null,"aria-describedby":r(e.describedBy),"aria-invalid":e.ariaInvalid,"aria-checked":e.ariaChecked,"aria-label":e.ariaLabel},props:{value:e.value,checked:e.checked,...e.resolvedElementProps},key:1,on:z||(t._m0={change:n(e.handleChange),blur:n(e.handleBlur)})}),l(Or,3,[i(0,{attrs:{part:e.controlPart}},null)]),o("span",{classMap:Hr,attrs:{part:"label",hidden:e.labelHidden?"":null},key:4},[f("",{key:5,on:C||(t._m1={slotchange:n(e.handleTextSlotChange)})},[c(d(e.label))],s)])]),o("div",{className:b(e.errorTextClasses),attrs:{id:r("error-text"),part:"error-text","aria-live":"polite"},key:6},[f("error-text",{attrs:jr,key:7,on:p||(t._m2={slotchange:n(e.handleTextSlotChange)})},[c(d(e.shownErrorText))],s)])]}var Ur=g(O);O.slots=["","error-text"],O.stylesheets=[],O.stylesheetToken="lwc-375ftk9u572",O.legacyStylesheetToken="fandry-checkbox_checkbox",Ze&&O.stylesheets.push.apply(O.stylesheets,Ze),v(O);const Gr=["type","name","value","checked","disabled","required","class","onchange","ariaChecked","ariaLabel","ariaDescribedBy","ariaDescribedByElements"];class et extends x{constructor(...e){super(...e);this.label="",this.checked=!1,this.disabled=!1,this.name="",this.value="",this.ariaLabel="",this.required=!1,this.errorText="",this.messages={},this.validationError="",this.validationShown=!1,this.elementProps={tabIndex:0},this.indeterminate=!1,this.textSlots={}}get resolvedElementProps(){return ye(I(this,this.elementProps,Gr,"fandry-checkbox"))}get shownErrorText(){return this.messages,this.errorText||(this.validationShown?this.validationError:"")}get hasErrorText(){return!!this.shownErrorText||!!this.textSlots["error-text"]}get errorTextClasses(){return this.hasErrorText?"error-text":"error-text error-text--empty"}get invalid(){return me(this.hasErrorText,this.elementProps)}get ariaInvalid(){return this.invalid?"true":null}get describedBy(){return this.hasErrorText?"error-text":null}get nativeInput(){return this.template.querySelector(".input")}get validity(){return this.nativeInput?.validity}get validationMessage(){return this.validationError}checkValidity(){const e=this.nativeInput;return e&&(e.checked=this.checked),this.renderedCallback(),!e||le(e)}reportValidity(){const e=this.checkValidity();return this.validationShown=!0,e}clearValidity(){this.validationShown=!1}handleBlur(){this.validationShown=!0}get ariaChecked(){return this.indeterminate?"mixed":this.checked?"true":"false"}renderedCallback(){const e=this.template.querySelector(".input");e&&(e.indeterminate=this.indeterminate,this.validationError=be(e,void 0,this.messages))}focus(){this.template.querySelector(".input")?.focus()}handleChange(e){const s=e.target;this.checked=s.checked,this.dispatchEvent(new CustomEvent("change",{detail:this.checked,bubbles:!0}))}get controlPart(){return T("control",{checked:this.checked,indeterminate:this.indeterminate,disabled:this.disabled,invalid:this.invalid})}handleTextSlotChange(e){const s=e.target;this.textSlots={...this.textSlots,[s.name||"default"]:ie(s)}}get hasLabel(){return!!this.label||!!this.textSlots.default}get labelHidden(){return!this.hasLabel}}w(et,{publicProps:{label:{config:0},checked:{config:0},disabled:{config:0},name:{config:0},value:{config:0},ariaLabel:{config:0},required:{config:0},errorText:{config:0},messages:{config:0},elementProps:{config:0},validity:{config:1},validationMessage:{config:1},indeterminate:{config:0}},publicMethods:["checkValidity","reportValidity","clearValidity","focus"],track:{validationError:1,validationShown:1},fields:["textSlots"]});const ne=u(et,{tmpl:Ur,sel:"fandry-checkbox",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Kr(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: inline-block;}.control"+t+" {position: relative;display: inline-flex;align-items: center;gap: var(--_fd-space-2);cursor: pointer;user-select: none;}.input"+t+" {position: absolute;width: 1px;height: 1px;margin: -1px;padding: 0;border: 0;clip: rect(0 0 0 0);clip-path: inset(50%);overflow: hidden;white-space: nowrap;}.track"+t+` {width: var(--_fd-switch-width);height: calc(var(--_fd-size-sm) + 2 * var(--_fd-switch-padding));flex: 0 0 var(--_fd-switch-width);border-radius: var(--_fd-radius-full);background: hsl(var(--_fd-border));display: inline-flex;align-items: center;padding: var(--_fd-switch-padding);transition: background-color var(--_fd-duration-fast) ease,
 box-shadow var(--_fd-duration-fast) var(--_fd-ease-standard);}.thumb`+t+" {width: var(--_fd-size-sm);height: var(--_fd-size-sm);border-radius: 50%;background: hsl(var(--_fd-bg));transform: translateX(0);transition: transform var(--_fd-duration-fast) ease;}.input:checked"+t+" + .track"+t+" {background: hsl(var(--_fd-primary));}.input:checked"+t+" + .track"+t+" .thumb"+t+" {transform: translateX(calc(var(--_fd-switch-width) - var(--_fd-size-sm) - 2 * var(--_fd-switch-padding)));}.input[aria-invalid='true']"+t+" + .track"+t+" {border-color: hsl(var(--_fd-danger));}.error-text"+t+" {font-size: var(--_fd-font-size-xs);color: hsl(var(--_fd-danger));}.error-text--empty"+t+" {position: absolute;}.control:focus-within"+t+" .track"+t+" {box-shadow: var(--_fd-ring-control);}.input:disabled"+t+" + .track"+t+",.input:disabled"+t+" ~ .label"+t+" {opacity: var(--_fd-disabled-opacity);cursor: not-allowed;}.label"+t+" {font-size: var(--_fd-font-size-sm);}"+t+"::slotted(fandry-label) {font: inherit;color: inherit;}"}var tt=[Kr];const Wr=k`<span class="track${0}"${"a0:part"} aria-hidden="true"${2}><span class="thumb${0}" part="indicator"${2}></span></span>`,Yr={control:!0},Qr={input:!0},Xr={label:!0},Jr={name:"error-text"};function B(a,e,s,t){const{gid:r,b:n,h:o,sp:i,st:l,d,t:c,s:f,ncls:b}=a,{_m0:z,_m1:C,_m2:p}=t;return[o("label",{classMap:Yr,attrs:{part:"base","aria-disabled":e.disabled},key:0},[o("input",{classMap:Qr,attrs:{type:"checkbox",name:e.name,disabled:e.disabled?"":null,required:e.required?"":null,role:"switch","aria-describedby":r(e.describedBy),"aria-invalid":e.ariaInvalid,"aria-checked":e.ariaChecked},props:{value:e.value,checked:e.checked,...e.resolvedElementProps},key:1,on:z||(t._m0={change:n(e.handleChange),blur:n(e.handleBlur)})}),l(Wr,3,[i(0,{attrs:{part:e.controlPart}},null)]),o("span",{classMap:Xr,attrs:{part:"label",hidden:e.labelHidden?"":null},key:4},[f("",{key:5,on:C||(t._m1={slotchange:n(e.handleTextSlotChange)})},[c(d(e.label))],s)])]),o("div",{className:b(e.errorTextClasses),attrs:{id:r("error-text"),part:"error-text","aria-live":"polite"},key:6},[f("error-text",{attrs:Jr,key:7,on:p||(t._m2={slotchange:n(e.handleTextSlotChange)})},[c(d(e.shownErrorText))],s)])]}var Zr=g(B);B.slots=["","error-text"],B.stylesheets=[],B.stylesheetToken="lwc-2gg3sokj2de",B.legacyStylesheetToken="fandry-switch_switch",tt&&B.stylesheets.push.apply(B.stylesheets,tt),v(B);const en=["type","name","value","checked","disabled","required","class","role","onchange","ariaChecked","ariaDescribedBy","ariaDescribedByElements"];class at extends x{constructor(...e){super(...e);this.label="",this.checked=!1,this.disabled=!1,this.name="",this.value="",this.required=!1,this.errorText="",this.messages={},this.validationError="",this.validationShown=!1,this.elementProps={tabIndex:0},this.textSlots={}}get resolvedElementProps(){return ye(I(this,this.elementProps,en,"fandry-switch"))}get shownErrorText(){return this.messages,this.errorText||(this.validationShown?this.validationError:"")}get hasErrorText(){return!!this.shownErrorText||!!this.textSlots["error-text"]}get errorTextClasses(){return this.hasErrorText?"error-text":"error-text error-text--empty"}get invalid(){return me(this.hasErrorText,this.elementProps)}get ariaInvalid(){return this.invalid?"true":null}get describedBy(){return this.hasErrorText?"error-text":null}get nativeInput(){return this.template.querySelector(".input")}renderedCallback(){const e=this.nativeInput;e&&(this.validationError=be(e,void 0,this.messages))}get validity(){return this.nativeInput?.validity}get validationMessage(){return this.validationError}checkValidity(){const e=this.nativeInput;return e&&(e.checked=this.checked),this.renderedCallback(),!e||le(e)}reportValidity(){const e=this.checkValidity();return this.validationShown=!0,e}clearValidity(){this.validationShown=!1}handleBlur(){this.validationShown=!0}get ariaChecked(){return this.checked?"true":"false"}focus(){this.template.querySelector(".input")?.focus()}handleChange(e){const s=e.target;this.checked=s.checked,this.dispatchEvent(new CustomEvent("change",{detail:this.checked,bubbles:!0}))}get controlPart(){return T("control",{checked:this.checked,disabled:this.disabled,invalid:this.invalid})}handleTextSlotChange(e){const s=e.target;this.textSlots={...this.textSlots,[s.name||"default"]:ie(s)}}get hasLabel(){return!!this.label||!!this.textSlots.default}get labelHidden(){return!this.hasLabel}}w(at,{publicProps:{label:{config:0},checked:{config:0},disabled:{config:0},name:{config:0},value:{config:0},required:{config:0},errorText:{config:0},messages:{config:0},elementProps:{config:0},validity:{config:1},validationMessage:{config:1}},publicMethods:["checkValidity","reportValidity","clearValidity","focus"],track:{validationError:1,validationShown:1},fields:["textSlots"]});const ve=u(at,{tmpl:Zr,sel:"fandry-switch",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function tn(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;align-self: stretch;}.divider"+t+" {background: hsl(var(--_fd-border));border: none;}.divider--horizontal"+t+" {width: 100%;height: var(--_fd-border-width);}.divider--vertical"+t+" {width: var(--_fd-border-width);height: 100%;}"}var rt=[tn];const an=k`<div${"c0"} part="base" role="separator"${"a0:aria-orientation"}${2}></div>`;function K(a,e,s,t){const{ncls:r,sp:n,st:o}=a;return[o(an,1,[n(0,{className:r(e.classes),attrs:{"aria-orientation":e.orientation}},null)])]}var rn=g(K);K.stylesheets=[],K.stylesheetToken="lwc-4rg533bd481",K.legacyStylesheetToken="fandry-divider_divider",rt&&K.stylesheets.push.apply(K.stylesheets,rt),v(K);class nt extends x{constructor(...e){super(...e);this.orientation="horizontal"}get classes(){return["divider",`divider--${this.orientation}`].join(" ")}}w(nt,{publicProps:{orientation:{config:0}}});const st=u(nt,{tmpl:rn,sel:"fandry-divider",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function nn(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;}.alert"+t+" {display: flex;flex-direction: column;gap: var(--_fd-space-1);padding: var(--_fd-space-3);border-radius: var(--_fd-radius-md);border-left: var(--_fd-border-width-lg) solid hsl(var(--_fd-info));background: color-mix(in srgb, hsl(var(--_fd-info)) var(--_fd-surface-tint), transparent);font-size: var(--_fd-font-size-sm);}.alert--success"+t+" {border-left-color: hsl(var(--_fd-success));background: color-mix(in srgb, hsl(var(--_fd-success)) var(--_fd-surface-tint), transparent);}.alert--warning"+t+" {border-left-color: hsl(var(--_fd-warning));background: color-mix(in srgb, hsl(var(--_fd-warning)) var(--_fd-surface-tint), transparent);}.alert--danger"+t+" {border-left-color: hsl(var(--_fd-danger));background: color-mix(in srgb, hsl(var(--_fd-danger)) var(--_fd-surface-tint), transparent);}.title"+t+" {margin: 0;font-weight: var(--_fd-font-weight-semibold);color: hsl(var(--_fd-text));}.body"+t+" {color: hsl(var(--_fd-text));}"}var ot=[nn];const sn={title:!0},on={name:"title"},ln={classMap:{body:!0},attrs:{part:"body"},key:3},dn={key:4},cn=[];function q(a,e,s,t){const{ncls:r,b:n,d:o,t:i,s:l,h:d}=a,{_m0:c}=t;return[d("div",{className:r(e.classes),attrs:{part:e.basePart,role:e.role},key:0},[d("p",{classMap:sn,attrs:{part:"title",hidden:e.titleHidden?"":null},key:1},[l("title",{attrs:on,key:2,on:c||(t._m0={slotchange:n(e.handleTextSlotChange)})},[i(o(e.title))],s)]),d("div",ln,[l("",dn,cn,s)])])]}var pn=g(q);q.slots=["","title"],q.stylesheets=[],q.stylesheetToken="lwc-1j963p9v2mf",q.legacyStylesheetToken="fandry-alert_alert",ot&&q.stylesheets.push.apply(q.stylesheets,ot),v(q);class it extends x{constructor(...e){super(...e);this.variant="info",this.title="",this.textSlots={}}get classes(){return["alert",`alert--${this.variant}`].join(" ")}get hasTitle(){return!!this.title||!!this.textSlots.title}get role(){return this.variant==="warning"||this.variant==="danger"?"alert":"status"}get basePart(){return T("base",{[this.variant||"info"]:!0})}handleTextSlotChange(e){const s=e.target;this.textSlots={...this.textSlots,[s.name||"default"]:ie(s)}}get titleHidden(){return!this.hasTitle}}w(it,{publicProps:{variant:{config:0},title:{config:0}},fields:["textSlots"]});const ke=u(it,{tmpl:pn,sel:"fandry-alert",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function hn(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: inline-block;}.avatar"+t+" {display: inline-flex;align-items: center;justify-content: center;overflow: hidden;flex-shrink: 0;border-radius: 50%;background: hsl(var(--_fd-bg-muted));color: hsl(var(--_fd-text-muted));font-weight: var(--_fd-font-weight-semibold);text-transform: uppercase;}.avatar--sm"+t+" {width: var(--_fd-avatar-size-sm);height: var(--_fd-avatar-size-sm);font-size: calc(var(--_fd-avatar-size-sm) * 0.4);}.avatar--md"+t+" {width: var(--_fd-avatar-size-md);height: var(--_fd-avatar-size-md);font-size: calc(var(--_fd-avatar-size-md) * 0.4);}.avatar--lg"+t+" {width: var(--_fd-avatar-size-lg);height: var(--_fd-avatar-size-lg);font-size: calc(var(--_fd-avatar-size-lg) * 0.4);}.image"+t+" {width: 100%;height: 100%;object-fit: cover;}.initials"+t+" {line-height: 1;}"}var lt=[hn];const fn=k`<span class="initials${0}" part="initials"${2}>${"t1"}</span>`,un={part:"base"},mn={image:!0};function W(a,e,s,t){const{ncls:r,b:n,h:o,d:i,sp:l,st:d}=a,{_m0:c}=t;return[o("span",{className:r(e.classes),attrs:un,key:0},[e.showImage?o("img",{classMap:mn,attrs:{part:"image",src:e.src,alt:e.alt},props:{...e.resolvedElementProps},key:1,on:c||(t._m0={error:n(e.handleImageError)})}):null,e.showInitials?d(fn,3,[l(1,null,i(e.initials))]):null])]}var yn=g(W);W.stylesheets=[],W.stylesheetToken="lwc-3sp4g3rf1ki",W.legacyStylesheetToken="fandry-avatar_avatar",lt&&W.stylesheets.push.apply(W.stylesheets,lt),v(W);const bn=["src","alt","class","onerror"];class dt extends x{constructor(...e){super(...e);this.alt="",this.initials="",this.size="md",this.elementProps={},this.imageFailed=!1,this._src=""}get resolvedElementProps(){return I(this,this.elementProps,bn,"fandry-avatar")}get src(){return this._src}set src(e){this._src=e,this.imageFailed=!1}get classes(){return["avatar",`avatar--${this.size}`].join(" ")}get showImage(){return!!this.src&&!this.imageFailed}get showInitials(){return!this.showImage&&!!this.initials}handleImageError(){this.imageFailed=!0}}w(dt,{publicProps:{alt:{config:0},initials:{config:0},size:{config:0},elementProps:{config:0},src:{config:3}},track:{imageFailed:1},fields:["_src"]});const gn=u(dt,{tmpl:yn,sel:"fandry-avatar",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function vn(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: contents;}.item"+t+" {display: flex;align-items: center;gap: var(--_fd-space-1);}.separator"+t+" {color: hsl(var(--_fd-text-muted));}"+(e?":host(:first-child) .separator":r+":first-child .separator")+t+" {display: none;}.link"+t+" {color: hsl(var(--_fd-text-muted));font-size: var(--_fd-font-size-sm);text-decoration: none;}.link[href]:hover"+t+" {color: hsl(var(--_fd-text));text-decoration: underline;}.link:not([href])"+t+" {color: hsl(var(--_fd-text));font-weight: var(--_fd-font-weight-medium);cursor: default;}.tab-stop"+t+" {border-radius: var(--_fd-radius-sm);}"}var ct=[vn];const kn=k`<span class="separator${0}" part="separator" aria-hidden="true"${2}>/</span>`,wn={classMap:{item:!0},attrs:{part:"base"},key:0},xn={"tab-stop":!0},_n={link:!0},Sn={key:5},zn=[];function H(a,e,s,t){const{st:r,ti:n,gid:o,b:i,fid:l,s:d,h:c}=a,{_m0:f}=t;return[c("li",wn,[r(kn,2),c("span",{classMap:xn,attrs:{role:e.linkRole,tabindex:n(e.tabStopIndex),"aria-labelledby":o(e.labelledBy)},key:3,on:f||(t._m0={keydown:i(e.handleKeydown),click:i(e.handleClick)})},[c("a",{classMap:_n,attrs:{id:o("anchor"),part:e.linkPart,href:l(e.computedHref),"aria-current":e.ariaCurrent,"aria-hidden":e.anchorAriaHidden,tabindex:"-1"},props:{...e.resolvedElementProps},key:4},[d("",Sn,zn,s)])])])]}var Cn=g(H);H.slots=[""],H.stylesheets=[],H.stylesheetToken="lwc-1hgi77eb8ab",H.legacyStylesheetToken="fandry-breadcrumbItem_breadcrumbItem",ct&&H.stylesheets.push.apply(H.stylesheets,ct),v(H);const Mn=["href","class","ariaCurrent"];class pt extends x{constructor(...e){super(...e);this.href="",this.current=!1,this.elementProps={}}get computedHref(){return this.href&&!this.current?this.href:void 0}get ariaCurrent(){return this.current?"page":void 0}get isLink(){return Boolean(this.computedHref)}get linkRole(){return this.isLink?"link":void 0}get labelledBy(){return this.isLink?"anchor":void 0}get anchorAriaHidden(){return this.isLink?"true":void 0}get tabStopIndex(){return ce(this.elementProps,this.isLink)}handleKeydown(e){de(e,this.template)}handleClick(e){ze(e,this.template)}get resolvedElementProps(){return pe(I(this,this.elementProps,Mn,"fandry-breadcrumb-item"))}get linkPart(){return T("link",{current:this.current})}}w(pt,{publicProps:{href:{config:0},current:{config:0},elementProps:{config:0}}});const Tn=u(pt,{tmpl:Cn,sel:"fandry-breadcrumb-item",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Pn(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;}.list"+t+" {display: flex;flex-wrap: wrap;align-items: center;gap: var(--_fd-space-1);margin: 0;padding: 0;list-style: none;}"}var ht=[Pn];const En={classMap:{list:!0},attrs:{part:"list"},key:1},In={key:2},An=[];function j(a,e,s,t){const{s:r,h:n}=a;return[n("nav",{attrs:{part:"base","aria-label":e.navLabel},key:0},[n("ol",En,[r("",In,An,s)])])]}var $n=g(j);j.slots=[""],j.stylesheets=[],j.stylesheetToken="lwc-ft9ar9t9td",j.legacyStylesheetToken="fandry-breadcrumb_breadcrumb",ht&&j.stylesheets.push.apply(j.stylesheets,ht),v(j);const Ln={label:"Breadcrumb"};class ft extends x{constructor(...e){super(...e);this.messages={},this.ariaLabel=""}get navLabel(){return this.ariaLabel||{...Ln,...this.messages}.label}}w(ft,{publicProps:{messages:{config:0},ariaLabel:{config:0}}});const Dn=u(ft,{tmpl:$n,sel:"fandry-breadcrumb",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0}),Nn=k`<div class="price${0}"${2}><span class="amount${0}"${2}>$29</span><span class="period${0}"${2}>/mo</span></div>`,Rn=k`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${3}><path d="M20 6L9 17l-5-5"${3}/></svg>`,Vn=k`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${3}><path d="M22 12h-6l-2 3h-4l-2-3H2 M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"${3}/></svg>`,Fn=k`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${3}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6"${3}/></svg>`,On={classMap:{section:!0},key:0},Bn={classMap:{container:!0},key:1},qn={classMap:{gallery:!0},key:2},Hn={classMap:{pattern:!0},key:3},jn={classMap:{"pattern-head":!0},key:4},Un={key:5},Gn={classMap:{"pattern-title":!0},props:{level:"2"},key:7},Kn={props:{variant:"muted",size:"sm"},key:8},Wn={classMap:{demo:!0},key:9},Yn={props:{variant:"primary"},key:10},Qn={classMap:{"demo-title":!0,"price-heading":!0},props:{level:"3"},key:11},Xn={classMap:{"check-list":!0},key:14},Jn={props:{size:"sm"},key:16},Zn={props:{as:"span",size:"sm"},key:19},es={key:20},ts={classMap:{pattern:!0},key:21},as={classMap:{"pattern-head":!0},key:22},rs={key:23},ns={classMap:{"pattern-title":!0},props:{level:"2"},key:25},ss={props:{variant:"muted",size:"sm"},key:26},os={classMap:{demo:!0},key:27},is={classMap:{"demo-title":!0},props:{level:"3"},key:28},ls={props:{label:"Email",type:"email",placeholder:"you@company.com"},key:29},ds={props:{label:"Password",type:"password",placeholder:"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"},key:30},cs={classMap:{"form-row":!0},key:31},ps={props:{label:"Remember me"},key:32},hs={variant:"muted",href:"#"},fs={key:34},us={classMap:{pattern:!0},key:35},ms={classMap:{"pattern-head":!0},key:36},ys={key:37},bs={classMap:{"pattern-title":!0},props:{level:"2"},key:39},gs={props:{variant:"muted",size:"sm"},key:40},vs={classMap:{demo:!0},key:41},ks={classMap:{"demo-title":!0},props:{level:"3"},key:42},ws={classMap:{"setting-row":!0},key:43},xs={classMap:{"setting-copy":!0},key:44},_s={props:{as:"span"},key:45},Ss={props:{as:"span",size:"xs",variant:"muted"},key:46},zs={props:{checked:!0},key:47},Cs={key:48},Ms={classMap:{"setting-row":!0},key:49},Ts={classMap:{"setting-copy":!0},key:50},Ps={props:{as:"span"},key:51},Es={props:{as:"span",size:"xs",variant:"muted"},key:52},Is={key:53},As={key:54},$s={classMap:{"setting-row":!0},key:55},Ls={classMap:{"setting-copy":!0},key:56},Ds={props:{as:"span"},key:57},Ns={props:{as:"span",size:"xs",variant:"muted"},key:58},Rs={props:{checked:!0},key:59},Vs={classMap:{pattern:!0},key:60},Fs={classMap:{"pattern-head":!0},key:61},Os={key:62},Bs={classMap:{"pattern-title":!0},props:{level:"2"},key:64},qs={props:{variant:"muted",size:"sm"},key:65},Hs={classMap:{demo:!0,"empty-state":!0},key:66},js={classMap:{"empty-icon":!0},key:67},Us={props:{size:"lg"},key:68},Gs={classMap:{"demo-title":!0},props:{level:"3"},key:71},Ks={props:{variant:"muted",size:"sm"},key:72},Ws={props:{variant:"secondary"},key:73},Ys={classMap:{pattern:!0},key:74},Qs={classMap:{"pattern-head":!0},key:75},Xs={key:76},Js={classMap:{"pattern-title":!0},props:{level:"2"},key:78},Zs={props:{variant:"muted",size:"sm"},key:79},eo={classMap:{demo:!0},key:80},to={classMap:{"demo-title":!0},props:{level:"3"},key:81},ao={classMap:{"notif-list":!0},key:82},ro={props:{variant:"info"},key:83},no={props:{variant:"success",title:"Payment received"},key:84},so={props:{variant:"warning",title:"Low stock"},key:85},oo={classMap:{pattern:!0},key:86},io={classMap:{"pattern-head":!0},key:87},lo={key:88},co={classMap:{"pattern-title":!0},props:{level:"2"},key:90},po={props:{variant:"muted",size:"sm"},key:91},ho={classMap:{demo:!0},key:92},fo={classMap:{"demo-title":!0},props:{level:"3"},key:93},uo={classMap:{"team-list":!0},key:94},mo={"team-row":!0},yo={classMap:{"team-copy":!0},key:97},bo={props:{as:"span",size:"sm"},key:98},go={props:{as:"span",size:"xs",variant:"muted"},key:99},vo={classMap:{pattern:!0},key:101},ko={classMap:{"pattern-head":!0},key:102},wo={key:103},xo={classMap:{"pattern-title":!0},props:{level:"2"},key:105},_o={props:{variant:"muted",size:"sm"},key:106},So={classMap:{demo:!0},key:107},zo={classMap:{"demo-title":!0},props:{level:"3"},key:108},Co={classMap:{"file-list":!0},key:109},Mo={"file-row":!0},To={props:{size:"md"},key:111},Po={classMap:{"file-copy":!0},key:114},Eo={props:{as:"span",size:"sm"},key:115},Io={props:{as:"span",size:"xs",variant:"muted"},key:116},Ao={variant:"ghost",size:"sm"},$o={classMap:{pattern:!0},key:118},Lo={classMap:{"pattern-head":!0},key:119},Do={key:120},No={classMap:{"pattern-title":!0},props:{level:"2"},key:122},Ro={props:{variant:"muted",size:"sm"},key:123},Vo={classMap:{demo:!0},key:124},Fo={classMap:{"demo-title":!0},props:{level:"3"},key:125},Oo={props:{variant:"muted",size:"sm"},key:126},Bo={classMap:{checklist:!0},key:127},qo={props:{label:"Create your account",checked:!0,disabled:!0},key:128},Ho={props:{label:"Verify your email",checked:!0,disabled:!0},key:129},jo={props:{label:"Invite your team"},key:130},Uo={props:{label:"Place your first order"},key:131},Go={classMap:{pattern:!0},key:132},Ko={classMap:{"pattern-head":!0},key:133},Wo={key:134},Yo={classMap:{"pattern-title":!0},props:{level:"2"},key:136},Qo={props:{variant:"muted",size:"sm"},key:137},Xo={classMap:{demo:!0},key:138},Jo={props:{label:"Quick search",placeholder:"Search orders, products, people\u2026"},key:139},Zo={slotAssignment:"prefix",key:140},ei={classMap:{"search-results":!0},key:141},ti={"search-result":!0},ai={props:{as:"span",size:"sm"},key:143},ri={key:144},ni={classMap:{pattern:!0},key:145},si={classMap:{"pattern-head":!0},key:146},oi={key:147},ii={classMap:{"pattern-title":!0},props:{level:"2"},key:149},li={props:{variant:"muted",size:"sm"},key:150},di={classMap:{demo:!0},key:151},ci={classMap:{"demo-title":!0},props:{level:"3"},key:152},pi={classMap:{"kpi-row":!0},key:153},hi={kpi:!0},fi={props:{as:"span",size:"xs",variant:"muted"},key:155},ui={classMap:{"demo-title":!0},props:{level:"3"},key:156},mi={classMap:{pattern:!0},key:158},yi={classMap:{"pattern-head":!0},key:159},bi={key:160},gi={classMap:{"pattern-title":!0},props:{level:"2"},key:162},vi={props:{variant:"muted",size:"sm"},key:163},ki={classMap:{"crumb-nav":!0},props:{ariaLabel:"Folder path"},key:164},wi={classMap:{demo:!0},key:166},xi={classMap:{"demo-title":!0},props:{level:"3"},key:167},_i={props:{variant:"muted",size:"sm"},key:168};function Y(a,e,s,t){const{t:r,c:n,h:o,st:i,k:l,d,i:c,b:f}=a,{_m0:b,_m1:z,_m2:C}=t;return[o("section",On,[o("div",Bn,[o("div",qn,[o("div",Hn,[o("div",jn,[n("fandry-badge",S,Un,[r("01")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:6},[r("View source")])]),n("fandry-heading",y,Gn,[r("Pricing card")]),n("fandry-text",h,Kn,[r("A plan card with a badge, feature list, and single CTA.")]),n("fandry-card",M,Wn,[n("fandry-badge",S,Yn,[r("Popular")]),n("fandry-heading",y,Qn,[r("Pro")]),i(Nn,13),o("ul",Xn,c(e.pricingFeatures,function(p){return o("li",{key:l(15,p)},[n("fandry-icon",se,Jn,[i(Rn,18)]),n("fandry-text",h,Zn,[r(d(p))])])})),n("fandry-button",re,es,[r("Choose Pro")])])]),o("div",ts,[o("div",as,[n("fandry-badge",S,rs,[r("02")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:24},[r("View source")])]),n("fandry-heading",y,ns,[r("Login form")]),n("fandry-text",h,ss,[r("Inputs, a checkbox, and a link, wired together.")]),n("fandry-card",M,os,[n("fandry-heading",y,is,[r("Sign in")]),n("fandry-input",ge,ls),n("fandry-input",ge,ds),o("div",cs,[n("fandry-checkbox",ne,ps),n("fandry-link",m,{props:hs,key:33,on:b||(t._m0={click:f(e.handleNoopClick)})},[r("Forgot password?")])]),n("fandry-button",re,fs,[r("Sign in")])])]),o("div",us,[o("div",ms,[n("fandry-badge",S,ys,[r("03")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:38},[r("View source")])]),n("fandry-heading",y,bs,[r("Settings list")]),n("fandry-text",h,gs,[r("Label, description, and a switch, repeated with dividers.")]),n("fandry-card",M,vs,[n("fandry-heading",y,ks,[r("Notifications")]),o("div",ws,[o("div",xs,[n("fandry-text",h,_s,[r("Email alerts")]),n("fandry-text",h,Ss,[r("Get notified when an order ships.")])]),n("fandry-switch",ve,zs)]),n("fandry-divider",st,Cs),o("div",Ms,[o("div",Ts,[n("fandry-text",h,Ps,[r("SMS alerts")]),n("fandry-text",h,Es,[r("Text messages for urgent updates.")])]),n("fandry-switch",ve,Is)]),n("fandry-divider",st,As),o("div",$s,[o("div",Ls,[n("fandry-text",h,Ds,[r("Weekly digest")]),n("fandry-text",h,Ns,[r("A Monday summary of account activity.")])]),n("fandry-switch",ve,Rs)])])]),o("div",Vs,[o("div",Fs,[n("fandry-badge",S,Os,[r("04")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:63},[r("View source")])]),n("fandry-heading",y,Bs,[r("Empty state")]),n("fandry-text",h,qs,[r("Icon, heading, muted copy, and a way forward.")]),n("fandry-card",M,Hs,[o("div",js,[n("fandry-icon",se,Us,[i(Vn,70)])]),n("fandry-heading",y,Gs,[r("No invoices yet")]),n("fandry-text",h,Ks,[r("Invoices show up here once you place your first order.")]),n("fandry-button",re,Ws,[r("Browse Products")])])]),o("div",Ys,[o("div",Qs,[n("fandry-badge",S,Xs,[r("05")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:77},[r("View source")])]),n("fandry-heading",y,Js,[r("Notification list")]),n("fandry-text",h,Zs,[r("A stack of fandry-alert, each with its own variant.")]),n("fandry-card",M,eo,[n("fandry-heading",y,to,[r("Notifications")]),o("div",ao,[n("fandry-alert",ke,ro,[r("New comment on ticket #4821.")]),n("fandry-alert",ke,no,[r("Invoice INV-2044 is now paid.")]),n("fandry-alert",ke,so,[r("Valve Assembly is running low.")])])])]),o("div",oo,[o("div",io,[n("fandry-badge",S,lo,[r("06")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:89},[r("View source")])]),n("fandry-heading",y,co,[r("Team list")]),n("fandry-text",h,po,[r("Avatar, name, role, and a badge, data-driven with for:each.")]),n("fandry-card",M,ho,[n("fandry-heading",y,fo,[r("Team")]),o("div",uo,c(e.teamMembers,function(p){return o("div",{classMap:mo,key:l(95,p.key)},[n("fandry-avatar",gn,{props:{initials:p.initials,size:"sm"},key:96}),o("div",yo,[n("fandry-text",h,bo,[r(d(p.name))]),n("fandry-text",h,go,[r(d(p.role))])]),n("fandry-badge",S,{props:{variant:p.variant},key:100},[r(d(p.badge))])])}))])]),o("div",vo,[o("div",ko,[n("fandry-badge",S,wo,[r("07")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:104},[r("View source")])]),n("fandry-heading",y,xo,[r("Attachment list")]),n("fandry-text",h,_o,[r("File icon, filename, size, and a remove action.")]),n("fandry-card",M,So,[n("fandry-heading",y,zo,[r("Attachments")]),o("div",Co,c(e.files,function(p){return o("div",{classMap:Mo,key:l(110,p.key)},[n("fandry-icon",se,To,[i(Fn,113)]),o("div",Po,[n("fandry-text",h,Eo,[r(d(p.name))]),n("fandry-text",h,Io,[r(d(p.size))])]),n("fandry-button",re,{props:Ao,key:117,on:z||(t._m1={click:f(e.handleNoopClick)})},[r("Remove")])])}))])]),o("div",$o,[o("div",Lo,[n("fandry-badge",S,Do,[r("08")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:121},[r("View source")])]),n("fandry-heading",y,No,[r("Onboarding checklist")]),n("fandry-text",h,Ro,[r("Completed steps locked, the rest genuinely checkable.")]),n("fandry-card",M,Vo,[n("fandry-heading",y,Fo,[r("Get started")]),n("fandry-text",h,Oo,[r("2 of 4 steps complete")]),o("div",Bo,[n("fandry-checkbox",ne,qo),n("fandry-checkbox",ne,Ho),n("fandry-checkbox",ne,jo),n("fandry-checkbox",ne,Uo)])])]),o("div",Go,[o("div",Ko,[n("fandry-badge",S,Wo,[r("09")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:135},[r("View source")])]),n("fandry-heading",y,Yo,[r("Search bar")]),n("fandry-text",h,Qo,[r("fandry-input's prefix slot plus a static results list.")]),n("fandry-card",M,Xo,[n("fandry-input",ge,Jo,[o("span",Zo,[r("\u{1F50D}")])]),o("div",ei,c(e.searchResults,function(p){return o("div",{classMap:ti,key:l(142,p.key)},[n("fandry-text",h,ai,[r(d(p.label))]),n("fandry-badge",S,ri,[r(d(p.badge))])])}))])]),o("div",ni,[o("div",si,[n("fandry-badge",S,oi,[r("10")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:148},[r("View source")])]),n("fandry-heading",y,ii,[r("KPI row")]),n("fandry-text",h,li,[r("Three stat tiles with a trend badge each.")]),n("fandry-card",M,di,[n("fandry-heading",y,ci,[r("This month")]),o("div",pi,c(e.kpis,function(p){return o("div",{classMap:hi,key:l(154,p.key)},[n("fandry-text",h,fi,[r(d(p.label))]),n("fandry-heading",y,ui,[r(d(p.value))]),n("fandry-badge",S,{props:{variant:p.variant},key:157},[r(d(p.change))])])}))])]),o("div",mi,[o("div",yi,[n("fandry-badge",S,bi,[r("11")]),n("fandry-link",m,{props:{href:e.sourceUrl,target:"_blank",variant:"muted"},key:161},[r("View source")])]),n("fandry-heading",y,gi,[r("Breadcrumb navigation")]),n("fandry-text",h,vi,[r("Each crumb swaps the card below \u2014 fandry-breadcrumb driving real state.")]),n("fandry-breadcrumb",Dn,ki,c(e.crumbItems,function(p){return n("fandry-breadcrumb-item",Tn,{attrs:{"data-key":p.key},props:{href:"#",current:p.current},key:l(165,p.key),on:C||(t._m2={click:f(e.handleCrumbClick)})},[r(d(p.label))])})),n("fandry-card",M,wi,[n("fandry-heading",y,xi,[r(d(e.activePage.title))]),n("fandry-text",h,_i,[r(d(e.activePage.body))])])])])])])]}var Si=g(Y);Y.stylesheets=[],Y.stylesheetToken="lwc-52k25qoua6k",Y.legacyStylesheetToken="fandryui-exampleGallery_exampleGallery",Ge&&Y.stylesheets.push.apply(Y.stylesheets,Ge),v(Y);class ut extends P{constructor(...e){super(...e);this.sourceUrl="https://github.com/rahulgawale/fandryui/blob/main/src/modules/fandryui/exampleGallery/exampleGallery.html",this.pricingFeatures=["Unlimited components","Priority support","Custom theming"],this.teamMembers=[{key:"ada",initials:"AL",name:"Ada Lovelace",role:"Engineer",badge:"Admin",variant:"primary"},{key:"grace",initials:"GH",name:"Grace Hopper",role:"Engineer",badge:"Member",variant:"default"},{key:"alan",initials:"AT",name:"Alan Turing",role:"Researcher",badge:"Member",variant:"default"}],this.files=[{key:"report",name:"quarterly-report.pdf",size:"2.4 MB"},{key:"warranty",name:"warranty-terms.docx",size:"640 KB"}],this.kpis=[{key:"revenue",label:"Revenue",value:"$84,200",change:"+12%",variant:"success"},{key:"customers",label:"New customers",value:"38",change:"+4%",variant:"success"},{key:"churn",label:"Churn",value:"1.2%",change:"+0.3%",variant:"danger"}],this.searchResults=[{key:"order",label:"#10482 \u2014 Industrial Pump",badge:"Order"},{key:"person",label:"Ada Lovelace",badge:"Person"},{key:"product",label:"Filter Kit",badge:"Product"}],this.crumbPages=[{key:"documents",label:"Documents",title:"Documents",body:"Every file synced to your account, organized by project."},{key:"projects",label:"Projects",title:"Projects",body:"One folder per active project across the team."},{key:"redesign",label:"Redesign",title:"Website Redesign",body:"Design files, briefs, and assets for the Q3 site redesign."}],this.activeCrumbKey="redesign"}get crumbItems(){return this.crumbPages.map(e=>({...e,current:e.key===this.activeCrumbKey}))}get activePage(){return this.crumbPages.find(e=>e.key===this.activeCrumbKey)??this.crumbPages[0]}handleNoopClick(e){e.preventDefault()}handleCrumbClick(e){e.preventDefault();const s=e.currentTarget.dataset.key;s&&(this.activeCrumbKey=s)}}w(ut,{fields:["sourceUrl","pricingFeatures","teamMembers","files","kpis","searchResults","crumbPages","activeCrumbKey"]});const zi=u(ut,{tmpl:Si,sel:"fandryui-example-gallery",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Ci(a,e,s){var t=a?"["+a+"]":"";return".button-link"+t+`::part(link) {display: inline-flex;align-items: center;height: var(--_fd-control-height-lg);padding: 0 var(--_fd-space-5);border: var(--_fd-border-width) solid hsl(var(--_fd-border));border-radius: var(--_fd-radius-md);background: hsl(var(--_fd-bg));color: hsl(var(--_fd-text));font-size: var(--_fd-font-size-md);font-weight: var(--_fd-font-weight-medium);line-height: 1;text-decoration: none;transition: background-color var(--_fd-duration-fast) ease,
 box-shadow var(--_fd-duration-fast) var(--_fd-ease-standard);}.button-link--primary`+t+"::part(link) {border-color: transparent;background: hsl(var(--_fd-primary));color: hsl(var(--_fd-primary-foreground));}.button-link::part(link):hover"+t+" {filter: none;}@media (hover: hover) {.button-link::part(link):hover"+t+" {background: hsl(var(--_fd-bg-muted));}.button-link--primary::part(link):hover"+t+" {background: hsl(var(--_fd-primary));filter: brightness(var(--_fd-hover-brightness));}}.button-link::part(link):active"+t+" {transform: translateY(1px);}"}var Mi=[Ci];function Ti(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;}.cta"+t+" {padding: calc(var(--fd-space-6) * 2) 0;text-align: center;background: radial-gradient(circle at 50% 0%, hsl(var(--site-primary) / 0.08), transparent 60%);border-top: 1px solid var(--fd-color-border);}.container"+t+" {max-width: 34rem;margin: 0 auto;padding: 0 var(--fd-space-6);display: flex;flex-direction: column;align-items: center;gap: var(--fd-space-3);}.cta-row"+t+" {display: flex;gap: var(--fd-space-3);flex-wrap: wrap;justify-content: center;margin-top: var(--fd-space-2);}"}var mt=[Fe,Mi,Ti];const Pi=k`<code${3}>fandry-*</code>`,Ei={classMap:{cta:!0},key:0},Ii={classMap:{container:!0},key:1},Ai={props:{level:"2"},key:2},$i={props:{variant:"muted"},key:3},Li={classMap:{"cta-row":!0},key:6},Di={classMap:{"button-link":!0,"button-link--primary":!0},props:{href:"/components/"},key:7},Ni={classMap:{"button-link":!0},props:{href:"https://github.com/rahulgawale/fandryui",target:"_blank"},key:8};function Q(a,e,s,t){const{t:r,c:n,st:o,h:i}=a;return[i("section",Ei,[i("div",Ii,[n("fandry-heading",y,Ai,[r("Ready to build?")]),n("fandry-text",h,$i,[r("Every pattern above is just "),o(Pi,5),r(" primitives, composed. Grab the components and start.")]),i("div",Li,[n("fandry-link",m,Di,[r("Browse Components")]),n("fandry-link",m,Ni,[r("View on GitHub")])])])])]}var Ri=g(Q);Q.stylesheets=[],Q.stylesheetToken="lwc-5a15g8bv0bl",Q.legacyStylesheetToken="fandryui-ctaBanner_ctaBanner",mt&&Q.stylesheets.push.apply(Q.stylesheets,mt),v(Q);class Vi extends P{}const Fi=u(Vi,{tmpl:Ri,sel:"fandryui-cta-banner",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});function Oi(a,e,s){var t=a?"["+a+"]":"",r=a?"["+a+"-host]":"";return(e?":host {":r+" {")+"display: block;border-top: 1px solid var(--fd-color-border);margin-top: var(--fd-space-6);}.container"+t+" {max-width: 72rem;margin: 0 auto;padding: var(--fd-space-5) var(--fd-space-6);display: flex;align-items: center;justify-content: space-between;gap: var(--fd-space-4);flex-wrap: wrap;}.links"+t+" {display: flex;align-items: center;flex-wrap: wrap;gap: var(--fd-space-2) var(--fd-space-4);}@media (max-width: 40rem) {.container"+t+" {padding: var(--fd-space-4);}}"}var yt=[Oi];const Bi={classMap:{footer:!0},key:0},qi={classMap:{container:!0},key:1},Hi={props:{as:"span",size:"sm",variant:"muted"},key:2},ji={classMap:{links:!0},key:3},Ui={props:{href:"/why-fandry/",variant:"muted"},key:4},Gi={props:{href:"/getting-started/",variant:"muted"},key:5},Ki={props:{href:"/examples/",variant:"muted"},key:6},Wi={props:{href:"/components/",variant:"muted"},key:7},Yi={props:{href:"/blocks/",variant:"muted"},key:8},Qi={props:{href:"https://github.com/rahulgawale/fandryui",target:"_blank",variant:"muted"},key:9},Xi={props:{href:"https://www.youtube.com/@forcetrails",target:"_blank",variant:"muted"},key:10};function X(a,e,s,t){const{d:r,t:n,c:o,h:i}=a;return[i("footer",Bi,[i("div",qi,[o("fandry-text",h,Hi,[n("\xA9 "+r(e.year)+" Fandry UI \xB7 MIT License")]),i("div",ji,[o("fandry-link",m,Ui,[n("Why Fandry")]),o("fandry-link",m,Gi,[n("Get started")]),o("fandry-link",m,Ki,[n("Examples")]),o("fandry-link",m,Wi,[n("Components")]),o("fandry-link",m,Yi,[n("Blocks")]),o("fandry-link",m,Qi,[n("GitHub")]),o("fandry-link",m,Xi,[n("YouTube")])])])])]}var Ji=g(X);X.stylesheets=[],X.stylesheetToken="lwc-3atbjjo9jl4",X.legacyStylesheetToken="fandryui-siteFooter_siteFooter",yt&&X.stylesheets.push.apply(X.stylesheets,yt),v(X);class Zi extends P{get year(){return new Date().getFullYear()}}const el=u(Zi,{tmpl:Ji,sel:"fandryui-site-footer",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0}),tl={key:0},al={key:1},rl={props:{pageTitle:"11 patterns, built from these primitives",subtitle:"Real, interactive UI built entirely from `fandry-*` components, not screenshots. Retheme them with tokens to make them your own."},key:2},nl={key:3},sl={key:4},ol={key:5};function J(a,e,s,t){const{c:r,h:n}=a;return[r("fandryui-site-header",La,tl),n("main",al,[r("fandryui-page-intro",dr,rl),r("fandryui-example-gallery",zi,nl),r("fandryui-cta-banner",Fi,sl)]),r("fandryui-site-footer",el,ol)]}var il=g(J);J.stylesheets=[],J.stylesheetToken="lwc-175l6qtgr6f",J.legacyStylesheetToken="fandryui-examples_examples",we&&J.stylesheets.push.apply(J.stylesheets,we),v(J);class ll extends P{}const dl=u(ll,{tmpl:il,sel:"fandryui-examples",apiVersion:66,enableSyntheticElementInternals:!0,enablePrivateMethods:!0});export{dl as default};
