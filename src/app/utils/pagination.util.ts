import { TablePageEvent } from 'primeng/table';

export function getPageFromEvent(event: TablePageEvent): number {
  return event.first / event.rows + 1;
}
