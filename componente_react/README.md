# 📊 Sistema de Gestión de Facturas - React TypeScript

Componente React moderno que consume un endpoint REST simulado de facturas y muestra la información en una tabla responsiva con funcionalidades avanzadas.

## ✨ Características

- 🎯 **Tabla responsiva** con diseño moderno usando CSS puro
- 🔍 **Búsqueda en tiempo real** por múltiples campos
- 🔄 **Ordenamiento dinámico** haciendo click en las columnas
- 📱 **Diseño 100% responsive** para móviles, tablets y desktop
- 🎨 **Interfaz moderna** con gradientes y animaciones suaves
- ⚡ **TypeScript** para type safety
- 📦 **Axios** para peticiones HTTP
- 🎭 **Simulación de API REST** con datos mock
- 💾 **10 atributos por factura** según requerimiento

## 🚀 Tecnologías Utilizadas

- **React 18** - Librería de UI
- **TypeScript** - Tipado estático
- **Axios** - Cliente HTTP
- **CSS3 puro** - Estilos sin frameworks
- **Vite** - Build tool y dev server

## 📋 Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn

## 🛠️ Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm run dev
```

3. Compilar para producción:
```bash
npm run build
```

4. Preview de producción:
```bash
npm preview
```

## 📁 Estructura del Proyecto

```
componente_react/
├── src/
│   ├── components/
│   │   ├── TablaFacturas.tsx      # Componente principal de tabla
│   │   └── TablaFacturas.css      # Estilos de la tabla
│   ├── data/
│   │   └── facturasData.ts        # Datos mock (simulación de API)
│   ├── services/
│   │   └── facturaService.ts      # Servicio con Axios
│   ├── types/
│   │   └── Factura.ts             # Interfaces TypeScript
│   ├── App.tsx                     # Componente App principal
│   ├── App.css                     # Estilos globales
│   └── main.tsx                    # Punto de entrada
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 📊 Atributos de Factura

Cada factura contiene 10 atributos:

1. **id** - Identificador único
2. **numeroFactura** - Número de factura
3. **cliente** - Nombre del cliente
4. **fechaEmision** - Fecha de emisión
5. **fechaVencimiento** - Fecha de vencimiento
6. **subtotal** - Monto subtotal
7. **impuesto** - Monto de impuestos
8. **total** - Monto total
9. **estado** - Estado (Pagada, Pendiente, Vencida)
10. **metodoPago** - Método de pago

## 🎯 Funcionalidades

### Búsqueda y Filtrado
- Campo de búsqueda en tiempo real
- Filtra por número de factura, cliente, estado, método de pago y monto
- Muestra contador de resultados

### Ordenamiento
- Click en columnas para ordenar
- Indicadores visuales de ordenamiento (▲ ▼)
- Alternancia entre orden ascendente y descendente

### Diseño Responsivo
- **Desktop**: Tabla completa con todas las columnas
- **Tablet**: Tabla optimizada con scroll horizontal
- **Móvil**: Vista apilada tipo cards para mejor UX

### Estados Visuales
- **Pagada**: Badge verde
- **Pendiente**: Badge amarillo
- **Vencida**: Badge rojo

### Resumen
- Contador de facturas por estado
- Totales visibles en el pie de tabla

## 🎨 Personalización

Los colores y estilos pueden modificarse en las variables CSS ubicadas en `TablaFacturas.css`:

```css
:root {
  --color-primario: #4f46e5;
  --color-secundario: #06b6d4;
  --color-exito: #10b981;
  /* ... más variables */
}
```

## 🔄 Simulación de API

El servicio `facturaService.ts` simula peticiones HTTP con:
- Delay artificial de 800ms para simular latencia de red
- Uso real de Axios (preparado para conectar a API real)
- Manejo de errores
- Tipos TypeScript completos

Para conectar a una API real, simplemente descomentar y modificar:

```typescript
const response = await axios.get<Factura[]>('https://tu-api.com/facturas');
return response.data;
```

## 📱 Breakpoints Responsive

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Móvil grande**: 481px - 767px
- **Móvil pequeño**: < 480px

## 🧪 Datos de Prueba

El proyecto incluye 15 facturas de ejemplo con datos realistas para demostrar todas las funcionalidades.

## 📝 Notas Técnicas

- **Sin librerías adicionales de UI** (Material-UI, Bootstrap, etc.)
- **CSS puro** con técnicas modernas (Grid, Flexbox, Variables CSS)
- **Componentes funcionales** con Hooks de React
- **Memoización** con `useMemo` para optimizar rendimiento
- **Type safety** completo con TypeScript

## 🤝 Contribuciones

Este es un proyecto de demostración técnica. Siéntete libre de usar el código como referencia.

## 📄 Licencia

MIT

---

**Desarrollado con ❤️ usando React + TypeScript + CSS3**

