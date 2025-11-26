# 🛒 Marketplace Backend

API REST para marketplace con autenticación JWT y gestión de productos.

## 🚀 Tecnologías

- Node.js + Express
- Sequelize ORM
- MySQL (Aiven)
- JWT + bcrypt
- CORS

## 📋 Características

- ✅ Autenticación con JWT
- ✅ Roles: CUSTOMER y ADMIN
- ✅ CRUD de productos (protegido)
- ✅ CRUD de categorías (protegido)
- ✅ Filtros por categoría
- ✅ Validaciones

## 🔧 Instalación Local

```bash
# Instalar dependencias
npm install

# Configurar .env
DB_HOST=tu_host
DB_PORT=3306
DB_NAME=tu_base_datos
DB_USER=tu_usuario
DB_PASSWORD=tu_password
JWT_SECRET=tu_clave_secreta
FRONTEND_URL=http://localhost:3000

# Inicializar datos
node scripts/seed.js

# Iniciar servidor
npm run dev
```

## 📡 Endpoints

### Públicos
- `GET /api/products` - Listar productos
- `GET /api/products/:id` - Ver producto
- `GET /api/categories` - Listar categorías
- `POST /api/auth/register` - Registrarse
- `POST /api/auth/login` - Iniciar sesión

### Protegidos (ADMIN)
- `POST /api/products` - Crear producto
- `PUT /api/products/:id` - Actualizar producto
- `DELETE /api/products/:id` - Eliminar producto
- `POST /api/categories` - Crear categoría

## 🌐 Despliegue en Render

1. Conecta este repositorio en Render
2. Configura las variables de entorno
3. Deploy automático

## 🔑 Credenciales Admin

```
Email: admin@marketplace.com
Password: admin123
```

⚠️ Cambia esto en producción

## 📝 Variables de Entorno

```env
DB_HOST=tu_host_mysql
DB_PORT=3306
DB_NAME=tu_base_datos
DB_USER=tu_usuario
DB_PASSWORD=tu_password
JWT_SECRET=clave_secreta_segura
FRONTEND_URL=https://tu-frontend.vercel.app
PORT=3001
```
