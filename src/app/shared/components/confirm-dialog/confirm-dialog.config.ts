export interface ConfirmDialogConfig {
  title: string;
  message: string;
  confirmLabel?: string;
  confirmSeverity?: 'danger' | 'info' | 'success' | 'secondary' | 'primary';
  confirmIcon?: string;
  cancelIcon?: string;
  requireReason?: boolean;
}
