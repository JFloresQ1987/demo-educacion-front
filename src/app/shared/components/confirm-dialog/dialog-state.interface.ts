import { ConfirmDialogConfig } from './confirm-dialog.config';

export interface DialogState {
  visible: boolean;
  reason: string;
  config: ConfirmDialogConfig;
  action?: () => void;
  // action?: DialogAction;
}

// export type DialogAction = (reason?: string) => void | Promise<void>;
