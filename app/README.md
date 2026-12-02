# Prueba Técnica App - React Native

Desarrollar una aplicación móvil de cambio de divisas con autenticación, siguiendo los diseños proporcionados en este [Figma](https://www.figma.com/design/0r7lOY04Vv3Ht9UJItO7yX/Prueba?node-id=0-1&node-type=canvas&t=xY3A9Vp4Xe4zmQCW-0).

> Las APIs, mocks, manejo de errores, instrucciones de entrega y criterios de evaluación se encuentran en el [README principal](../README.md).

## 🔧 Stack tecnológico

| Categoría   | Tecnologías                      |
|-------------|----------------------------------|
| Core        | Expo · React Native · TypeScript |
| Navegación  | Expo Router                      |
| Estilos     | NativeWind                       |
| Estado      | Zustand                          |
| API         | Axios                            |
| Formularios | React Hook Form · Yup            |

## 📋 Requerimientos funcionales

### 🔐 Módulo de Autenticación

- **Login**
  - Formulario para el inicio de sesión de los usuarios.
  - Validación de campos en tiempo real.

### 📝 Módulo de Onboarding

- **Datos personales**
  - Formulario para completar los datos personales del usuario.
  - Validación de campos en tiempo real.
  - Manejo de errores específicos (ej: DNI duplicado).
- **Registro exitoso**
  - Vista para indicar que todos los datos son correctos.

### 💱 Módulo de Transacciones

- **Pantalla principal**
  - Calculadora PEN ↔ USD.
  - Consumo de API para obtener datos de tipo de cambio.
  - Consumo de API para calcular una operación.
  - Manejo de tasas de cambio dinámicas.
  - Cálculos en tiempo real.
- **Crear una operación**
  - Seleccionar los bancos y el origen de fondos de acuerdo a los mocks.
- **Datos de transferencia**
  - Datos de la cuenta bancaria de Kambista.
- **Adjuntar voucher de depósito**
  - Formulario para adjuntar voucher bancario del depósito efectuado.
- **Transacción creada**
  - Resumen de la operación creada.

### 🏦 Módulo de Cuentas bancarias

- **Agregar cuenta**
  - Formulario para agregar cuenta bancaria con:
    - Selector de banco (usar mock proporcionado)
    - Tipo de cuenta (ahorro/corriente)
    - Número de cuenta (validación: solo dígitos)
  - Validación de campos en tiempo real.

### 🟰 Navegación

Implementar un **Bottom Bar** para cambiar entre los módulos principales.

## ⚙️ Requisitos técnicos

- **Configuración**
  - Estilos con NativeWind.
  - Tipado estricto con TypeScript.
  - Consumo de API con cliente HTTP y manejo de datos.
  - Gestión del estado global.
- **Componentes y vistas**
  - Reutilización de componentes de UI.
  - Props bien tipadas.
  - Navegación fluida entre pantallas.
- **Gestión de estado**
  - Manejo de estado global para los datos de una transacción y las tasas de cambio.

## 📦 APK

Generar y adjuntar un archivo APK usando EAS Build.

## 💡 Bonus (opcional)

- Tests unitarios con [Jest](https://jestjs.io/) y [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)

---

# ✅ Solución

La interfaz sigue el [Figma de la prueba](https://www.figma.com/design/0r7lOY04Vv3Ht9UJItO7yX/Prueba?node-id=0-1&node-type=canvas&t=xY3A9Vp4Xe4zmQCW-0): tipografía Montserrat, colores, tamaños, textos y flujos de cada pantalla.

## 🚀 Ejecución

Requisitos: Node.js ≥ 22, npm y la app **Expo Go** (SDK 58) o un emulador Android / simulador iOS.

```bash
cd app
npm install
npx expo start        # escanea el QR con Expo Go, o presiona "a" (Android) / "i" (iOS)
```

| Script | Descripción |
|--------|-------------|
| `npm start` | Servidor de desarrollo de Expo |
| `npm run android` / `npm run ios` / `npm run web` | Abre la app en cada plataforma |
| `npm run typecheck` | Verificación de tipos (`tsc --noEmit`) |
| `npm test` | Tests con Jest + React Native Testing Library |
| `npm run build:apk` | Genera el APK con EAS Build (perfil `preview`) |

Variable de entorno opcional: `EXPO_PUBLIC_API_URL` (por defecto `https://api.kambista.com/v1`).

### Datos de prueba

| Caso | Dato |
|------|------|
| Cuenta demo | `demo@kambista.com` / `Kambista123` (o toca "Cuenta de prueba" en el login) |
| DNI duplicado (`DUPLICATE_DNI`) | `12345678` |
| Celular inválido (`INVALID_PHONE`) | `999999999` |
| Cupón de descuento | `MICASA21` (mejora el tipo de cambio en 0.011) |

## 📦 APK

**Descarga directa:** [kambista-app.apk](https://expo.dev/artifacts/eas/XW8xQ8TtnO739Po0y4n8dTQmHuWZpnVG_0ntdZ_jTns.apk) (Android, ~93 MB) · [Página del build en EAS](https://expo.dev/accounts/charly07/projects/kambista-app/builds/e8e8fd3e-bc92-414a-8988-59ca05218c92)

Para instalarlo en Android, descarga el archivo y permite la instalación desde "fuentes desconocidas" cuando el sistema lo pida.

Para generar uno nuevo, el perfil `preview` de [`eas.json`](eas.json) produce un APK instalable:

```bash
npm install --global eas-cli
eas login
eas build -p android --profile preview
```

Al terminar, EAS entrega el enlace de descarga del `.apk`.

## 🧭 Pantallas (según el Figma)

| Sección | Pantallas |
|---------|-----------|
| Autenticación | Inicia sesión (correo, contraseña con ojo, recordarme, ¿olvidaste tu contraseña?) |
| Onboarding | Crea tu cuenta (correo y contraseña) → **Completa tus datos** (nombres, tipo y número de documento, celular, fecha de nacimiento, dónde cambiabas antes, términos y política de datos) → Perfil creado con éxito |
| Inicio | Calculadora con pestañas **Compra / Venta**, montos, inversión de monedas, ahorro estimado, Koins, cupón y aviso de tipo de cambio preferencial |
| Transacciones | **Completa** (resumen, banco de origen, cuenta destino, origen de fondos) → **Transfiere** (datos de Kambista copiables y hora límite del tipo de cambio) → **Constancia** (archivo de la transferencia) → ¡Constancia enviada! |
| Cuentas | Mis cuentas y "Agregar cuenta" como hoja inferior (tipo, entidad financiera, moneda, número, alias, declaración de titularidad) |
| Bottom Bar | Inicio · Historial (mis operaciones) · Cuentas · Koinks · Perfil |

```
src/app/
├── _layout.tsx               # Stack raíz con Stack.Protected y carga de fuentes
├── (auth)/                   # Solo sin sesión
│   ├── login.tsx
│   ├── register.tsx          # Crea tu cuenta
│   └── personal-data.tsx     # Completa tus datos
├── onboarding/success.tsx    # Perfil creado con éxito
├── (tabs)/                   # Bottom Bar
│   ├── index.tsx             # Inicio / calculadora
│   ├── history.tsx           # Mis operaciones
│   ├── accounts.tsx          # Mis cuentas
│   ├── koinks.tsx
│   └── profile.tsx
├── accounts/new.tsx          # Agregar cuenta (hoja inferior)
└── operation/                # Completa → Transfiere → Constancia → Enviada
```

## 🗂️ Estructura

```
src/
├── app/            # Rutas (Expo Router)
├── components/
│   ├── ui/         # Text (Montserrat), Button, TextField, SelectField + BottomSheet, Checkbox, AlertBanner...
│   ├── form/       # Campos conectados a React Hook Form
│   ├── exchange/   # Calculadora
│   ├── accounts/   # Tarjeta de cuenta
│   ├── operation/  # Stepper de 3 pasos, resumen y datos copiables
│   └── illustrations/
├── constants/      # Colores y fuentes del Figma
├── schemas/        # Esquemas Yup
├── services/       # Axios + API de Kambista, mocks de auth, cupones y operación, catálogos
├── store/          # Zustand: auth, exchange, accounts, operation
├── types/          # Contratos de dominio y de API
└── utils/          # Formateo y validaciones puras
```

## 🧠 Decisiones técnicas

- **Fidelidad al Figma**: colores, radios y tamaños están centralizados en `tailwind.config.js` y `src/constants/theme.ts`. Montserrat se carga con `@expo-google-fonts/montserrat`. Como en Android e iOS cada peso es una familia distinta, el componente `Text` traduce `font-bold`, `font-semibold`, etc. a la familia correcta y se ve igual en todas las plataformas.
- **Registro en dos pasos**: el Figma de "Completa tus datos" no pide correo ni contraseña, así que se piden antes en "Crea tu cuenta". Las credenciales quedan en el store (`pendingCredentials`) hasta enviar los datos personales. Ahí se simula el registro y aparecen los errores `DUPLICATE_DNI` / `INVALID_PHONE` en su campo y en una alerta.
- **Expo Router + `Stack.Protected`**: la sesión decide qué grupo de rutas existe; al iniciar o cerrar sesión la navegación se ajusta sola.
- **Calculadora en tiempo real**: estimación local inmediata con el tipo de cambio vigente (venta para PEN→USD, compra para USD→PEN) y confirmación con `/calculates` con *debounce* de 350 ms y `AbortController`. El tipo de cambio se refresca cada 60 s mientras el inicio está enfocado.
- **Cupón (simulado)**: `MICASA21` mejora el tipo de cambio a favor del usuario. El resumen muestra el tipo de cambio original tachado y el nuevo, igual que el Figma. Los Koins son de demostración (1 por dólar cambiado).
- **Zustand con selectores**: cada componente se suscribe solo a lo que usa. Los valores derivados (`selectQuote`, `selectExchange`, `selectCanOperate`) viven junto al store.
- **Axios con interceptor**: todo error se normaliza al contrato `APIError`.
- **React Hook Form + Yup** (`onTouched` + `reValidateMode: onChange`): el error aparece al salir del campo y luego se actualiza en tiempo real. Los botones principales se habilitan solo con el formulario válido, como en el Figma.
- **Cuentas reutilizables**: las cuentas de "Mis cuentas" se eligen como destino (filtradas por moneda) desde una hoja inferior, que también permite agregar una nueva; esa cuenta queda seleccionada.
- **Constancia** con `expo-document-picker` (imágenes, Word o PDF, máximo 10 MB) y **datos copiables** con `expo-clipboard`.
- **Animaciones** con Reanimated (errores, alertas, inversión de monedas, listas y pantallas de éxito) y feedback háptico.
- **Ilustraciones**: las imágenes 3D del Figma no se incluyen en el repo; se reemplazaron por ilustraciones hechas con íconos.

## 🧪 Tests

`npm test` corre **59 tests** con Jest (`jest-expo`) y React Native Testing Library:

- Utilidades de formato, validación de fechas y resolución de fuentes.
- Esquemas Yup: crea tu cuenta, completa tus datos (nombre completo, DNI/CE/pasaporte, mayoría de edad, celular, términos y política), cuenta bancaria (solo dígitos, titularidad).
- Servicios simulados: login, `DUPLICATE_DNI`, `INVALID_PHONE`, registro y cupones.
- Stores: cálculo, *debounce*, Compra/Venta, cupón, errores de API, creación de la operación e historial.
- Pantallas: login y "Completa tus datos" renderizadas con `expo-router/testing-library`.
