export interface Factura {
  id: number;
  numeroFactura: string;
  cliente: string;
  fechaEmision: string;
  fechaVencimiento: string;
  subtotal: number;
  impuesto: number;
  total: number;
  estado: 'Pagada' | 'Pendiente' | 'Vencida';
  metodoPago: string;
}

