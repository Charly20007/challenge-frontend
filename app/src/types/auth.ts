export type DocumentType = 'DNI' | 'CE' | 'PASAPORTE'

export interface LoginPayload {
  email: string
  password: string
}

export interface Credentials {
  email: string
  password: string
}

/** Datos personales del onboarding ("Completa tus datos"). */
export interface PersonalData {
  fullName: string
  documentType: DocumentType
  documentNumber: string
  phone: string
  /** Formato DD/MM/AAAA */
  birthDate: string
  previousExchangePlace?: string
}

export type RegisterPayload = Credentials & PersonalData

export interface User {
  id: string
  fullName: string
  firstName: string
  email: string
  documentType: DocumentType
  documentNumber: string
  phone: string
}
