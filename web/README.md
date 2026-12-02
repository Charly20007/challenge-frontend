# Prueba Técnica Web - Nuxt

Desarrollar una aplicación web de cambio de divisas siguiendo el diseño proporcionado en este [Figma](https://www.figma.com/design/CkUU2J5WZNACGQVy3vFr45/Untitled?node-id=0-1&p=f&t=3p9NiX4qWDMnL8g9-0).

> Las APIs, mocks, manejo de errores, instrucciones de entrega y criterios de evaluación se encuentran en el [README principal](../README.md).

## 🔧 Stack tecnológico

- Nuxt 4 con TypeScript.
- Estilos personalizados con [Tailwind CSS](https://tailwindcss.com/).
- Manejo de estado con Pinia.

## 📋 Requerimientos funcionales

### I. Módulo de Autenticación

**Login**: Formulario para el inicio de sesión de los usuarios con validación de campos en tiempo real.

### II. Módulo de Onboarding

1. **Datos personales**: Formulario para completar los datos personales del usuario con validación de campos en tiempo real y manejo de errores específicos (ej: DNI duplicado).
2. **Registro exitoso**: Vista para indicar que todos los datos se han registrado exitosamente.

### III. Módulo de Transacciones

1. **Pantalla principal**: Es la vista inicial donde se muestra la calculadora de cotización del cambio y se inicia la operación con:
   - Consumo de API para obtener datos de tipo de cambio.
   - Consumo de API para calcular una operación.
   - Cálculos en tiempo real.
   - Opción para invertir la dirección del cambio (de soles a dólares y de dólares a soles).
2. **Agregar información adicional del cambio**:
   - Seleccionar los bancos que se usarán para el intercambio de divisas y el origen de fondos de acuerdo a los mocks.
   - Agregar la cuenta de destino con:
     - Selector de banco (usar mock proporcionado)
     - Tipo de cuenta (ahorro/corriente)
     - Número de cuenta (validación: solo dígitos)
     - Validación de campos en tiempo real
3. **Datos de transferencia**: Vista con los datos de la cuenta bancaria de Kambista.
4. **Adjuntar voucher de depósito**: Vista de formulario para adjuntar voucher bancario del depósito efectuado.
5. **Transacción creada**: Vista de resumen de la operación creada.

## 💡 Bonus (opcional)

- Tests unitarios con [Vitest](https://vitest.dev/)
- Tests end-to-end con [Playwright](https://playwright.dev/)

---

# ✅ Solución

La interfaz sigue el [Figma de la prueba web](https://www.figma.com/design/CkUU2J5WZNACGQVy3vFr45/Untitled?node-id=0-1&p=f&t=3p9NiX4qWDMnL8g9-0): login dividido con beneficios, onboarding, panel con menú lateral, calculadora, flujo de 3 pasos con modal de cuentas y panel lateral para agregar cuentas.

## 🚀 Ejecución

Requisitos: **Node.js ^22.21 / ^24.11** (Nuxt 4 muestra una advertencia con versiones anteriores) y npm.

```bash
cd web
npm install
npm run dev          # http://localhost:3000
```

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` / `npm run preview` | Build de producción y previsualización |
| `npm run typecheck` | Verificación de tipos con `vue-tsc` |
| `npm test` | Tests unitarios (Vitest) |
| `npm run test:e2e` | Tests end-to-end (Playwright). La primera vez: `npx playwright install chromium` |

Variables de entorno (opcional, ver `.env.example`): `NUXT_KAMBISTA_API_BASE`.

### Datos de prueba

| Caso | Dato |
|------|------|
| Cuenta demo | `demo@kambista.com` / `Kambista123` (botón "Usar cuenta de prueba" en el login) |
| DNI duplicado (`DUPLICATE_DNI`) | `12345678` |
| Celular inválido (`INVALID_PHONE`) | `999999999` |
| Cupón | `MICASA21` (mejora el tipo de cambio en 0.011) |

Los usuarios registrados se guardan en `localStorage` y pueden iniciar sesión después.

## 🧭 Pantallas (según el Figma)

| Ruta | Pantalla |
|------|----------|
| `/login` | Inicia sesión (pantalla dividida con los 3 pasos de Kambista) |
| `/registro` | Crea tu cuenta (correo y contraseña) |
| `/registro/datos` | **Completa tus datos**: nombres, tipo y número de documento, celular, fecha de nacimiento, términos y política de datos |
| `/registro/exito` | ¡Felicitaciones, tu perfil ha sido creado! |
| `/` | **Inicio**: menú lateral, horario, Koinks y calculadora (Compra/Venta, inversión, ahorro estimado, cupón) |
| `/historial`, `/cuentas` | Historial de operaciones y cuentas bancarias |
| `/operacion` | **Completa** los datos: resumen, banco de origen, cuenta destino (modal "Cuentas Soles/Dólares" + panel "Agregar cuenta") y origen de fondos |
| `/operacion/transferencia` | **Transfiere** a Kambista: hora límite del tipo de cambio y datos copiables |
| `/operacion/constancia` | **Envía tu constancia** (imagen, Word o PDF, máx. 10 MB) |
| `/operacion/exito` | ¡Constancia enviada! |

Las rutas privadas requieren sesión (`middleware/auth`), "Completa tus datos" requiere el paso anterior (`middleware/registration`) y la operación no permite saltarse pasos (`middleware/operation-step`).

## 🗂️ Estructura

```
web/
├── app/
│   ├── components/
│   │   ├── base/          # Botón, input, select, checkbox, alertas, modal y drawer
│   │   ├── app/           # Logo, íconos, menú lateral, barra superior, botón de ayuda
│   │   ├── exchange/      # Calculadora
│   │   ├── operation/     # Stepper, resumen, selector y alta de cuentas, constancia
│   │   └── illustration/
│   ├── composables/       # useForm: validación en tiempo real
│   ├── data/              # Cuentas de Kambista (demo) y tiempos de espera
│   ├── layouts/           # auth (dividido), onboarding, default (panel) y operation
│   ├── middleware/        # auth, guest, registration, operation-step
│   ├── pages/
│   ├── services/          # API, mocks (auth, cupones, operación) y normalización de errores
│   ├── stores/            # Pinia: auth, exchange, accounts, operation
│   ├── types/
│   └── utils/             # Validadores y formateadores (funciones puras)
├── server/api/exchange/   # Proxy a la API de Kambista
├── test/                  # Vitest: unit (node) y nuxt (runtime de Nuxt)
└── e2e/                   # Playwright
```

## 🧠 Decisiones técnicas

- **Fidelidad al Figma**: colores, tipografía (Montserrat) y sombras están en *design tokens* de Tailwind v4 (`app/assets/css/main.css`). Cada pantalla replica la estructura del Figma: login dividido, panel con menú lateral, modal de cuentas con cabecera oscura y panel lateral de dos columnas para agregar cuentas.
- **Proxy en el servidor de Nuxt (`server/api/exchange/*`)**: el navegador nunca llama directamente a `api.kambista.com`, así se evitan problemas de CORS. El proxy valida los parámetros y convierte cualquier fallo al contrato `APIError`.
- **Registro en dos pasos**: como "Completa tus datos" no pide correo ni contraseña, se piden antes en "Crea tu cuenta". Quedan en el store hasta enviar los datos personales, que es donde se simulan `DUPLICATE_DNI` / `INVALID_PHONE`. Esos errores se muestran en su campo y en una alerta.
- **Calculadora en tiempo real**: estimación local inmediata (venta para PEN→USD, compra para USD→PEN) confirmada con `/calculates`, con *debounce* de 350 ms y `AbortController`. El tipo de cambio se refresca cada 60 s.
- **Cupón (simulado)**: `MICASA21` mejora el tipo de cambio a favor del usuario. El resumen muestra el tipo de cambio anterior tachado, como en el Figma. Los Koinks son de demostración.
- **Cuentas reutilizables**: las cuentas creadas en "Cuentas bancarias" o desde la operación se eligen en el modal "Cuentas Soles/Dólares", filtradas por la moneda que se recibe. Una cuenta nueva queda seleccionada.
- **Validación propia (`useForm` + validadores puros)**: el error aparece al modificar o abandonar el campo. Los botones principales se habilitan solo con el formulario válido.
- **Sesión en cookie (`useCookie`)**: los middleware funcionan igual en SSR y en cliente.
- **Accesibilidad**: labels asociados, `aria-invalid`/`aria-describedby`, `role="alert"`, diálogos con `aria-modal`, tabs con `aria-selected` y foco visible.
- **Animaciones**: transiciones entre páginas, avisos, modal, panel lateral, giro del botón de invertir y pantallas de éxito. Se respeta `prefers-reduced-motion`.
- **Fuera del alcance**: las opciones del menú lateral sin pantalla (Regala y gana, beneficios, alertas, Kambi Koinks, ayuda) y el botón de WhatsApp son decorativos. Las ilustraciones 3D del Figma se reemplazaron por íconos.

## 🧪 Tests

- **Vitest (65 tests)**: validadores, formateadores, servicios simulados (auth, cupones, errores), cuentas de Kambista, stores de auth (registro en dos pasos), cambio (debounce, Compra/Venta, cupón, errores) y operación (historial), `useForm` y `BaseInput`.
- **Playwright (11 escenarios × escritorio y móvil)**: redirección sin sesión, login, registro con errores de API, mayoría de edad, calculadora con cupón y una operación completa (incluye el modal de cuentas y el panel "Agregar cuenta") hasta verla en el historial. La API de tipo de cambio se mockea con `page.route`.
