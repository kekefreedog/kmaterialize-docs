/**
 * Circular progress example
 * @package materialize-docs
 */

/**
 * Dependances
 */
import { createTooltip } from "kmaterialize/tippy";

// Anchor the review status to the progress button
const review = createTooltip(document.querySelector<HTMLElement>("#review-progress"), {
  content: "1 file still needs approval.",
  placement: "top",
});

// Dispose of the tooltip when the example reloads
if (import.meta.hot) {
  // Release the trigger and its document listeners
  import.meta.hot.dispose(() => review.destroy());
}
