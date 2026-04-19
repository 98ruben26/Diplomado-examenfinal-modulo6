<script setup>
import AppButton from '@/components/common/AppButton.vue';
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useMedicamentosStore } from '@/stores/medicamentos';

const route = useRoute();
const medStore = useMedicamentosStore();

// Obtenemos el ID de la sede desde la URL o el estado
const sedeIdActual = route.params.id; 

const medicamentosDeEstaSede = computed(() => {
  // Convertimos a Number si los IDs en el store son números
  return medStore.lista.filter(med => med.sucursalId === Number(sedeIdActual));
});



// Filtramos los medicamentos que pertenecen a esta sucursal específica


const props = defineProps({
  sucursales: {
    type: Array,
    required: true
  },
  cargando: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['ver-inventario', 'editar-sucursal']);

// Función para simular si una sucursal está abierta según la hora (opcional)
const esHorarioLaboral = () => {
  const hora = new Date().getHours();
  return hora >= 8 && hora <= 22;
};
</script>

<template>
  <div class="tabla-container card">
    <div v-if="cargando" class="loading-overlay">
      <div class="loader"></div>
    </div>

    <table class="tabla-sucursales">
      <thead>
        <tr>
          <th>Nombre de Sede</th>
          <th>Ubicación / Zona</th>
          <th>Contacto</th>
          <th>Horario</th>
          <th>Estado</th>
          <th class="text-right">Gestión</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="sucursal in sucursales" :key="sucursal.id" class="fila-sucursal">
          <td>
            <div class="sede-principal">
              <span class="sede-nombre">{{ sucursal.nombre }}</span>
              <span class="sede-id">ID: #{{ sucursal.id.toString().padStart(3, '0') }}</span>
            </div>
          </td>
          <td>
            <div class="ubicacion-info">
              <p>{{ sucursal.direccion }}</p>
              <small>{{ sucursal.zona }}</small>
            </div>
          </td>
          <td>
            <div class="contacto-info">
              <span>📞 {{ sucursal.telefono }}</span>
            </div>
          </td>
          <td>{{ sucursal.horario || '08:00 - 22:00' }}</td>
          <td>
            <span :class="['status-pill', esHorarioLaboral() ? 'open' : 'closed']">
              {{ esHorarioLaboral() ? 'Abierto' : 'Cerrado' }}
            </span>
          </td>
          <td class="text-right">
            <div class="acciones-group">
              <AppButton variant="primary" @click="emit('ver-inventario', sucursal.id)">
                Ver Stock
              </AppButton>
             
              <button class="btn-gestion" @click="emit('ver-inventario', sucursal.id)">
                ⚙️
              </button>


            </div>
          </td>
        </tr>
      </tbody>
    </table>






  </div>
</template>

<style scoped>
.tabla-container {
  position: relative;
  overflow: hidden;
  padding: 0;
}

.tabla-sucursales {
  width: 100%;
  border-collapse: collapse;
}

.fila-sucursal:hover {
  background-color: #f9fbfd;
}

/* Información de Sede */
.sede-principal {
  display: flex;
  flex-direction: column;
}

.sede-nombre {
  font-weight: 700;
  color: var(--secondary);
  font-size: 1rem;
}

.sede-id {
  font-size: 0.75rem;
  color: var(--text-light);
}

.ubicacion-info p {
  margin: 0;
  font-size: 0.9rem;
}

.ubicacion-info small {
  color: var(--primary-dark);
  font-weight: 600;
}

.contacto-info {
  font-size: 0.85rem;
  color: var(--text-main);
}

/* Status Pill */
.status-pill {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
}

.status-pill.open {
  background-color: #e3f9e5;
  color: var(--success);
}

.status-pill.closed {
  background-color: #f1f3f5;
  color: var(--text-light);
}

/* Acciones */
.acciones-group {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.text-right {
  text-align: right;
  padding-right: 1.5rem;
}

/* Loader */
.loading-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 5;
}

.loader {
  width: 25px;
  height: 25px;
  border: 3px solid var(--border-color);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }
</style>