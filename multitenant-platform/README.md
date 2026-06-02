# Plataforma Multitenant con Superadmin y Subdominios

Una plataforma React completa que soporta múltiples tenants con subdominios embebidos y un panel de superadministrador.

## Características

- ✅ **Autenticación con Roles**: Superadmin, Tenant Admin y Usuario
- ✅ **Soporte para Subdominios**: Detección automática del tenant basado en el subdominio
- ✅ **Panel de Superadmin**: Gestión completa de tenants (crear, suspender, eliminar)
- ✅ **Dashboard por Tenant**: Interfaz personalizada para cada tenant
- ✅ **Estado Global**: Implementado con Zustand
- ✅ **Routing Protegido**: Rutas protegidas según roles de usuario
- ✅ **UI Moderna**: Diseño limpio y responsivo

## Estructura del Proyecto

```
multitenant-platform/
├── src/
│   ├── components/       # Componentes reutilizables
│   ├── pages/           # Páginas principales
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   └── SuperAdmin.tsx
│   ├── hooks/           # Custom hooks
│   │   └── useTenant.ts
│   ├── store/           # Estado global (Zustand)
│   │   └── authStore.ts
│   ├── types/           # Tipos TypeScript
│   │   └── index.ts
│   ├── lib/             # Utilidades y configuraciones
│   ├── App.tsx          # Componente principal con routing
│   └── main.tsx         # Punto de entrada
└── package.json
```

## Instalación

```bash
cd multitenant-platform
npm install
npm run dev
```

## Uso

### 1. Iniciar la aplicación

```bash
npm run dev
```

La aplicación se ejecutará en `http://localhost:5173`

### 2. Acceder como Superadmin

1. Ve a `http://localhost:5173/login`
2. Ingresa cualquier email
3. Selecciona "Super Administrador" en el rol
4. Haz clic en "Ingresar"
5. Serás redirigido al panel `/superadmin`

### 3. Gestionar Tenants

Desde el panel de Superadmin puedes:
- **Crear nuevos tenants**: Define nombre y subdominio
- **Suspender/Activar**: Cambia el estado de los tenants
- **Eliminar**: Remueve tenants existentes
- **Visitar**: Abre el dashboard del tenant en una nueva pestaña

### 4. Acceder como Tenant Admin

1. Ve a `http://localhost:5173/login`
2. Ingresa cualquier email
3. Selecciona "Administrador Tenant" en el rol
4. Serás redirigido al dashboard `/dashboard`

## Simulación de Subdominios

Para probar la funcionalidad de subdominios en desarrollo local:

### Opción 1: Modificar hosts (Recomendado)

Edita tu archivo `/etc/hosts` (Linux/Mac) o `C:\Windows\System32\drivers\etc\hosts` (Windows):

```
127.0.0.1   abc.localhost
127.0.0.1   xyz.localhost
127.0.0.1   demo.localhost
```

Luego accede a:
- `http://abc.localhost:5173`
- `http://xyz.localhost:5173`
- `http://demo.localhost:5173`

### Opción 2: Usar parámetros de URL

En producción, la aplicación detecta automáticamente el subdominio desde `window.location.hostname`.

## Flujo de Autenticación

1. **Login**: El usuario ingresa credenciales y selecciona su rol
2. **Validación**: Se verifica el rol y se obtiene el tenant (si aplica)
3. **Almacenamiento**: Los datos se guardan en el store de Zustand
4. **Redirección**: 
   - Superadmin → `/superadmin`
   - Tenant Admin/User → `/dashboard`
5. **Detección de Tenant**: En el dashboard, se detecta el tenant desde el subdominio

## Tecnologías Utilizadas

- **React 19**: Framework UI
- **TypeScript**: Tipado estático
- **React Router v6**: Navegación y routing
- **Zustand**: Gestión de estado global
- **Vite**: Build tool y dev server

## Próximos Pasos (Producción)

Para llevar esta plataforma a producción:

1. **Backend API**: Implementar API REST o GraphQL
2. **Base de Datos**: PostgreSQL con Prisma ORM
3. **Autenticación Real**: JWT, OAuth, o servicios como Auth0
4. **Wildcard SSL**: Certificado SSL para subdominios wildcard (*.tudominio.com)
5. **Reverse Proxy**: Nginx o similar para manejar subdominios
6. **Deploy**: Vercel, Netlify, o servidor propio

## Ejemplo de Configuración de Producción

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name *.tudominio.com tudominio.com;
    
    location / {
        proxy_pass http://localhost:5173;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### SSL Wildcard

```bash
# Generar certificado wildcard
certbot certonly --wildcard -d tudominio.com
```

## Licencia

MIT
