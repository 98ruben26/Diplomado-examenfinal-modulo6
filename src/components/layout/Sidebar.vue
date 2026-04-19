<script setup>
import { ref } from 'vue';

// En un escenario real, esto vendría de un Store (Pinia) o una API
const sucursales = ref([
  { id: 1, nombre: 'Sucursal Central', zona: 'Centro' },
  { id: 2, nombre: 'Farmacia Norte', zona: 'Vinto' },
  { id: 3, nombre: 'FarmaSur', zona: 'Sur' },
]);

const sucursalSeleccionada = ref(1);

const seleccionarSucursal = (id) => {
  sucursalSeleccionada.value = id;
};
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <span class="sidebar-title">Gestión de Sedes</span>
    </div>

    <div class="sidebar-content">
      <nav class="sidebar-nav">
        <p class="section-label">Seleccionar Sucursal</p>
        
        <ul class="sucursal-list">
          <li 
            v-for="sucursal in sucursales" 
            :key="sucursal.id"
            :class="['sucursal-item', { 'active': sucursalSeleccionada === sucursal.id }]"
            @click="seleccionarSucursal(sucursal.id)"
          >
            <div class="icon-marker">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </div>
            <div class="sucursal-info">
              <span class="nombre">{{ sucursal.nombre }}</span>
              <span class="zona">{{ sucursal.zona }}</span>
            </div>
          </li>
        </ul>
      </nav>

      <div class="sidebar-footer">
        <button class="btn-config">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
          Configuración
        </button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 260px;
  height: calc(100vh - 70px); /* Restamos la altura del Navbar */
  background-color: var(--bg-card);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 70px;
}

.sidebar-header {
  padding: 1.5rem;
  border-bottom: 1px solid #f0f0f0;
}

.sidebar-title {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--text-light);
  font-weight: 700;
}

.sidebar-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1rem 0;
}

.section-label {
  padding: 0 1.5rem 0.5rem;
  font-size: 0.85rem;
  color: var(--secondary);
  font-weight: 600;
}

.sucursal-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sucursal-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0.8rem 1.5rem;
  cursor: pointer;
  transition: var(--transition);
  border-left: 4px solid transparent;
}

.sucursal-item:hover {
  background-color: #f8f9fa;
  color: var(--primary);
}

.sucursal-item.active {
  background-color: #f0f9f4;
  color: var(--primary);
  border-left-color: var(--primary);
}

.icon-marker {
  display: flex;
  align-items: center;
  opacity: 0.6;
}

.active .icon-marker {
  opacity: 1;
}

.sucursal-info {
  display: flex;
  flex-direction: column;
}

.nombre {
  font-size: 0.95rem;
  font-weight: 500;
}

.zona {
  font-size: 0.75rem;
  color: var(--text-light);
}

.sidebar-footer {
  padding: 1.5rem;
  border-top: 1px solid #f0f0f0;
}

.btn-config {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 0.6rem;
  background: none;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  color: var(--text-main);
  font-size: 0.9rem;
  cursor: pointer;
}

.btn-config:hover {
  background-color: #f8f9fa;
  border-color: var(--primary);
  color: var(--primary);
}
</style>