# 📶 WiFi Portal — Captive Portal con OAuth + Marketing

Portal de WiFi gratuito que captura datos de clientes vía Google/Facebook OAuth.
Los clientes escanean un QR → hacen login → reciben el password del WiFi + un cupón.

**Stack:** Next.js 14 + Supabase + Tailwind CSS + Vercel

---

## 🚀 Setup rápido

### 1. Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Ve a **SQL Editor** → pega el contenido de `supabase-schema.sql` → Run
3. Ve a **Authentication → Providers**:
   - **Google**: Activa y agrega Client ID + Secret
     - Obtén credenciales en [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
     - Redirect URI: `https://TU-PROYECTO.supabase.co/auth/v1/callback`
   - **Facebook**: Activa y agrega App ID + Secret
     - Obtén credenciales en [Meta Developer Portal](https://developers.facebook.com)
     - Redirect URI: `https://TU-PROYECTO.supabase.co/auth/v1/callback`
4. Ve a **Authentication → URL Configuration**:
   - Site URL: `https://tu-portal.vercel.app`
   - Redirect URLs: `https://tu-portal.vercel.app/auth/callback`

### 2. Proyecto local

```bash
# Clona o copia los archivos del proyecto
cd wifi-portal

# Instala dependencias
npm install

# Copia y configura variables de entorno
cp .env.example .env.local
# Edita .env.local con tus valores de Supabase y config del negocio

# Corre en desarrollo
npm run dev
```

### 3. Deploy a Vercel

```bash
# Opción A: Vercel CLI
npm i -g vercel
vercel

# Opción B: GitHub → Vercel
# 1. Sube el proyecto a GitHub
# 2. En vercel.com → Import → selecciona el repo
# 3. Agrega las variables de entorno en el dashboard de Vercel
```

**Variables de entorno en Vercel:**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_BUSINESS_NAME`
- `WIFI_PASSWORD`
- `NEXT_PUBLIC_WIFI_SSID`
- `NEXT_PUBLIC_SITE_URL`
- `N8N_WEBHOOK_URL` (opcional)
- `NEXT_PUBLIC_PROMO_TEXT` (opcional)
- `NEXT_PUBLIC_PROMO_CODE` (opcional)

### 4. QR Code

Una vez deployed, genera un QR que apunte a tu URL de Vercel.
Imprímelo y colócalo visible en el local con el texto:

> **WiFi Gratis 📶**
> Escanea para conectarte

---

## 📊 n8n Webhook

Cada nuevo login envía un POST a `N8N_WEBHOOK_URL` con:

```json
{
  "event": "new_wifi_login",
  "timestamp": "2026-05-22T14:30:00.000Z",
  "user": {
    "id": "uuid",
    "email": "cliente@gmail.com",
    "name": "Juan Pérez",
    "avatar": "https://lh3.googleusercontent.com/...",
    "provider": "google"
  }
}
```

### Ideas de automations en n8n:
- **Primera visita**: Email de bienvenida + cupón
- **Tercera visita**: WhatsApp con promo de lealtad
- **Sin visita en 30 días**: Email de "te extrañamos"
- **Segmentación**: Tag automático (new/returning/loyal)

---

## 🔄 Rotación de password

Puedes rotar el WiFi password desde n8n o manualmente:

1. Cambia el password en el router
2. Actualiza `WIFI_PASSWORD` en Vercel → Settings → Environment Variables
3. Redeploy (Vercel → Deployments → Redeploy)

Esto obliga a clientes recurrentes a volver a escanear el QR,
dándote un nuevo data point de visita.

---

## 📁 Estructura del proyecto

```
wifi-portal/
├── app/
│   ├── layout.js              # Root layout
│   ├── page.js                # Splash page (OAuth buttons)
│   ├── globals.css            # Estilos globales
│   ├── auth/
│   │   └── callback/
│   │       └── route.js       # OAuth callback handler
│   ├── portal/
│   │   ├── page.js            # Post-login (server)
│   │   └── PortalClient.js    # Post-login (client)
│   └── api/
│       └── webhook/
│           └── route.js       # API endpoints
├── lib/
│   ├── supabase-browser.js    # Client-side Supabase
│   └── supabase-server.js     # Server-side Supabase
├── middleware.js               # Auth session refresh
├── supabase-schema.sql         # Database schema
├── .env.example                # Plantilla de variables
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## 🎨 Personalización

### Cambiar branding
Edita las variables en `.env.local`:
- `NEXT_PUBLIC_BUSINESS_NAME` → nombre del negocio
- `NEXT_PUBLIC_PROMO_TEXT` → texto del cupón
- `NEXT_PUBLIC_PROMO_CODE` → código del cupón

### Cambiar colores
Edita `tailwind.config.js` → `colors.brand` con la paleta del negocio.

### Agregar logo
Coloca el logo en `public/logo.png` y agrégalo en `app/page.js`.

---

## 📱 Vista previa

**Splash (QR scan):**
- Pantalla limpia con WiFi icon
- Botones de Google y Facebook
- Branding del negocio

**Post-login:**
- Saludo personalizado con nombre
- Password del WiFi con botón de copiar
- Cupón/promo con código copiable
- Instrucciones de conexión

---

*Desarrollado por A&J Phygital Group — ajphygitalgroup.com*
