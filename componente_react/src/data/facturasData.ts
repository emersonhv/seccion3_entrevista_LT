import { Factura } from '../types/Factura';

// Datos mock para simular el endpoint REST
export const facturasData: Factura[] = [
  {
    id: 1,
    numeroFactura: 'FAC-2024-001',
    cliente: 'Empresa ABC S.A.',
    fechaEmision: '2024-01-15',
    fechaVencimiento: '2024-02-15',
    subtotal: 5000.00,
    impuesto: 950.00,
    total: 5950.00,
    estado: 'Pagada',
    metodoPago: 'Transferencia Bancaria'
  },
  {
    id: 2,
    numeroFactura: 'FAC-2024-002',
    cliente: 'Corporación XYZ Ltd.',
    fechaEmision: '2024-01-20',
    fechaVencimiento: '2024-02-20',
    subtotal: 12500.00,
    impuesto: 2375.00,
    total: 14875.00,
    estado: 'Pendiente',
    metodoPago: 'Cheque'
  },
  {
    id: 3,
    numeroFactura: 'FAC-2024-003',
    cliente: 'Industrias DEF SpA',
    fechaEmision: '2024-01-25',
    fechaVencimiento: '2024-02-25',
    subtotal: 8200.00,
    impuesto: 1558.00,
    total: 9758.00,
    estado: 'Vencida',
    metodoPago: 'Tarjeta de Crédito'
  },
  {
    id: 4,
    numeroFactura: 'FAC-2024-004',
    cliente: 'Servicios GHI Ltda.',
    fechaEmision: '2024-02-01',
    fechaVencimiento: '2024-03-01',
    subtotal: 3500.00,
    impuesto: 665.00,
    total: 4165.00,
    estado: 'Pagada',
    metodoPago: 'Efectivo'
  },
  {
    id: 5,
    numeroFactura: 'FAC-2024-005',
    cliente: 'Comercial JKL S.A.',
    fechaEmision: '2024-02-05',
    fechaVencimiento: '2024-03-05',
    subtotal: 15000.00,
    impuesto: 2850.00,
    total: 17850.00,
    estado: 'Pendiente',
    metodoPago: 'Transferencia Bancaria'
  },
  {
    id: 6,
    numeroFactura: 'FAC-2024-006',
    cliente: 'Tecnología MNO Inc.',
    fechaEmision: '2024-02-10',
    fechaVencimiento: '2024-03-10',
    subtotal: 9800.00,
    impuesto: 1862.00,
    total: 11662.00,
    estado: 'Pagada',
    metodoPago: 'Tarjeta de Débito'
  },
  {
    id: 7,
    numeroFactura: 'FAC-2024-007',
    cliente: 'Distribuidora PQR S.A.',
    fechaEmision: '2024-02-15',
    fechaVencimiento: '2024-03-15',
    subtotal: 6700.00,
    impuesto: 1273.00,
    total: 7973.00,
    estado: 'Vencida',
    metodoPago: 'Cheque'
  },
  {
    id: 8,
    numeroFactura: 'FAC-2024-008',
    cliente: 'Consultoría STU Ltda.',
    fechaEmision: '2024-02-20',
    fechaVencimiento: '2024-03-20',
    subtotal: 11200.00,
    impuesto: 2128.00,
    total: 13328.00,
    estado: 'Pendiente',
    metodoPago: 'Transferencia Bancaria'
  },
  {
    id: 9,
    numeroFactura: 'FAC-2024-009',
    cliente: 'Logística VWX S.A.',
    fechaEmision: '2024-02-25',
    fechaVencimiento: '2024-03-25',
    subtotal: 4500.00,
    impuesto: 855.00,
    total: 5355.00,
    estado: 'Pagada',
    metodoPago: 'Tarjeta de Crédito'
  },
  {
    id: 10,
    numeroFactura: 'FAC-2024-010',
    cliente: 'Construcción YZA Ltd.',
    fechaEmision: '2024-03-01',
    fechaVencimiento: '2024-04-01',
    subtotal: 18500.00,
    impuesto: 3515.00,
    total: 22015.00,
    estado: 'Pendiente',
    metodoPago: 'Efectivo'
  },
  {
    id: 11,
    numeroFactura: 'FAC-2024-011',
    cliente: 'Alimenticia BCD S.A.',
    fechaEmision: '2024-03-05',
    fechaVencimiento: '2024-04-05',
    subtotal: 7300.00,
    impuesto: 1387.00,
    total: 8687.00,
    estado: 'Pagada',
    metodoPago: 'Transferencia Bancaria'
  },
  {
    id: 12,
    numeroFactura: 'FAC-2024-012',
    cliente: 'Textiles EFG Ltda.',
    fechaEmision: '2024-03-10',
    fechaVencimiento: '2024-04-10',
    subtotal: 13800.00,
    impuesto: 2622.00,
    total: 16422.00,
    estado: 'Vencida',
    metodoPago: 'Cheque'
  },
  {
    id: 13,
    numeroFactura: 'FAC-2024-013',
    cliente: 'Farmacéutica HIJ S.A.',
    fechaEmision: '2024-03-15',
    fechaVencimiento: '2024-04-15',
    subtotal: 9500.00,
    impuesto: 1805.00,
    total: 11305.00,
    estado: 'Pendiente',
    metodoPago: 'Tarjeta de Débito'
  },
  {
    id: 14,
    numeroFactura: 'FAC-2024-014',
    cliente: 'Automotriz KLM Inc.',
    fechaEmision: '2024-03-20',
    fechaVencimiento: '2024-04-20',
    subtotal: 21000.00,
    impuesto: 3990.00,
    total: 24990.00,
    estado: 'Pagada',
    metodoPago: 'Transferencia Bancaria'
  },
  {
    id: 15,
    numeroFactura: 'FAC-2024-015',
    cliente: 'Mueblería NOP Ltda.',
    fechaEmision: '2024-03-25',
    fechaVencimiento: '2024-04-25',
    subtotal: 5600.00,
    impuesto: 1064.00,
    total: 6664.00,
    estado: 'Pendiente',
    metodoPago: 'Efectivo'
  }
];

