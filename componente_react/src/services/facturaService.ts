import axios from 'axios';
import { Factura } from '../types/Factura';
import { facturasData } from '../data/facturasData';

// Simulación de un endpoint REST
// En un entorno real, esto consumiría una API real
const API_URL = '/api/facturas';

export const facturaService = {
  // Simula una petición GET al endpoint
  obtenerFacturas: async (): Promise<Factura[]> => {
    try {
      // Simulamos un delay de red para hacer más realista la llamada
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // En producción, esto sería:
      // const response = await axios.get<Factura[]>(API_URL);
      // return response.data;
      
      // Para la simulación, devolvemos los datos mock
      return Promise.resolve(facturasData);
    } catch (error) {
      console.error('Error al obtener facturas:', error);
      throw error;
    }
  },

  // Método adicional para demostrar el uso de axios
  obtenerFacturaPorId: async (id: number): Promise<Factura | undefined> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // En producción:
      // const response = await axios.get<Factura>(`${API_URL}/${id}`);
      // return response.data;
      
      return Promise.resolve(facturasData.find(f => f.id === id));
    } catch (error) {
      console.error(`Error al obtener factura ${id}:`, error);
      throw error;
    }
  }
};

