# ChocoO'nline

ChocoO'nline es una aplicación web tipo ecommerce para una tienda de chocolates artesanales colombianos. El proyecto presenta un catálogo de productos, personalización de regalos, carrito de compras, simulación de checkout, seguimiento de pedidos y un panel administrativo de demostración.

El objetivo del proyecto es mostrar una experiencia digital completa para una chocolatería: desde la exploración del catálogo hasta la confirmación del pedido, usando una interfaz moderna, responsive y enfocada en productos premium.

![Vista principal de ChocoO'nline](public/images/mockup_inicio.png)

## Tabla de Contenido

- [Características](#características)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Ejecución Local](#ejecución-local)
- [Scripts Disponibles](#scripts-disponibles)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Módulos Principales](#módulos-principales)
- [Flujo de Usuario](#flujo-de-usuario)
- [Datos de Productos](#datos-de-productos)
- [Imágenes y Recursos](#imágenes-y-recursos)
- [Build de Producción](#build-de-producción)
- [Despliegue](#despliegue)
- [Estado Actual del Proyecto](#estado-actual-del-proyecto)
- [Mejoras Futuras](#mejoras-futuras)

## Características

- Página de inicio con hero visual, productos destacados y propuesta de valor.
- Catálogo de productos con búsqueda, filtros por categoría, ocasión y rango de precio.
- Tarjetas de producto con imagen, precio, calificación y acción principal.
- Vista de detalle de producto con descripción, precio, personalización y selección de cantidad.
- Personalización de productos mediante mensaje, empaque y extras.
- Carrito de compras con actualización de cantidades, eliminación de productos y cálculo de totales.
- Cálculo de envío gratuito para compras superiores a $150.000 COP.
- Checkout simulado con datos de envío, métodos de pago y resumen del pedido.
- Confirmación de compra y simulación de número de pedido.
- Seguimiento de pedido con línea de tiempo de estados.
- Panel administrativo de demostración con métricas, pedidos recientes, alertas de inventario y productos más vendidos.
- Diseño responsive para escritorio, tablet y móvil.
- Imágenes de producto optimizadas y asignadas correctamente a cada artículo.

## Tecnologías Utilizadas

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Radix UI
- Lucide React
- React Context API
- ESLint

## Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- Node.js 20 o superior
- npm
- Git

Puedes verificar las versiones con:

```bash
node --version
npm --version
git --version
```

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/NathanSBR/chocoonline.git
```

Entra a la carpeta del proyecto:

```bash
cd chocoonline
```

Instala las dependencias:

```bash
npm install
```

## Ejecución Local

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

Luego abre en el navegador la URL que muestre Vite. Normalmente será:

```bash
http://localhost:5173
```

Si el puerto 5173 está ocupado, Vite puede usar otro puerto como `5174`. Usa siempre la URL exacta que aparezca en la terminal.

## Scripts Disponibles

```bash
npm run dev
```

Inicia el servidor local de desarrollo con recarga automática.

```bash
npm run build
```

Compila el proyecto para producción. El resultado se genera en la carpeta `dist`.

```bash
npm run preview
```

Sirve localmente la versión compilada de producción para revisión final.

```bash
npm run lint
```

Ejecuta ESLint sobre el proyecto.

## Estructura del Proyecto

```text
chocoonline/
├── public/
│   └── images/
│       ├── products/
│       ├── logo_chocoonline.png
│       └── mockup_*.png
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── context/
│   │   └── CartContext.tsx
│   ├── data/
│   │   └── products.ts
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   │   ├── Admin.tsx
│   │   ├── CartPage.tsx
│   │   ├── Catalog.tsx
│   │   ├── Checkout.tsx
│   │   ├── Confirmation.tsx
│   │   ├── Home.tsx
│   │   ├── ProductDetail.tsx
│   │   └── Tracking.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Módulos Principales

### Inicio

Archivo: `src/pages/Home.tsx`

Muestra la portada de la tienda, productos destacados, beneficios principales y una sección promocional del asistente inteligente.

### Catálogo

Archivo: `src/pages/Catalog.tsx`

Permite explorar productos, buscar por nombre, filtrar por categoría, filtrar por ocasión y ajustar el precio máximo.

### Detalle de Producto

Archivo: `src/pages/ProductDetail.tsx`

Muestra información completa del producto seleccionado. Si el producto es personalizable, permite agregar mensaje, seleccionar empaque, extras y cantidad.

### Carrito

Archivo: `src/pages/CartPage.tsx`

Administra los productos agregados, cantidades, eliminación de artículos, subtotal, envío y total final.

### Checkout

Archivo: `src/pages/Checkout.tsx`

Simula el proceso de pago. Incluye datos de envío, resumen del pedido y métodos de pago como tarjeta, PSE y transferencia.

### Seguimiento

Archivo: `src/pages/Tracking.tsx`

Permite ingresar un número de guía y visualizar una línea de tiempo con el estado del pedido.

### Panel Administrativo

Archivo: `src/pages/Admin.tsx`

Presenta un dashboard de demostración con ventas, pedidos, clientes, inventario y productos más vendidos.

## Flujo de Usuario

1. El usuario entra a la página de inicio.
2. Navega al catálogo.
3. Busca o filtra productos.
4. Entra al detalle de un producto.
5. Personaliza el producto si aplica.
6. Agrega el producto al carrito.
7. Revisa cantidades y total.
8. Completa datos de envío.
9. Selecciona método de pago.
10. Confirma la compra.
11. Consulta el seguimiento del pedido.

## Datos de Productos

Los productos están definidos en:

```text
src/data/products.ts
```

Cada producto incluye:

- `id`: identificador único.
- `name`: nombre del producto.
- `description`: descripción comercial.
- `price`: precio en pesos colombianos.
- `category`: categoría usada para filtros.
- `image`: ruta de la imagen del producto.
- `occasion`: ocasiones recomendadas.
- `customizable`: indica si permite personalización.
- `rating`: calificación visual.

Ejemplo:

```ts
{
  id: 'CH-001',
  name: 'Bombones de Chocolate Oscuro',
  price: 45000,
  category: 'bombones',
  image: '/images/products/bombones-oscuros.jpg',
  customizable: true,
  rating: 4.8,
}
```

## Imágenes y Recursos

Las imágenes principales se encuentran en:

```text
public/images/
```

Las imágenes específicas de productos están en:

```text
public/images/products/
```

Productos con imagen asignada:

- Bombones de Chocolate Oscuro
- Trufas de Cacao Premium
- Caja de Regalo Premium
- Ancheta Dulce Especial
- Chocolate Personalizado con Mensaje
- Combo Empresarial Ejecutivo
- Barras de Chocolate Artesanal
- Cacao en Polvo Origen Colombia

## Build de Producción

Para generar una versión lista para producción:

```bash
npm run build
```

La carpeta generada será:

```text
dist/
```

Para revisar el build localmente:

```bash
npm run preview
```

## Despliegue

Este proyecto puede desplegarse en plataformas como:

- Vercel
- Netlify
- GitHub Pages
- Render
- Cloudflare Pages

Configuración recomendada:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Estado Actual del Proyecto

El proyecto funciona como prototipo frontend. Actualmente:

- No usa backend real.
- No guarda pedidos en base de datos.
- No procesa pagos reales.
- No integra aún una API real de Wompi.
- No tiene autenticación de usuarios.
- El panel administrativo usa datos simulados.
- El carrito se maneja en memoria con React Context.

Esto significa que la aplicación está lista para demostración visual y funcional, pero requiere backend e integraciones reales para operar como tienda en producción.

## Mejoras Futuras

- Conectar el catálogo a una base de datos.
- Implementar autenticación de usuarios y administradores.
- Persistir carrito y pedidos.
- Integrar pagos reales con Wompi.
- Agregar panel CRUD para productos.
- Gestionar inventario real.
- Enviar correos de confirmación.
- Agregar historial de compras.
- Implementar pruebas automatizadas.
- Corregir textos con codificación dañada en algunas vistas antiguas.
- Mejorar SEO y metadatos.
- Agregar despliegue continuo desde GitHub.

## Autor

Proyecto publicado en GitHub:

```text
https://github.com/NathanSBR/chocoonline
```

Desarrollado como prototipo frontend para una tienda digital de chocolates artesanales.
