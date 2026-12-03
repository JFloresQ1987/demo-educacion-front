import { MessageService } from 'primeng/api';

export function showSuccess(messageService: MessageService, detail: string): void {
  messageService.add({
    severity: 'success',
    summary: 'Mensaje de éxito',
    detail,
  });
}
