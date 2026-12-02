import { buildRegisterSchema, loginSchema, type RegisterForm } from '@/schemas/auth.schema'

const TODAY = new Date(2026, 11, 2)
const schema = buildRegisterSchema(TODAY)

const valid: RegisterForm = {
  firstName: 'Ana Lucía',
  lastName: 'Pérez',
  documentType: 'DNI',
  documentNumber: '11223344',
  birthDate: '20/05/1995',
  phone: '987111222',
  email: 'ana@correo.com',
  password: 'Clave2026',
  acceptTerms: true,
}

async function errorFor(values: Partial<RegisterForm>, path: keyof RegisterForm) {
  try {
    await schema.validateAt(path, { ...valid, ...values })
    return null
  } catch (error) {
    return (error as Error).message
  }
}

describe('registerSchema', () => {
  it('acepta datos válidos', async () => {
    await expect(schema.isValid(valid)).resolves.toBe(true)
  })

  it('rechaza nombres con números o caracteres especiales', async () => {
    expect(await errorFor({ firstName: 'Ana1' }, 'firstName')).toMatch(/Solo se permiten letras/)
    expect(await errorFor({ lastName: 'Pérez-Gómez' }, 'lastName')).toMatch(/Solo se permiten letras/)
  })

  it.each([
    ['DNI', '1234567', 'El DNI debe tener 8 dígitos'],
    ['CE', '12345678', 'El CE debe tener 9 dígitos'],
    ['PASAPORTE', 'AB12', 'El pasaporte debe tener entre 8 y 15 caracteres alfanuméricos'],
  ] as const)('valida el documento %s', async (documentType, documentNumber, message) => {
    expect(await errorFor({ documentType, documentNumber }, 'documentNumber')).toBe(message)
  })

  it('acepta CE y pasaporte con el formato correcto', async () => {
    expect(await errorFor({ documentType: 'CE', documentNumber: '123456789' }, 'documentNumber')).toBeNull()
    expect(await errorFor({ documentType: 'PASAPORTE', documentNumber: 'AB1234567' }, 'documentNumber')).toBeNull()
  })

  it('solo permite mayores de edad', async () => {
    expect(await errorFor({ birthDate: '03/12/2008' }, 'birthDate')).toBe('Debes ser mayor de edad para registrarte')
    expect(await errorFor({ birthDate: '02/12/2008' }, 'birthDate')).toBeNull()
    expect(await errorFor({ birthDate: '31/02/1990' }, 'birthDate')).toMatch(/fecha válida/)
  })

  it('valida teléfono de 9 dígitos y correo', async () => {
    expect(await errorFor({ phone: '98711122' }, 'phone')).toBe('El celular debe tener 9 dígitos')
    expect(await errorFor({ email: 'ana@' }, 'email')).toBe('Ingresa un correo electrónico válido')
  })

  it('exige aceptar los términos', async () => {
    expect(await errorFor({ acceptTerms: false }, 'acceptTerms')).toBe('Debes aceptar los términos y condiciones')
  })
})

describe('loginSchema', () => {
  it('requiere correo válido y contraseña', async () => {
    await expect(loginSchema.isValid({ email: 'demo@kambista.com', password: 'x' })).resolves.toBe(true)
    await expect(loginSchema.isValid({ email: 'demo', password: 'x' })).resolves.toBe(false)
    await expect(loginSchema.isValid({ email: 'demo@kambista.com', password: '' })).resolves.toBe(false)
  })
})
