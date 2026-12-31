# Plataformatec

Sitio web de **Plataformatec** (plataformatec.com.mx): catálogo de soluciones científicas y tecnológicas, carrito de compra, pago en línea con **Octano**, formulario de contacto y contenido legal bilingüe (ES/EN).

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Instalación

```bash
npm install
```

## Variables de entorno

Copia `.env.example` a `.env` y completa las credenciales. El archivo `.env` ya se incluye con las claves vacías y está ignorado por Git.

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Dominio público del sitio (`https://plataformatec.com.mx`) |
| `NEXT_PUBLIC_GTM_ID` | ID de Google Tag Manager (opcional) |
| `RESEND_API_KEY` | API key de Resend para correos de contacto y pedidos |
| `EMAIL_FROM` | Remitente verificado en Resend |
| `ADMIN_EMAIL` | Bandeja que recibe copia de contactos y pedidos |
| `BANXICO_TOKEN` | Token de Banxico para el tipo de cambio USD/MXN |
| `OCTANO_BASE_URL` | URL base de la API de Octano |
| `OCTANO_EMAIL` | Usuario de la cuenta Octano |
| `OCTANO_PASSWORD` | Contraseña de la cuenta Octano |

## Comandos

```bash
npm run dev      # Desarrollo en http://localhost:4026
npm run build    # Compilación de producción
npm start        # Servidor de producción en http://localhost:4026
npm run lint     # Revisión de ESLint
```

## Estructura

- `src/app/[locale]` — páginas bilingües (inicio, quiénes somos, servicios, soluciones, detalle de producto, carrito, checkout, compra exitosa, soporte y páginas legales).
- `src/lib/octano.ts` — integración de la pasarela Octano (`signin → card tokenizer → sale`).
- `src/app/api/create-payment` — endpoint que procesa el pago y envía la confirmación por correo.
- `src/app/api/contact` — endpoint del formulario de contacto.
- `src/i18n/messages` — textos en español e inglés.
- `public/` — imágenes, logotipos y sellos de pago.
