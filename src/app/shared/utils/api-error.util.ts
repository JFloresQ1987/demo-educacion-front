import { MessageService } from 'primeng/api';

export const handleApiError = (
  messageService: MessageService,
  err: any,
  summary = 'Validación'
) => {
  const apiError = err?.error;
  const message = apiError?.message ?? 'Error inesperado';
  const errors: string[] = apiError?.errors ?? [];

  const detail = errors.length ? `${message}\n\n• ${errors.join('\n• ')}` : message;

  messageService.add({
    severity: 'error',
    summary,
    detail,
    life: 6000,
  });
};
