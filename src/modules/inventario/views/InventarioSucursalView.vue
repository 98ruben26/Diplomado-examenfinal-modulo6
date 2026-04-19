<script setup>
import { ref, onMounted, computed } from 'vue';
import FiltrosBusqueda from '../components/FiltrosBusqueda.vue';
import TablaInventario from '../components/TablaInventario.vue';
import AppButton from '@/components/common/AppButton.vue';
import { useMedicamentosStore } from '@/stores/medicamentos';
import { useRoute } from 'vue-router';






// 1. ESTADO DE LOS DATOS
const medStore = useMedicamentosStore();// Ahora 'medStore.lista' contiene todos los medicamentos registrados por el admin
const productosRaw = ref([]);
const cargando = ref(true);
const filtrosActuales = ref({
  texto: '',
  categoria: '',
  soloStockBajo: false
});

const route = useRoute();

// 1. Obtenemos el ID de la sucursal desde la URL (ej: /sucursal/2)
const idSedeActual = computed(() => parseInt(route.params.id));

// 2. Filtramos la lista global para mostrar solo lo de esta sede
const inventarioFiltrado = computed(() => {
  return medStore.lista.filter(producto => producto.sucursalId === idSedeActual.value);
});




// 2. SIMULACIÓN DE CARGA DE API (Efecto de red)
onMounted(() => {
  setTimeout(() => {
    productosRaw.value = [
      { id: 101, nombre: "Amoxicilina 500mg", laboratorio: "Sante", precio: 45.00, stock: 120, vencimiento: "2026-10-15", categoria: "antibioticos" },
      { id: 102, nombre: "Paracetamol 500mg", laboratorio: "Bayer", precio: 5.50, stock: 15, vencimiento: "2024-05-20", categoria: "analgesicos" },
      { id: 103, nombre: "Ibuprofeno 400mg", laboratorio: "Vita", precio: 12.00, stock: 0, vencimiento: "2026-01-10", categoria: "analgesicos" },
      { id: 104, nombre: "Complejo B", laboratorio: "Sigma", precio: 30.00, stock: 85, vencimiento: "2027-12-30", categoria: "suplementos" },
      { id: 105, nombre: "Azitromicina 500mg", laboratorio: "Genfar", precio: 65.00, stock: 45, vencimiento: "2025-08-12", categoria: "antibioticos" },
    ];
    cargando.value = false;
  }, 800);
});

// 3. LÓGICA DE FILTRADO REACTIVO
const productosFiltrados = computed(() => {
  return productosRaw.value.filter(p => {
    const coincideTexto = p.nombre.toLowerCase().includes(filtrosActuales.value.texto.toLowerCase()) ||
                         p.id.toString().includes(filtrosActuales.value.texto);
    const coincideCat = filtrosActuales.value.categoria === "" || p.categoria === filtrosActuales.value.categoria;
    const coincideStock = !filtrosActuales.value.soloStockBajo || p.stock < 50;

    return coincideTexto && coincideCat && coincideStock;
  });
});

// 4. MANEJADORES DE EVENTOS
const manejarFiltros = (nuevosFiltros) => {
  filtrosActuales.value = nuevosFiltros;
};

const actualizarStock = (producto) => {
  const nuevoStock = prompt(`Actualizar stock para ${producto.nombre}:`, producto.stock);
  if (nuevoStock !== null) {
    producto.stock = parseInt(nuevoStock);
  }
};

const abrirFormularioNuevo = () => {
  alert("Abriendo formulario para nuevo producto...");
};
</script>

<template>



  <div class="view-container">
    <header class="view-header">
      <div class="header-text">
        <h1>Control de Inventario General</h1>
        <p class="subtitle">Administración de stock y vencimientos por sucursal</p>
      </div>
    </header>     
  </div>

  <tbody>
  <tr v-for="item in medStore.lista" :key="item.id">
    <td>
      <strong>{{ item.nombre }}</strong><br>
      <small>ID: {{ item.id }}</small>
    </td>
    <td>{{ item.laboratorio }}</td>
    <td>{{ item.vencimiento }}</td>
    <td>Bs {{ item.precio }}</td>
    <td>{{ item.stock }} u.</td>
    <td>
      <span :class="['status-badge', item.stock === 0 ? 'agotado' : (item.stock <= item.critico ? 'bajo' : 'disponible')]">
        {{ item.stock === 0 ? 'AGOTADO' : (item.stock <= item.critico ? 'STOCK BAJO' : 'DISPONIBLE') }}
      </span>
    </td>
    <td class="acciones">
      <button class="btn-stock">📦 Stock</button>
      <button class="btn-edit">✏️</button>
    </td>
  </tr>
</tbody>



</template>

<style scoped>
.view-container {
  padding: 1.5rem;
  animation: fadeIn 0.4s ease-out;
}

.view-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header-text h1 {
  margin-bottom: 0.2rem;
  font-size: 1.8rem;
}

.subtitle {
  color: var(--text-light);
  font-size: 0.95rem;
}

/* Rejilla de estadísticas rápidas */
.stats-grid {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.stat-card {
  background: white;
  padding: 1rem 1.5rem;
  border-radius: var(--radius);
  border: 1px solid var(--border-color);
  min-width: 150px;
  display: flex;
  flex-direction: column;
}

.stat-card.warning {
  border-left: 4px solid var(--warning);
}

.stat-label {
  font-size: 0.8rem;
  color: var(--text-light);
  text-transform: uppercase;
  font-weight: 700;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--secondary);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 600px) {
  .view-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
}
</style>