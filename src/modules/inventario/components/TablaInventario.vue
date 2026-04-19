<script setup>
import { computed } from 'vue';
import AppButton from '@/components/common/AppButton.vue';

/**
 * Propiedades:
 * - productos: Array de objetos (medicamentos)
 * - cargando: Estado de carga de la API
 */
const props = defineProps({
  productos: {
    type: Array,
    required: true
  },
  cargando: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['editar', 'eliminar', 'actualizar-stock']);

// Función para determinar visualmente el estado del inventario
const definirEstadoStock = (cantidad) => {
  if (cantidad <= 0) return { texto: 'Agotado', clase: 'status-danger' };
  if (cantidad < 50) return { texto: 'Stock Bajo', clase: 'status-warning' };
  return { texto: 'Disponible', clase: 'status-success' };
};

// Formateador de moneda (Bolivianos o moneda local)
const formatearPrecio = (valor) => {
  return new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(valor);
};
</script>

<template>
  <div class="tabla-container card">
    <div v-if="cargando" class="loading-overlay">
      <span class="loader"></span>
      <p>Actualizando inventario...</p>
    </div>

    <table class="tabla-farmacia">
      <thead>
        <tr>
          <th>Medicamento</th>
          <th>Laboratorio</th>
          <th>Vencimiento</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Estado</th>
          <th class="text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="prod in productos" :key="prod.id" class="fila-producto">
          <td>
            <div class="prod-info">
              <span class="prod-nombre">{{ prod.nombre }}</span>
              <span class="prod-sku">ID: {{ prod.id }}</span>
            </div>
          </td>
          <td>{{ prod.laboratorio || 'N/A' }}</td>
          <td>
            <span :class="{'text-danger': new Date(prod.vencimiento) < new Date()}">
              {{ prod.vencimiento }}
            </span>
          </td>
          <td>{{ formatearPrecio(prod.precio) }}</td>
          <td>
            <strong>{{ prod.stock }}</strong> u.
          </td>
          <td>
            <span :class="['badge-status', definirEstadoStock(prod.stock).clase]">
              {{ definirEstadoStock(prod.stock).texto }}
            </span>
          </td>
          <td class="acciones-cell">
            <AppButton variant="outline" @click="emit('actualizar-stock', prod)">
              📦 Stock
            </AppButton>
            <AppButton variant="secondary" @click="emit('editar', prod)">
              ✏️
            </AppButton>
          </td>
        </tr>
        
        <tr v-if="productos.length === 0 && !cargando">
          <td colspan="7" class="empty-state">
            No se encontraron productos en esta sucursal.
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
  padding: 0; /* Para que la tabla llegue a los bordes de la card */
}

.tabla-farmacia {
  width: 100%;
  border-collapse: collapse;
}

.fila-producto:hover {
  background-color: #fcfdfd;
}

.prod-info {
  display: flex;
  flex-direction: column;
}

.prod-nombre {
  font-weight: 600;
  color: var(--secondary);
}

.prod-sku {
  font-size: 0.75rem;
  color: var(--text-light);
}

/* Badges de Estado */
.badge-status {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.status-success { background: #e3f9e5; color: var(--success); }
.status-warning { background: #fff4e5; color: #b45d00; }
.status-danger { background: #ffe5e5; color: var(--danger); }

/* Acciones */
.acciones-cell {
  display: flex;
  gap: 8px;
  justify-content: center;
}

.text-center { text-align: center; }
.text-danger { color: var(--danger); font-weight: bold; }

.empty-state {
  padding: 3rem;
  text-align: center;
  color: var(--text-light);
}

/* Overlay de carga */
.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.loader {
  width: 30px;
  height: 30px;
  border: 3px solid var(--border-color);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 10px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>