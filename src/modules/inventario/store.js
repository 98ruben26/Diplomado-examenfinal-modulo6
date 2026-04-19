import { defineStore } from 'pinia';

export const useInventarioStore = defineStore('inventario', {
  // 1. ESTADO: Los datos brutos
  state: () => ({
    productos: [],
    cargando: false,
    error: null,
    ultimaActualizacion: null
  }),

  // 2. GETTERS: Datos procesados (como las "computed" de la store)
  getters: {
    totalProductos: (state) => state.productos.length,
    
    productosCriticos: (state) => {
      return state.productos.filter(p => p.stock < 50);
    },
    
    obtenerProductoPorId: (state) => {
      return (id) => state.productos.find(p => p.id === id);
    }
  },

  // 3. ACCIONES: Funciones que modifican el estado (pueden ser asíncronas)
  actions: {
    async cargarInventario(sucursalId) {
      this.cargando = true;
      this.error = null;
      
      try {
        // Aquí conectarías con tu API real:
        // const response = await fetch(`/api/sucursales/${sucursalId}/productos`);
        // const data = await response.json();
        
        // Simulación de respuesta de API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = [
          { id: 101, nombre: "Amoxicilina 500mg", laboratorio: "Sante", precio: 45.00, stock: 120, vencimiento: "2026-10-15", categoria: "antibioticos" },
          { id: 102, nombre: "Paracetamol 500mg", laboratorio: "Bayer", precio: 5.50, stock: 15, vencimiento: "2024-05-20", categoria: "analgesicos" },
          { id: 103, nombre: "Ibuprofeno 400mg", laboratorio: "Vita", precio: 12.00, stock: 0, vencimiento: "2026-01-10", categoria: "analgesicos" },
        ];

        this.productos = mockData;
        this.ultimaActualizacion = new Date();
      } catch (err) {
        this.error = "No se pudo cargar el inventario. Intente de nuevo.";
        console.error(err);
      } finally {
        this.cargando = false;
      }
    },

    actualizarStock(productoId, nuevoStock) {
      const index = this.productos.findIndex(p => p.id === productoId);
      if (index !== -1) {
        this.productos[index].stock = parseInt(nuevoStock);
        // Aquí podrías disparar una petición PUT a tu backend
      }
    },

    agregarProducto(nuevoProducto) {
      this.productos.push({
        ...nuevoProducto,
        id: Math.floor(Math.random() * 1000) + 200 // Simulación de ID
      });
    }
  }
});