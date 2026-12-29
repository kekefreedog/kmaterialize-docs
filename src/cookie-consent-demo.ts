/**
 * Cookie consent demo
 *
 * Show saved choices without connecting any optional services.
 * @package materialize-docs
 * @author kekefreedog <kevin.zarshenas@gmail.com>
 * @copyright 2026 Kévin Zarshenas
 */

/**
 * Dependances
 */
import { CookieConsent } from "kmaterialize";

// Locate the accessible decision summary
const summary = document.querySelector<HTMLElement>("#cookie-demo-status")!;

// Show the most recent framework notification separately from the saved choices
const activity = document.querySelector<HTMLElement>("#cookie-demo-event")!;

// Use a separate key so this exercise cannot change site preferences
const consent = CookieConsent.init({
  storageKey: "kmaterialize.docs.cookie-demo",
  autoOpen: false,
  showLanguageSelector: true,
  translations: {
    en: {
      labels: {
        description: "Try these sample settings. This demo remembers your choices in this browser without loading any trackers.",
      },
    },
    fr: {
      labels: {
        description: "Essayez ces réglages. Cette démo mémorise vos choix dans ce navigateur sans charger de traceurs.",
      },
      categories: {
        analytics: { label: "Mesure d’audience", description: "Identifier les pages les plus consultées." },
        video: { label: "Vidéos intégrées", description: "Autoriser la lecture de vidéos depuis un service externe." },
      },
    },
  },
  categories: [
    { id: "analytics", label: "Analytics", description: "See which pages visitors use most." },
    { id: "video", label: "Embedded videos", description: "Allow an external player to load videos." },
  ],
  onClose(reason) {
    // Surface the final dialog action and effective language
    activity.textContent = "onClose(" + reason + ") · " + consent.language;
  },
  onReset() {
    // Demonstrate a reset independently of a dialog action
    activity.textContent = "onReset()";
  },
  onFallback(reason) {
    // Surface unavailable browser features without granting any permissions
    activity.textContent = "onFallback(" + reason + ")";
  },
  onChange(choices, persisted) {
    // Describe each optional service independently
    const analytics = choices?.analytics ? "on" : "off";

    // Read the second purpose from the same decision
    const video = choices?.video ? "on" : "off";

    // Distinguish an explicit refusal from the initial state
    const status = !choices
      ? "No choice yet."
      : persisted
        ? "Saved in this browser."
        : "Stored in memory only.";

    // Report the initial state and changes to assistive technology
    summary.textContent = status + " Analytics " + analytics + ". Embedded videos " + video + ".";
  },
});

// Let visitors review a saved decision at any time
document.querySelector("#cookie-demo-open")!.addEventListener("click", () => consent.open());

// Clear only the demo preferences
document.querySelector("#cookie-demo-reset")!.addEventListener("click", () => consent.reset());
