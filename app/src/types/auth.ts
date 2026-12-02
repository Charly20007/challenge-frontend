export type DocumentType = 'DNI' | 'CE' | 'PASAPORTE'

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  firstName: string
  lastName: string
  documentType: DocumentType
  documentNumber: string
  /** Formato DD/MM/AAAA */
  birthDate: string
  phone: string
  email: string
  password: string
}

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  documentType: DocumentType
  documentNumber: string
  phone: string
}
