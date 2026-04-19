<script setup>
import { ref, watch } from 'vue';
import AppInput from '@/components/common/AppInput.vue';

const emit = defineEmits(['filtrar']);

const filtros = ref({
  texto: '',
  categoria: '',
  soloStockBajo: false
});

// Vigilamos cambios en los filtros para emitirlos al instante
watch(filtros, (nuevosFiltros) => {
  emit('filtrar', { ...nuevosFiltros });
}, { deep: true });

const limpiarFiltros = () => {
  filtros.value = {
    texto: '',
    categoria: '',
    soloStockBajo: false
  };
};
</script>

<template>
  <div class="filtros-card card">
    <div class="filtros-grid">
      <div class="filtro-item busqueda">
        <AppInput
          v-model="filtros.texto"
          label="Buscar medicamento"
          placeholder="Nombre o principio activo..."
        />
      </div>

      <div class="filtro-item">
        <label class="filtro-label">Categoría</label>
        <select v-model="filtros.categoria" class="app-select">
          <option value="">Todas las categorías</option>
          <option value="analgesicos">Analgésicos</option>
          <option value="antibioticos">Antibióticos</option>
          <option value="suplementos">Suplementos</option>
          <option value="controlados">Medicamentos Controlados</option>
        </select>
      </div>

      <div class="filtro-item checks">
        <label class="checkbox-container">
          <input type="checkbox" v-model="filtros.soloStockBajo" />
          <span class="checkmark"></span>
          Solo Stock Bajo / Agotado
        </label>
      </div>

      <div class="filtro-item acciones">
        <button class="btn-limpiar" @click="limpiarFiltros">
          Limpiar filtros
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filtros-card {
  margin-bottom: 1.5rem;
  background-color: var(--bg-card);
}

.filtros-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 1.5rem;
  align-items: flex-end;
}

.filtro-label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--secondary);
  margin-bottom: 0.5rem;
}

/* Estilo para el Select (siguiendo la estética de AppInput) */
.app-select {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  background-color: white;
  color: var(--text-main);
  outline: none;
  transition: var(--transition);
  cursor: pointer;
}

.app-select:focus {
  border-color: var(--primary);
}

/* Estilo personalizado para el Checkbox */
.checkbox-container {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-main);
  cursor: pointer;
  user-select: none;
  padding-bottom: 0.8rem;
}

.btn-limpiar {
  background: none;
  border: none;
  color: var(--text-light);
  font-size: 0.85rem;
  text-decoration: underline;
  cursor: pointer;
  padding-bottom: 0.8rem;
  transition: var(--transition);
}

.btn-limpiar:hover {
  color: var(--danger);
}

/* Responsive */
@media (max-width: 1024px) {
  .filtros-grid {
    grid-template-columns: 1fr 1fr;
  }
  .busqueda { grid-column: span 2; }
}

@media (max-width: 600px) {
  .filtros-grid {
    grid-template-columns: 1fr;
  }
  .busqueda { grid-column: span 1; }
}
</style>