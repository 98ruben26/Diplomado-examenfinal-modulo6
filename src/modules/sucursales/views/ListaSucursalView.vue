<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import BusquedaSucursal from '../components/BusquedaSucursal.vue';
import TablaSucursal from '../components/TablaSucursal.vue';
import AppButton from '@/components/common/AppButton.vue';

const router = useRouter();

// 1. ESTADO DE LAS SUCURSALES
const sucursalesRaw = ref([]);
const cargando = ref(true);
const filtros = ref({
  termino: '',
  zona: '',
  soloAbiertas: false
});

// 2. CARGA INICIAL (Simulación de API)
onMounted(() => {
  setTimeout(() => {
    sucursalesRaw.value = [
      { id: 1, nombre: 'Sucursal Central', direccion: 'Av. Blanco Galindo KM 5', zona: 'Central', telefono: '4455667', horario: '07:00 - 23:00' },
      { id: 2, nombre: 'Farmacia Norte - Vinto', direccion: 'Calle Simón Bolívar #123', zona: 'Norte', telefono: '4411223', horario: '08:00 - 22:00' },
      { id: 3, nombre: 'FarmaSur', direccion: 'Av. Panamericana esq. Tiahuanaco', zona: 'Sur', telefono: '4488990', horario: '08:00 - 21:00' },
      { id: 4, nombre: 'Sucursal Este - Sacaba', direccion: 'Plaza Principal Sacaba', zona: 'Este', telefono: '4433445', horario: '24 Horas' },
    ];
    cargando.value = false;
  }, 600);
});

// 3. LÓGICA DE FILTRADO
const sucursalesFiltradas = computed(() => {
  return sucursalesRaw.value.filter(s => {
    const coincideTexto = s.nombre.toLowerCase().includes(filtros.value.termino.toLowerCase()) ||
                         s.direccion.toLowerCase().includes(filtros.value.termino.toLowerCase());
    const coincideZona = filtros.value.zona === '' || s.zona === filtros.value.zona;
    
    // Aquí podrías añadir lógica real de horas para "soloAbiertas"
    return coincideTexto && coincideZona;
  });
});

// 4. ACCIONES
const actualizarFiltros = (nuevosFiltros) => {
  filtros.value = nuevosFiltros;
};

const irAInventario = (id) => {
  // Navegación programática al inventario de la sucursal
  router.push({ name: 'inventario-sucursal', params: { id } });
};

const nuevaSucursal = () => {
  console.log("Abriendo modal de registro de sucursal...");
};




</script>

<template>
  <div class="view-container">
    <header class="view-header">
      <div class="header-info">
        <h1>Sucursales Farmacéuticas</h1>
        <p class="description">
          Gestiona las ubicaciones y el acceso al stock de la red de farmacias.
        </p>
      </div>    

      <AppButton variant="primary" @click="nuevaSucursal">
        + Registrar Sede
      </AppButton>
    </header>

    <div class="overview-cards">
      <div class="mini-card">
        <span class="label">Total Sedes</span>
        <span class="value">{{ sucursalesRaw.length }}</span>
      </div>
      <div class="mini-card">
        <span class="label">Zonas Activas</span>
        <span class="value">{{ [...new Set(sucursalesRaw.map(s => s.zona))].length }}</span>
      </div>
    </div>

    <BusquedaSucursal @buscar="actualizarFiltros" />

    <TablaSucursal 
      :sucursales="sucursalesFiltradas" 
      :cargando="cargando"
      @ver-inventario="irAInventario"
    />
  </div>

  
</template>

<style scoped>
.view-container {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.view-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2.5rem;
}

.header-info h1 {
  font-size: 2rem;
  color: var(--secondary);
  margin-bottom: 0.5rem;
}

.description {
  color: var(--text-light);
  font-size: 1rem;
}

/* Overview Cards */
.overview-cards {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.mini-card {
  background: white;
  padding: 1.2rem;
  border-radius: var(--radius);
  border: 1px solid var(--border-color);
  flex: 1;
  max-width: 200px;
  box-shadow: var(--shadow);
}

.mini-card .label {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-light);
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}

.mini-card .value {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--primary);
}

/* Adaptación para tablets/móviles */
@media (max-width: 768px) {
  .view-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }
  
  .overview-cards {
    flex-wrap: wrap;
  }
  
  .mini-card {
    max-width: none;
    width: 100%;
  }
}
</style>