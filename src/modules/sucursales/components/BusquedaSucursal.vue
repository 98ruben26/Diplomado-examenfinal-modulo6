<script setup>
import { ref, watch } from 'vue';
import AppInput from '@/components/common/AppInput.vue';

const emit = defineEmits(['buscar']);

const filtros = ref({
  termino: '',
  zona: '',
  soloAbiertas: false
});

// Emitimos los cambios automáticamente para una búsqueda "en vivo"
watch(filtros, (val) => {
  emit('buscar', { ...val });
}, { deep: true });

const limpiar = () => {
  filtros.value = {
    termino: '',
    zona: '',
    soloAbiertas: false
  };
};
</script>

<template>
  <div class="busqueda-sucursal card">
    <div class="grid-filtros">
      <div class="campo">
        <AppInput 
          v-model="filtros.termino"
          label="Buscar Sucursal"
          placeholder="Nombre o dirección..."
        />
      </div>

      <div class="campo">
        <label class="label-custom">Filtrar por Zona</label>
        <select v-model="filtros.zona" class="select-custom">
          <option value="">Todas las zonas</option>
          <option value="Norte">Zona Norte</option>
          <option value="Sur">Zona Sur</option>
          <option value="Central">Zona Central</option>
          <option value="Este">Zona Este</option>
        </select>
      </div>

      <div class="campo checks">
        <label class="toggle-container">
          <input type="checkbox" v-model="filtros.soloAbiertas" />
          <span class="slider"></span>
          <span class="toggle-text">Mostrar solo abiertas</span>
        </label>
      </div>

      <div class="campo">
        <button class="btn-reset" @click="limpiar">
          Restablecer
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.busqueda-sucursal {
  margin-bottom: 1.5rem;
  background-color: var(--bg-card);
  border-left: 4px solid var(--primary); /* Acento visual */
}

.grid-filtros {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr auto;
  gap: 1.5rem;
  align-items: flex-end;
}

.label-custom {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--secondary);
  margin-bottom: 0.5rem;
}

.select-custom {
  width: 100%;
  padding: 0.72rem 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  background-color: #fff;
  font-size: 0.95rem;
  outline: none;
  transition: var(--transition);
}

.select-custom:focus {
  border-color: var(--primary);
}

/* Estilo para el Toggle Switch */
.toggle-container {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding-bottom: 0.8rem;
}

.toggle-text {
  font-size: 0.9rem;
  color: var(--text-main);
  font-weight: 500;
}

.btn-reset {
  background: none;
  border: none;
  color: var(--text-light);
  font-size: 0.85rem;
  text-decoration: underline;
  cursor: pointer;
  padding-bottom: 0.8rem;
}

.btn-reset:hover {
  color: var(--danger);
}

/* Responsive */
@media (max-width: 992px) {
  .grid-filtros {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .grid-filtros {
    grid-template-columns: 1fr;
  }
}
</style>