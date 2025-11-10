import React, { useState, useEffect, useMemo } from 'react';
import { Factura } from '../types/Factura';
import { facturaService } from '../services/facturaService';
import './TablaFacturas.css';

type OrdenColumna = 'numeroFactura' | 'cliente' | 'fechaEmision' | 'fechaVencimiento' | 'total' | 'estado';
type DireccionOrden = 'asc' | 'desc';

const TablaFacturas: React.FC = () => {
  const [facturas, setFacturas] = useState<Factura[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [filtro, setFiltro] = useState<string>('');
  const [columnaOrden, setColumnaOrden] = useState<OrdenColumna | null>(null);
  const [direccionOrden, setDireccionOrden] = useState<DireccionOrden>('asc');

  useEffect(() => {
    cargarFacturas();
  }, []);

  const cargarFacturas = async () => {
    try {
      setCargando(true);
      setError('');
      const data = await facturaService.obtenerFacturas();
      setFacturas(data);
    } catch (err) {
      setError('Error al cargar las facturas. Por favor, intenta nuevamente.');
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  const manejarOrden = (columna: OrdenColumna) => {
    if (columnaOrden === columna) {
      // Si ya está ordenado por esta columna, invertir dirección
      setDireccionOrden(direccionOrden === 'asc' ? 'desc' : 'asc');
    } else {
      // Nueva columna, ordenar ascendente
      setColumnaOrden(columna);
      setDireccionOrden('asc');
    }
  };

  const facturasFiltradas = useMemo(() => {
    let resultado = [...facturas];

    // Aplicar filtro
    if (filtro) {
      const filtroLower = filtro.toLowerCase();
      resultado = resultado.filter((factura) =>
        factura.numeroFactura.toLowerCase().includes(filtroLower) ||
        factura.cliente.toLowerCase().includes(filtroLower) ||
        factura.estado.toLowerCase().includes(filtroLower) ||
        factura.metodoPago.toLowerCase().includes(filtroLower) ||
        factura.total.toString().includes(filtroLower)
      );
    }

    // Aplicar ordenamiento
    if (columnaOrden) {
      resultado.sort((a, b) => {
        let valorA: any = a[columnaOrden];
        let valorB: any = b[columnaOrden];

        // Convertir a minúsculas si son strings
        if (typeof valorA === 'string') valorA = valorA.toLowerCase();
        if (typeof valorB === 'string') valorB = valorB.toLowerCase();

        if (valorA < valorB) return direccionOrden === 'asc' ? -1 : 1;
        if (valorA > valorB) return direccionOrden === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return resultado;
  }, [facturas, filtro, columnaOrden, direccionOrden]);

  const formatearMoneda = (valor: number): string => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(valor);
  };

  const formatearFecha = (fecha: string): string => {
    return new Date(fecha).toLocaleDateString('es-CL', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const obtenerClaseEstado = (estado: string): string => {
    switch (estado) {
      case 'Pagada':
        return 'estado-pagada';
      case 'Pendiente':
        return 'estado-pendiente';
      case 'Vencida':
        return 'estado-vencida';
      default:
        return '';
    }
  };

  const renderIconoOrden = (columna: OrdenColumna) => {
    if (columnaOrden !== columna) {
      return <span className="icono-orden">⇅</span>;
    }
    return direccionOrden === 'asc' ? 
      <span className="icono-orden activo">▲</span> : 
      <span className="icono-orden activo">▼</span>;
  };

  if (cargando) {
    return (
      <div className="contenedor-facturas">
        <div className="cargando">
          <div className="spinner"></div>
          <p>Cargando facturas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="contenedor-facturas">
        <div className="error">
          <p>{error}</p>
          <button onClick={cargarFacturas} className="boton-reintentar">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="contenedor-facturas">
      <div className="encabezado">
        <h1>Sistema de Gestión de Facturas</h1>
        <p className="subtitulo">Visualización y gestión de facturas en tiempo real</p>
      </div>

      <div className="seccion-filtro">
        <input
          type="text"
          className="input-filtro"
          placeholder="🔍 Buscar por número de factura, cliente, estado, método de pago o monto..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
        <div className="info-resultados">
          Mostrando {facturasFiltradas.length} de {facturas.length} facturas
        </div>
      </div>

      <div className="contenedor-tabla">
        <table className="tabla-facturas">
          <thead>
            <tr>
              <th onClick={() => manejarOrden('numeroFactura')} className="ordenable">
                Nº Factura {renderIconoOrden('numeroFactura')}
              </th>
              <th onClick={() => manejarOrden('cliente')} className="ordenable">
                Cliente {renderIconoOrden('cliente')}
              </th>
              <th onClick={() => manejarOrden('fechaEmision')} className="ordenable">
                Fecha Emisión {renderIconoOrden('fechaEmision')}
              </th>
              <th onClick={() => manejarOrden('fechaVencimiento')} className="ordenable">
                Vencimiento {renderIconoOrden('fechaVencimiento')}
              </th>
              <th className="columna-numero">Subtotal</th>
              <th className="columna-numero">Impuesto</th>
              <th onClick={() => manejarOrden('total')} className="ordenable columna-numero">
                Total {renderIconoOrden('total')}
              </th>
              <th onClick={() => manejarOrden('estado')} className="ordenable">
                Estado {renderIconoOrden('estado')}
              </th>
              <th>Método Pago</th>
            </tr>
          </thead>
          <tbody>
            {facturasFiltradas.length === 0 ? (
              <tr>
                <td colSpan={9} className="sin-resultados">
                  No se encontraron facturas que coincidan con tu búsqueda
                </td>
              </tr>
            ) : (
              facturasFiltradas.map((factura) => (
                <tr key={factura.id}>
                  <td className="columna-numero-factura">{factura.numeroFactura}</td>
                  <td className="columna-cliente">{factura.cliente}</td>
                  <td>{formatearFecha(factura.fechaEmision)}</td>
                  <td>{formatearFecha(factura.fechaVencimiento)}</td>
                  <td className="columna-numero">{formatearMoneda(factura.subtotal)}</td>
                  <td className="columna-numero">{formatearMoneda(factura.impuesto)}</td>
                  <td className="columna-numero columna-total">{formatearMoneda(factura.total)}</td>
                  <td>
                    <span className={`badge-estado ${obtenerClaseEstado(factura.estado)}`}>
                      {factura.estado}
                    </span>
                  </td>
                  <td className="columna-metodo-pago">{factura.metodoPago}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pie-tabla">
        <div className="resumen">
          <div className="resumen-item">
            <span className="resumen-label">Total Pagadas:</span>
            <span className="resumen-valor">
              {facturas.filter(f => f.estado === 'Pagada').length}
            </span>
          </div>
          <div className="resumen-item">
            <span className="resumen-label">Total Pendientes:</span>
            <span className="resumen-valor">
              {facturas.filter(f => f.estado === 'Pendiente').length}
            </span>
          </div>
          <div className="resumen-item">
            <span className="resumen-label">Total Vencidas:</span>
            <span className="resumen-valor">
              {facturas.filter(f => f.estado === 'Vencida').length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TablaFacturas;

