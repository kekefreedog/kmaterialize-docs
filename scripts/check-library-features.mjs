import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const root = resolve(dirname(require.resolve('kmaterialize')), '../..');
const types = readFileSync(resolve(root, 'dist/js/materialize.d.ts'), 'utf8');
// Require every library component presented in the documentation.
const required = ['IframePreview', 'IframePreviewOptions', 'copyContent', 'CopyFormat', 'FloatingPopupOptions', 'PopupBounds', 'ImageViewer', 'ImageViewerItem', 'ImageViewerContext', 'ImageViewerOptions', 'TomSelectField', 'CookieConsent', 'CookieConsentOptions', 'CookieConsentLabels', 'CookieTranslation', 'CookieCloseReason', 'CookieFallbackReason', 'CookieConsentStorage', 'CookieCategory', 'CookiePreferences', 'ScreenplayEditor', 'ScriptEditor', 'Storyboard', 'RangeInterval', 'RangeIntervalOptions', 'CodeCard', 'PasswordInput', 'TinyNavbar', 'NavbarAutoHide', 'Gantt', 'Editor', 'CrazyLoading', 'CrazyButton', 'Kmcomponent', 'OrgChart', 'initMaterialButtons', 'initListChecklist', 'enableCardHandles', 'RichTextarea', 'OtpInput', 'MaskitoInput', 'initNavbarScroll'];
const missing = required.filter(name => !new RegExp(`\\b${name}\\b`).test(types));
// Verify new methods before presenting examples from a newer release
for (const method of ['floating', 'gallery']) {
  // Check declarations without executing the browser bundle
  if (!types.includes('static ' + method + '(')) {
    // Identify the missing entry point
    missing.push(method);
  }
}

// Require the reusable search API before publishing its documentation.
for (const name of ['SearchInput', 'SearchInputOptions']) {
  // Report missing search exports from an older installed release.
  if (!new RegExp(`\\b${name}\\b`).test(types)) {
    // Include the missing public API in the build error.
    missing.push(name);
  }
}
if (!/static clickConfirm\(/.test(types)) missing.push('Popup.clickConfirm');
if (!/static steps[<(]/.test(types)) missing.push('Popup.steps');
if (!/waitForConfirmation</.test(types)) missing.push('PopupStepContext.waitForConfirmation');
const css = readFileSync(resolve(root, 'dist/css/materialize.css'), 'utf8');
// Require the search control's library-owned styles.
if (!css.includes('.search-input-status')) {
  // Reject builds that would display an unstyled search control.
  missing.push('.search-input-status');
}
// Verify reusable component styling ships with the installed library.
for (const selector of ['.tab-freeze-left', '.tab-freeze-right', '.iframe-preview', '.popup-floating', '.image-viewer-gallery', '.chip-sm', '.list-expandable', '.progress-ring', '.toolbar-compact', 'data-select-compact', '.image-viewer-toolbar', '.image-viewer-frame', '.cookie-consent-language', '.cookie-consent', '.screenplay-editor', '.script-editor', '.storyboard', '.range-interval', '.range-control', '.range-control-readout', '.range-outside', '.code-card', '.footer-layout', '.footer-fixed', '.timeline', '.timeline-event', '.timeline-content', '.timeline-badge', '.timeline-left', '.navbar-tiny', '.navbar-hide-on-scroll', '.editor-workspace', '.switch-with-icon', '.tabs-fill', '.radio-group-horizontal', '.m3-rail', '.navbar-scroll', '.navbar-search-toolbar', '.rich-textarea', '.otp-input-slot']) {
  if (!css.includes(selector)) missing.push(selector);
}
for (const file of ['dist/js/tippy.mjs', 'dist/js/tippy.d.ts', 'sass/enhancement/spreadsheet.scss']) {
  if (!existsSync(resolve(root, file))) missing.push(file);
}
if (missing.length) {
  throw new Error(`The installed kmaterialize does not provide documented features: ${missing.join(', ')}. Build/link the updated library for development, or publish/install its release before building published docs.`);
}
for (const folder of ['src/components', 'src/enhancement']) {
  if (existsSync(resolve(folder))) throw new Error(`${folder} must live in kmaterialize; keep only examples in the documentation repository.`);
}
console.log('Documentation features are provided by the installed kmaterialize package.');
