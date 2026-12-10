/**
 * Close a dialog by its [data-dialog-close] button or a backdrop click.
 */
export function enableDialogClose(dialog: HTMLDialogElement): void {
  // A text selection that merely ends outside the dialog must not close it.
  let pressedOnBackdrop = false;

  dialog.addEventListener('pointerdown', (event) => {
    pressedOnBackdrop = event.target === dialog;
  });

  dialog.addEventListener('click', (event) => {
    const isBackdrop = pressedOnBackdrop && event.target === dialog;
    const isCloseButton = (event.target as Element).closest('[data-dialog-close]');
    if (isBackdrop || isCloseButton) dialog.close();
  });
}
