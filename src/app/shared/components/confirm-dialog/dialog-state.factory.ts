import { ConfirmDialogConfig } from './confirm-dialog.config';
import { DialogState } from './dialog-state.interface';

const DEFAULT_CONFIG: ConfirmDialogConfig = {
  title: 'Confirmación',
  message: '¿Está seguro de realizar esta acción?',
  confirmLabel: 'Confirmar',
  confirmSeverity: 'info',
  requireReason: true,
};

export const createDialogState = (config: Partial<ConfirmDialogConfig> = {}): DialogState => ({
  visible: false,
  reason: '',
  config: { ...DEFAULT_CONFIG, ...config },
});
