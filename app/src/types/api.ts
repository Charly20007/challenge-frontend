export type APIErrorName =
  | 'DUPLICATE_DNI'
  | 'INVALID_PHONE'
  | 'INVALID_CREDENTIALS'
  | 'DUPLICATE_EMAIL'
  | 'SERVER_ERROR'

export interface APIError {
  success: false
  data: {
    name: APIErrorName
    title: string
    message: string
  }
}

export interface APISuccess<T> {
  success: true
  data: T
}

export type APIResponse<T> = APISuccess<T> | APIError
