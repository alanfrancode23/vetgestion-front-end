# VetGestión 360 — Frontend (Next.js)

Una interfaz moderna y responsive para la plataforma **VetGestión 360**, orientada a la administración de una **veterinaria municipal**. Está construida con **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS v4**, **Axios**, **Zod**, **Framer Motion** y **lucide-react**.

> Este README está optimizado para *desarrollo local, buenas prácticas* y *despliegue en Vercel*.

---

## ✨ Características clave

- **UI moderna y accesible** con Tailwind CSS v4 y componentes radicados (Radix UI).
- **Ruteo App Router** (`/src/app`) con layouts y páginas anidadas.
- **Autenticación por JWT** (token en `localStorage`) y manejo de sesión en cliente.
- **Cliente Axios centralizado** con `Authorization: Bearer` automático.
- **Validación con Zod** en formularios y datos.
- **Toasts** de feedback (react-hot-toast) y animaciones con Framer Motion.
- **Lint + Prettier** para estilo consistente de código.

---

## 🧱 Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Estilos:** Tailwind CSS v4
- **UI/Icons:** Radix UI, lucide-react
- **Estado/Fetch:** Axios
- **Validación:** Zod
- **Tooling:** TypeScript 5, ESLint 9, Prettier 3

---

## 📁 Estructura del proyecto (resumen)

```
src/
  app/
    admin/           # Panel de administración
    login/           # Inicio de sesión
    register/        # Registro
    secretaria/      # Vistas de secretaría
    veterinario/     # Vistas de veterinario
    layout.tsx       # Layout raíz
    page.tsx         # Landing/Home
    globals.css      # Estilos globales
  components/        # Componentes reutilizables (sidebar, modales, etc.)
  hooks/             # Hooks (auth, CRUD, filtros, formularios...)
  lib/
    api/             # Cliente axios + servicios
    auth.ts          # Utilidades de auth
    types.ts         # Tipos compartidos
    utils.ts         # Utilidades varias
public/              # Assets estáticos
```

> Rutas detectadas: admin, login, register, secretaria, veterinario

---

## 🔐 Variables de entorno

Crea un archivo **`.env.local`** en la raíz del frontend con:

```env
# URL base del backend NestJS
NEXT_PUBLIC_API_URL=http://localhost:3000
```

- Si despliegas el **backend** en otra URL, actualiza este valor.
- El cliente Axios usa `NEXT_PUBLIC_API_URL` (expuesto en el navegador).

---

## 🧰 Requisitos

- **Node.js 20+** (recomendado)
- **pnpm** instalado
- Backend **NestJS** corriendo (puerto `3000` por defecto) o la URL de tu API remota.

---

## 🚀 Puesta en marcha

**1) Instalar dependencias**

```bash
pnpm install
```

**2) Variables de entorno**

```bash
cp .env.local.example .env.local  # si ya existe un ejemplo (de lo contrario, crea .env.local)
# y define NEXT_PUBLIC_API_URL
```

**3) Modo desarrollo**

```bash
pnpm run dev
# abre http://localhost:3000
```

**4) Build de producción**

```bash
pnpm run build
pnpm run start   # sirve el build en modo prod
```

---

## 📜 Scripts disponibles

```bash
pnpm run dev       # Desarrollo con HMR
pnpm run build     # Build optimizado
pnpm run start     # Servir build
pnpm run lint      # Linter
pnpm run format
```

> **Consejo:** ejecuta `pnpm run lint` antes de subir cambios; y usa Prettier para formato.

---

## 🧩 Convenciones y buenas prácticas

- **Commits semánticos:** `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`.
- **Ramas de trabajo:** `feature/...`, `bugfix/...`, `hotfix/...` y PRs a `main`.
- **Límites de archivo:** preferir componentes pequeños y funciones puras.
- **Accesibilidad:** usa roles/labels (`@radix-ui/react-label`) y atajos de teclado cuando aplique.
- **Estilos:** Tailwind utilitario + `classnames/clsx` + `tailwind-merge` para colisiones.
- **Validación:** esquemas Zod en formularios para robustez de datos.
- **Errores:** manejar con toasts y boundaries cuando corresponda.

---

## 🔌 Integración con el Backend

- El token JWT se guarda como `vg360_token` en `localStorage` y se inyecta en cada request por el **interceptor Axios** (`src/lib/api/config.ts`).
- Endpoints típicos esperados: auth, tutores/mascotas, agenda/citas, inventario, personal, etc.
- Asegúrate de que el CORS del backend permita el origen del frontend si trabajas en distintos dominios.

---

## 🧪 Pruebas (opcional / futuro)

Este repositorio aún no incluye pruebas de UI. Sugerencias de adopción:
- **Playwright** para e2e (flujos de login, agendamiento, inventario).
- **React Testing Library** para componentes críticos.
- **MSW** para simular API durante pruebas.

---

## ☁️ Despliegue (Vercel)

1. **Importa el repo** en Vercel.
2. **Variables** en Vercel → *Project Settings* → *Environment Variables*:
   - `NEXT_PUBLIC_API_URL=https://tu-backend.ejemplo.com`
3. **Build & Output Settings:** build por defecto de Next.js.
4. **Preview Deployments:** cada PR genera una URL temporal para QA.

---

## 🧯 Solución de problemas

- **Pantalla en blanco o 404 en rutas internas:** recuerda que es App Router. Verifica `layout.tsx` y las carpetas de cada segmento.
- **CORS/401 en llamadas a la API:** revisa `NEXT_PUBLIC_API_URL` y el guardado del token (clave `vg360_token`).
- **Estilos no aplican:** Tailwind v4 no requiere configuración clásica; confirma import de `globals.css` en `layout.tsx`.
- **Conflictos de package manager:** este repo incluye `pnpm-lock.yaml y package-lock.json`. Usa **pnpm** de forma consistente.

---

## 👥 Autores

- **Alan Navarro** — Back-end, DB, CI/CD  
- **Gonzalo Leiva** — Front-end/UI/UX

> Proyecto académico-profesional: *VetGestión 360 — Sistema Integral de Gestión Veterinaria*.

---

## 📄 Licencia

Este proyecto se distribuye con fines académicos y de demostración. Ajusta los términos según tu contexto (MIT, Apache-2.0, etc.).
