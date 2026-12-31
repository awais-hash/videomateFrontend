export interface ApiResponse<T> {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
}
export interface ApiErrorResponse {
  success: false,
  statusCode: number,
  message: string,
  errors : (string | { field: string, message: string})
}