/**
 * Media image examples
 *
 * Demonstrate the library viewer with the documentation's local photos.
 * @package materialize-docs
 */

/**
 * Dependances
 */
import { IframePreview, ImageViewer, Materialbox } from "kmaterialize";

// Use the library toolbar for the local email example
const preview = IframePreview.init(document.querySelector<HTMLElement>("#message-preview")!);

// Restore the original template before replacing this module
if (import.meta.hot) {
  // Release the frame and toolbar listeners
  import.meta.hot.dispose(() => preview.destroy());
}

// Use the instance initialized by the shared documentation entry point
document.querySelector("#open-materialbox").addEventListener("click", () => {
  // Enlarge the single image without a toolbar
  Materialbox.getInstance(document.querySelector<HTMLElement>("#media-simple")).open();
});

// Locate the thumbnail gallery
const gallery = document.querySelector<HTMLElement>("#viewer-gallery");

// Enhance the same links that remain usable without JavaScript
const dispose = ImageViewer.gallery(gallery);

// Release listeners and the active preview on module replacement
if (import.meta.hot) {
  // Use the library's gallery lifetime
  import.meta.hot.dispose(dispose);
}

// Reuse the comparison image for its explicit button
const advanced = document.querySelector<HTMLAnchorElement>("#media-advanced");

// Open the corresponding live thumbnail from the comparison example
const matching = gallery.querySelector<HTMLAnchorElement>('a[href="' + advanced.getAttribute("href") + '"]');

// Start the toolbar example on the matching photo
document.querySelector("#open-viewer").addEventListener("click", () => matching.click());

// Preserve browser shortcuts on the comparison link
advanced.addEventListener("click", event => {
  // Leave modified clicks to the browser
  if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
    // Stay on the Media page
    event.preventDefault();

    // Reuse the gallery's preview action
    matching.click();
  }
});

// Demonstrate the single-image layout without gallery controls
document.querySelector("#viewer-single").addEventListener("click", () => {
  // Reuse the first photo independently of the gallery
  const first = gallery.querySelector<HTMLAnchorElement>("a.image-viewer-thumbnail");

  // Supply a single original
  void ImageViewer.open({
    items: [{
      src: first.href,
      name: first.pathname.split("/").pop(),
      title: first.dataset.title,
      alt: first.querySelector("img").alt
    }]
  });
});
