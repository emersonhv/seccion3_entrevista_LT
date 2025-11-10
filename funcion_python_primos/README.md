# Función Python - Filtrado de Números Primos

Implementación optimizada de una función para filtrar números primos de una lista con sistema de caché.

## Descripción

Este módulo proporciona una solución eficiente para identificar y filtrar números primos de una lista de enteros, utilizando técnicas de optimización como:

- **Caché de resultados** (memoización) con `@lru_cache`
- **Algoritmo optimizado** verificando solo números de la forma 6k ± 1
- **Excelente rendimiento** con listas que contienen duplicados

### Sistema de Caché

El decorador `@lru_cache(maxsize=10000)` almacena hasta 10,000 resultados:

