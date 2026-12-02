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
| Cuenta demo | `demo@kambista.com` / `Kambista123` (también se puede tocar "Cuenta de prueba" en el login) |
| DNI duplicado (`DUPLICATE_DNI`) | `12345678` |
| Celular inválido (`INVALID_PHONE`) | `999999999` |

## 📦 APK

El perfil `preview` de [`eas.json`](eas.json) genera un APK instalable:

```bash
npm install --global eas-cli
eas login
eas build -p android --profile preview
```

Al terminar, EAS entrega el enlace de descarga del `.apk`.

## 🧭 Navegación

```
src/app/
├── _layout.tsx            # Stack raíz con Stack.Protected (rutas públicas / privadas)
├── (auth)/                # Solo sin sesión
│   ├── login.tsx
│   └── register.tsx       # Datos personales (onboarding)
├── onboarding/success.tsx # Registro exitoso
├── (tabs)/                # Bottom Bar
│   ├── index.tsx          # Calculadora PEN ↔ USD
│   ├── accounts.tsx       # Mis cuentas bancarias
│   └── profile.tsx        # Perfil y cierre de sesión
├── accounts/new.tsx       # Agregar cuenta (modal)
└── operation/             # Crear operación
    ├── details.tsx        # Bancos, origen de fondos y cuenta destino
    ├── transfer.tsx       # Datos de la cuenta de Kambista
    ├── voucher.tsx        # Adjuntar voucher
    └── success.tsx        # Transacción creada
```

`Stack.Protected` redirige automáticamente según haya sesión o no, así que no hace falta lógica de redirección en cada pantalla.

## 🗂️ Estructura

```
src/
├── app/          # Rutas (Expo Router)
├── components/
│   ├── ui/       # Button, TextField, SelectField (bottom sheet), SegmentedControl, AlertBanner...
│   ├── form/     # Campos conectados a React Hook Form
│   ├── exchange/ # Calculadora
│   ├── accounts/ # Tarjeta de cuenta
│   └── operation/# Stepper, resumen, filas copiables
├── schemas/      # Esquemas Yup (login, registro, cuenta, operación, voucher)
├── services/     # Axios + API de Kambista, mocks de auth/operación, catálogos
├── store/        # Zustand: auth, exchange, accounts, operation
├── types/        # Contratos de dominio y de API
└── utils/        # Formateo y validaciones puras
```

## 🧠 Decisiones técnicas

- **Expo Router + `Stack.Protected`**: la autenticación decide qué grupo de rutas existe. Al iniciar o cerrar sesión, la navegación se ajusta sola.
- **Zustand con selectores**: cada componente se suscribe solo a lo que usa (`useExchangeStore((s) => s.exchange)`), evitando renders innecesarios. Los valores derivados (`selectQuote`, `selectCanOperate`) viven junto al store.
- **Calculadora en tiempo real**: al escribir se muestra al instante una estimación local con el tipo de cambio vigente (venta para PEN→USD, compra para USD→PEN). Luego, con *debounce* de 350 ms, se confirma con `/calculates`. Las peticiones anteriores se cancelan con `AbortController`. El tipo de cambio se refresca cada 60 s mientras la pantalla está enfocada (`useFocusEffect`).
- **Axios con interceptor**: toda respuesta con error se normaliza al contrato `APIError` (`SERVER_ERROR` y un mensaje de "Sin conexión" para fallos de red).
- **React Hook Form + Yup** en modo `onTouched` / `reValidateMode: onChange`: el error aparece al salir del campo y luego se actualiza en tiempo real. Los errores de API ligados a un campo (`DUPLICATE_DNI`, `INVALID_PHONE`) se muestran en ese campo y en una alerta, y se limpian al corregirlo.
- **Cuentas bancarias reutilizables**: las cuentas del módulo "Mis cuentas" se eligen como destino en la operación (filtradas por la moneda que se recibe). También se pueden crear desde la misma operación, y la nueva cuenta queda seleccionada.
- **Voucher** con `expo-document-picker` (imagen o PDF, máximo 5 MB) y **datos de transferencia copiables** con `expo-clipboard`.
- **Animaciones** con Reanimated: entrada de errores y alertas, giro del botón de invertir, listas animadas y check animado en las pantallas de éxito. También hay feedback háptico.
- **Accesibilidad**: `accessibilityRole`, `accessibilityLabel` y `accessibilityState` en botones, radios, checkbox y errores (`role="alert"`).
- **Diseño**: la paleta y la tipografía están centralizadas en `tailwind.config.js` y `src/constants/theme.ts`.

## 🧪 Tests

`npm test` corre **48 tests** con Jest (`jest-expo`) y React Native Testing Library:

- Utilidades de formato y validación de fechas.
- Esquemas Yup: nombres, DNI/CE/pasaporte, mayoría de edad, teléfono, correo, términos y número de cuenta (solo dígitos).
- Servicio de autenticación simulado: login, `DUPLICATE_DNI`, `INVALID_PHONE` y registro.
- Stores: cálculo, *debounce*, inversión de monedas, errores de API y creación de la operación.
- Componentes (`Button`, `TextField`) y la pantalla de login renderizada con `expo-router/testing-library`.
