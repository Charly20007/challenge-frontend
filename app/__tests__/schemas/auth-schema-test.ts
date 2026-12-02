import { buildPersonalDataSchema, credentialsSchema, loginSchema, type PersonalDataForm } from '@/schemas/auth.schema'

const TODAY = new Date(2026, 11, 2)
const schema = buildPersonalDataSchema(TODAY)

const valid: PersonalDataForm = {
  fullName: 'Ana Lucía Pérez',
  documentType: 'DNI',
  documentNumber: '11223344',
  phone: '987111222',
  birthDate: '20/05/1995',
  previousExchangePlace: '',
  acceptTerms: true,
  acceptDataPolicy: true,
}

async function errorFor(values: Partial<PersonalDataForm>, path: keyof PersonalDataForm) {
  try {
    await schema.validateAt(path, { ...valid, ...values })
    return null
  } catch (error) {
    return (error as Error).message
  }
}

describe('personalDataSchema (Completa tus datos)', () => {
  it('acepta datos válidos', async () => {
    await expect(schema.isValid(valid)).resolves.toBe(true)
  })

  it('valida el nombre completo', async () => {
    expect(await errorFor({ fullName: 'Ana1 Pérez' }, 'fullName')).toMatch(/Solo se permiten letras/)
    expect(await errorFor({ fullName: 'Ana' }, 'fullName')).toBe('Ingresa tus nombres y apellidos')
  })

  it('exige elegir el tipo de documento', async () => {
    expect(await errorFor({ documentType: undefined }, 'documentType')).toBe('Selecciona el tipo de documento')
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

  it('valida el celular de 9 dígitos', async () => {
    expect(await errorFor({ phone: '98711122' }, 'phone')).toBe('El celular debe tener 9 dígitos')
  })

  it('exige aceptar términos y política de datos', async () => {
    expect(await errorFor({ acceptTerms: false }, 'acceptTerms')).toBe('Debes aceptar los términos y condiciones')
    expect(await errorFor({ acceptDataPolicy: false }, 'acceptDataPolicy')).toBe('Debes aceptar la política de tratamiento de datos')
  })
})

describe('credentialsSchema (Crea tu cuenta)', () => {
  it('valida correo, contraseña y confirmación', async () => {
    await expect(credentialsSchema.isValid({ email: 'ana@correo.com', password: 'Clave2026', confirmPassword: 'Clave2026' })).resolves.toBe(true)
    await expect(
      credentialsSchema.validateAt('confirmPassword', { email: 'ana@correo.com', password: 'Clave2026', confirmPassword: 'Otra2026' }),
    ).rejects.toThrow('Las contraseñas no coinciden')
    await expect(credentialsSchema.validateAt('password', { email: '', password: 'corta', confirmPassword: '' })).rejects.toThrow(/8 caracteres/)
    await expect(credentialsSchema.validateAt('email', { email: 'ana@', password: '', confirmPassword: '' })).rejects.toThrow(
      'Ingresa un correo electrónico válido',
    )
  })
})

describe('loginSchema', () => {
  it('requiere correo válido y contraseña', async () => {
    await expect(loginSchema.isValid({ email: 'demo@kambista.com', password: 'x' })).resolves.toBe(true)
    await expect(loginSchema.isValid({ email: 'demo', password: 'x' })).resolves.toBe(false)
    await expect(loginSchema.isValid({ email: 'demo@kambista.com', password: '' })).resolves.toBe(false)
  })
})
