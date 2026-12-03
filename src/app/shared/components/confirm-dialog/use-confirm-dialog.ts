// import { signal } from '@angular/core';
// import { createDialogState } from './dialog-state.factory';
// import { ConfirmDialogConfig } from './confirm-dialog.config';
// import { DialogAction } from './dialog-state.interface';

// export function useConfirmDialog() {
//   const dialog = signal(createDialogState());

//   function open(config: Partial<ConfirmDialogConfig>, action: DialogAction): void {
//     dialog.set({
//       ...createDialogState(config),
//       visible: true,
//       action,
//     });
//   }

//   function confirm(): void {
//     const state = dialog();
//     dialog.update((d) => ({ ...d, visible: false }));

//     Promise.resolve(state.action?.(state.reason));
//   }

//   function cancel(): void {
//     dialog.set(createDialogState(dialog().config));
//   }

//   function updateReason(reason: string): void {
//     dialog.update((d) => ({ ...d, reason }));
//   }

//   return {
//     dialog,
//     open,
//     confirm,
//     cancel,
//     updateReason,
//   };
// }
