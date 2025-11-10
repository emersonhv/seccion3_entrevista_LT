# Diseño de Base de Datos - Sistema de Transacciones

Diseño completo de base de datos PostgreSQL para un sistema de transacciones bancarias.

## Descripción

Este archivo SQL contiene el esquema de una base de datos para gestionar transacciones financieras entre cuentas bancarias, incluyendo:

- Sistema de transacciones con trazabilidad completa
- Gestión de cuentas de usuarios
- Registro de estados y tipos de transacciones
- Validaciones de integridad y restricciones de negocio

## Estructura de Tablas

### 1. **transacciones**
Tabla principal que registra todas las transacciones del sistema.

**Características principales:**
- UUID único para identificación externa
- Soporte para múltiples monedas
- Cálculo automático de montos totales (monto + comisión + impuesto)
- Registro de saldos antes y después de la transacción
- Trazabilidad completa (IP, dispositivo, ubicación)
- Campo metadata (JSONB) para información adicional flexible
- Soporte para reversos (referencia a transacción original)

## Diagrama de Relaciones

```
usuarios (1) ──── (*) cuentas
                     │
                     ├─── (*) transacciones (origen)
                     └─── (*) transacciones (destino)
                              │
                              ├─── (1) tipos_transaccion
                              ├─── (1) estados_transaccion
                              └─── (0..1) transacciones (reverso)
```
