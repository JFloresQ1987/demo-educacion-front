export interface PaginatedResponse<T> {
  data: {
    items: T[];
    meta: {
      total: number;
      page: number;
      limit: number;
      pages: number;
    };
  };
  success: boolean;
  message: string;
  status: number;
}
