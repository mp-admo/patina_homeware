/**
 * Product window: opens from a card and hands over to the inquiry dialog.
 */
import { enableDialogClose } from './dialog';

document.querySelectorAll<HTMLElement>('[data-product-open]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const dialog = document.getElementById(`product-${trigger.dataset.productOpen}`);
    if (dialog instanceof HTMLDialogElement) dialog.showModal();
  });
});

document.querySelectorAll<HTMLDialogElement>('[data-product-dialog]').forEach((dialog) => {
  enableDialogClose(dialog);

  // Close first; the inquiry script then opens its own dialog for the same click.
  dialog.querySelector('[data-inquire]')?.addEventListener('click', () => dialog.close());
});
