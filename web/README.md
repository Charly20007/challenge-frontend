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
| Cuenta demo | `demo@kambista.com` / `Kambista123` |
| DNI duplicado (`DUPLICATE_DNI`) | `12345678` |
| Celular inválido (`INVALID_PHONE`) | `999999999` |

Los usuarios que se registran se guardan en `localStorage` y pueden iniciar sesión después.

## 🧭 Flujo

1. **`/`** Calculadora: tipo de cambio de compra/venta, cálculo en tiempo real, inversión de monedas.
2. **`/login`** y **`/registro`** → **`/registro/exito`**: autenticación y onboarding simulados.
3. **`/operacion`**: banco de origen, origen de fondos y cuenta de destino (banco, tipo y número).
4. **`/operacion/transferencia`**: cuenta de Kambista según el banco elegido (o CCI si es interbancaria).
5. **`/operacion/voucher`**: número de operación + archivo (arrastrar y soltar, PNG/JPG/WEBP/PDF, máx. 5 MB).
6. **`/operacion/exito`**: resumen de la operación creada.

Las rutas de operación requieren sesión (`middleware/auth`) y no permiten saltarse pasos (`middleware/operation-step`).

## 🗂️ Estructura

```
web/
├── app/
│   ├── components/
│   │   ├── base/         # UI reutilizable: botón, input, select, alertas, card
│   │   ├── app/          # Header y logo
│   │   ├── exchange/     # Calculadora y sus piezas
│   │   └── operation/    # Stepper, formulario de cuenta, voucher, resumen
│   ├── composables/      # useForm: validación en tiempo real
│   ├── data/             # Cuentas de Kambista (ficticias)
│   ├── layouts/          # default y auth
│   ├── middleware/       # auth, guest, operation-step
│   ├── pages/            # Rutas (file-based routing)
│   ├── services/         # Acceso a datos: API, mocks y normalización de errores
│   ├── stores/           # Pinia: auth, exchange, operation
│   ├── types/            # Contratos de dominio y de API
│   └── utils/            # Validadores y formateadores (funciones puras)
├── server/api/exchange/  # Proxy a la API de Kambista
├── test/                 # Vitest: unit (node) y nuxt (runtime de Nuxt)
└── e2e/                  # Playwright
```

## 🧠 Decisiones técnicas

- **Proxy en el servidor de Nuxt (`server/api/exchange/*`)**: el navegador nunca llama directamente a `api.kambista.com`. Evita problemas de CORS en producción, valida los parámetros y convierte cualquier fallo al contrato `APIError` (`SERVER_ERROR`).
- **Capas separadas**: las páginas solo orquestan; la lógica vive en *stores* (estado), *services* (datos) y *utils* (funciones puras). Cambiar un mock por una API real solo toca el *service*.
- **Calculadora en tiempo real**: al escribir se muestra al instante una estimación local con el tipo de cambio vigente (venta para PEN→USD, compra para USD→PEN) y, con *debounce* de 350 ms, se confirma con `/calculates`. Las peticiones anteriores se cancelan con `AbortController` para evitar respuestas desordenadas. El tipo de cambio se refresca cada 60 s.
- **Errores de API tipados**: todos los servicios devuelven `APIResponse<T>` (`success: true | false`). `toAPIError` normaliza errores de red/fetch. Los errores asociados a un campo (`DUPLICATE_DNI`, `INVALID_PHONE`) se muestran tanto en el campo como en una alerta, y se limpian al corregirlo.
- **Validación propia (`useForm` + validadores puros)**: muestra el error desde que el usuario modifica o abandona el campo, o al enviar. Los inputs además filtran lo que se puede escribir (solo dígitos en DNI/CE, celular y cuenta; alfanumérico en pasaporte).
- **Sesión en cookie (`useCookie`)**: así los middleware funcionan igual en SSR y en cliente.
- **Accesibilidad**: labels asociados, `aria-invalid`/`aria-describedby`, `role="alert"` en errores, foco visible y respeto de `prefers-reduced-motion`.
- **Animaciones**: transiciones entre páginas, aparición de errores, giro del botón de invertir, progreso del stepper y check animado en las vistas de éxito.
- **Diseño**: la interfaz sigue la identidad de Kambista (azul oscuro y verde menta) con Tailwind CSS v4 y *design tokens* centralizados en `app/assets/css/main.css`, de modo que ajustar colores, tipografía o sombras a los valores exactos del Figma se hace en un solo lugar.

## 🧪 Tests

- **Vitest (54 tests)**: validadores, formateadores, servicio de auth (incluye `DUPLICATE_DNI` e `INVALID_PHONE`), normalización de errores, stores de cambio y operación (debounce, inversión, errores), `useForm` y `BaseInput`.
- **Playwright (9 escenarios × escritorio y móvil)**: calculadora, login, registro con errores de API, mayoría de edad y una operación completa de principio a fin. La API de tipo de cambio se mockea con `page.route` para que los resultados sean deterministas.
