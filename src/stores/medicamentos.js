import { defineStore } from 'pinia';

export const useMedicamentosStore = defineStore('medicamentos', {
  state: () => ({

    lista: JSON.parse(localStorage.getItem('mis_medicamentos')) || [
    { id: 1, nombre: 'Paracetamol 500mg', stock: 5, critico: 10, categoria: 'Analgésicos' },


    // Lista inicial de medicamentos
    //lista: [
      //{ id: 1, nombre: 'Paracetamol 500mg', stock: 5, critico: 10, categoria: 'Analgésicos' },
      { id: 2, nombre: 'Ibuprofeno 400mg', stock: 15, critico: 10, categoria: 'Antiinflamatorios' },
      { id: 3, nombre: 'Amoxicilina 1g', stock: 3, critico: 8, categoria: 'Antibióticos' },
      { id: 4, nombre: 'Loratadina 10mg', stock: 20, critico: 5, categoria: 'Antihistamínicos' },
      { id: 5, nombre: 'Omeprazol 20mg', stock: 2, critico: 12, categoria: 'Protectores gástricos' }
    //]
    ]
  }),

  getters: {
    // Retorna solo los medicamentos cuyo stock es menor o igual al límite crítico
    stockCritico(state) {
      return state.lista.filter(med => med.stock <= med.critico);
    },
    
    // Conteo total para las tarjetas del dashboard
    totalCriticos() {
      return this.stockCritico.length;
    }
  },

  actions: {
    // Acción para agregar un nuevo medicamento al inventario
    agregarMedicamento(nuevoMed, idSucursal) {
      const registro = {
        id: Date.now(), // Genera un ID único basado en tiempo
        ...nuevoMed,
        stock: Number(nuevoMed.stock),
        critico: Number(nuevoMed.critico),
        sucursalId: nuevoMed.sucursalId || 1
      };
      
      this.lista.push(registro);
      localStorage.setItem('mis_medicamentos', JSON.stringify(this.lista));
    },
     
    // Opcional: Acción para actualizar el stock de uno existente
    actualizarStock(id, nuevoStock) {
      const index = this.lista.findIndex(m => m.id === id);
      if (index !== -1) {
        this.lista[index].stock = nuevoStock;
      }
    }
  }
});



