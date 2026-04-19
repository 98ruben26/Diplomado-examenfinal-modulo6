<script setup>
import { ref } from 'vue';
import { computed } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useMedicamentosStore } from '@/stores/medicamentos';
import AppButton from '@/components/common/AppButton.vue';


const authStore = useAuthStore();
const medStore = useMedicamentosStore();
const mostrarFormulario = ref(false); // Esta variable controla la visibilidad
const seccionActiva = ref('dashboard');
const sucursalSeleccionada = ref(1); // Por defecto la Sede 1



// En AdminView.vue
const sedes = [
  { id: 1, nombre: 'Sede Norte', imagen: './src/assets/img/farmacia1.jpg', zona: 'Vinto' },
  { id: 2, nombre: 'Sede Sur', imagen: './src/assets/img/farmacia2.jpg', zona: 'Centro' },
  { id: 3, nombre: 'Sede Este', imagen: './src/assets/img/farmacia3.jpg', zona: 'Zona Este' },
  { id: 4, nombre: 'Sede Oeste', imagen: './src/assets/img/farmacia4.jpeg', zona: 'Quillacollo' }
];





const estadisticas = computed(() => [
  { titulo: 'Sedes Totales', valor: 4, icono: '🏢' },
  {  titulo: 'Stock Crítico', valor: medStore.totalCriticos, icono: '⚠️'  },
  // Usamos el getter que creaste en el store
  { titulo: 'Usuarios Activos', valor: authStore.conteoActivos, icono: '👥' }
]);

// Estado para mostrar formulario de nuevo medicamento

const nuevoMed = ref({
  nombre: '',
  stock: 0,
  critico: 0,
  categoria: '',
  sucursalId: 1,
});

const guardarMedicamento = () => {
  medStore.agregarMedicamento(nuevoMed.value);
  // Limpiar formulario y cerrar modal...
};



/*
const guardarMedicamento = () => {
  // 1. Validación básica
  if (!nuevoMed.value.nombre) {
    alert("El nombre del medicamento es obligatorio");
    return;
  }

  // 2. Guardar en el store de medicamentos
  medStore.agregarMedicamento({ ...nuevoMed.value });

  // 3. Limpiar los campos del formulario
  nuevoMed.value = {
    nombre: '',
    stock: 0,
    critico: 0,
    categoria: ''
  };

  // 4. CERRAR EL MODAL (esto es lo que hace que desaparezca la ventana)
  mostrarFormulario.value = false;
  
  console.log("Medicamento guardado con éxito");
};
*/




const confirmarRegistro = () => {
  if (nuevoMed.value.nombre === '') return alert("El nombre es obligatorio");

  // Llamamos a la acción del Store de medicamentos
  //medStore.agregarMedicamento({ ...nuevoMed.value });
  medStore.agregarMedicamento({ ...nuevoMed.value }, nuevoMed.value.sucursalId);

  // Limpiamos y cerramos
  //nuevoMed.value = { nombre: '', stock: 0, critico: 0 };
 // mostrarFormulario.value = false;

  nuevoMed.value = { nombre: '', stock: 0, critico: 0, sucursalId: 1 };
  mostrarFormulario.value = false;
};



</script>

<template>
  <div class="admin-container">
    
    <header class="admin-header">
      <div class="header-titles">
        <h1>Centro de Control</h1>
        <p class="subtitle">Gestión centralizada de farmacia</p>
      </div>
      <div class="user-meta">
        <span class="user-name">Hola, <strong>{{ authStore.user?.nombre || 'Admin' }}</strong></span>
        <span class="role-badge">{{ authStore.rol }}</span>
      </div>
    </header>




    <div class="stats-grid">
  <div 
    v-for="stat in estadisticas" 
    :key="stat.titulo" 
    class="stat-card"
    :class="{ 'clickable-card': stat.titulo === 'Sedes Totales' }"
    @click="stat.titulo === 'Sedes Totales' ? (seccionActiva = 'sucursales_visual') : null"
  >
    <div class="stat-icon-wrapper">{{ stat.icono }}</div>
    <div class="stat-info">
      <h3>{{ stat.titulo }}</h3>
      <p class="stat-value">{{ stat.valor }}</p>
    </div>
  </div>
</div>

<section v-if="seccionActiva === 'sucursales_visual'" class="admin-section fade-in">
  <div class="section-header">
    <h2>Galería de Sedes</h2>
    <AppButton variant="outline" @click="seccionActiva = 'dashboard'">Volver al Panel</AppButton>
  </div>

  <div class="grid-sedes">
    <div v-for="sede in sedes" :key="sede.id" class="sede-card-visual">
      <div class="sede-image-container">
        <img :src="sede.imagen" :alt="sede.nombre" class="sede-img">
        <div class="sede-badge">{{ sede.zona }}</div>
      </div>
      <div class="sede-content">
        <h4>{{ sede.nombre }}</h4>
        <p>ID de Gestión: #{{ sede.id.toString().padStart(3, '0') }}</p>
        <AppButton size="small" @click="seccionActiva = 'sucursales'">Gestionar Stock</AppButton>
      </div>
    </div>
  </div>
</section>











    
    <nav class="admin-nav-tabs">
        <button :class="{ active: seccionActiva === 'dashboard' }" @click="seccionActiva = 'dashboard'">Resumen</button>
        <button :class="{ active: seccionActiva === 'stock' }" @click="seccionActiva = 'stock'">Inventario y Alertas</button>
        <button :class="{ active: seccionActiva === 'usuarios' }" @click="seccionActiva = 'usuarios'">Equipo Online</button>
        <button :class="{ active: seccionActiva === 'productos' }" @click="seccionActiva = 'productos'">Catálogo</button>
    </nav>

    <main class="admin-main-content card">
      
      
      <div v-if="seccionActiva === 'dashboard'" class="welcome-content">
        <span style="font-size: 5rem;">📊</span> <h2>Panel de Monitoreo General</h2>
        <p>Selecciona una pestaña superior para gestionar el catálogo o supervisar al personal.</p>
      </div>

      

      <div v-if="seccionActiva === 'stock'" class="table-section">
        <div class="section-header">
          <h3>Control de Existencias</h3>
          <button class="btn-add-primary" @click="mostrarFormulario = true">
            + Nuevo Medicamento
          </button>
          
        </div>

        ########## Aquí se muestra la tabla de medicamentos con su stock y estado #
        <div class="table-wrapper">
          <table class="modern-table">
            <thead>
              <tr>
                <th>Medicamento</th>
                <th>Categoría</th>
                <th>Stock</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="producto in medStore.lista" :key="producto.id">
                <td class="font-bold">{{ producto.nombre }}</td>
                <td><span class="category-tag">{{ producto.categoria || 'General' }}</span></td>
                <td>{{ producto.stock }} uds.</td>
                <td>
                  <span :class="['status-pill', producto.stock <= producto.critico ? 'pill-danger' : 'pill-success']">
                    {{ producto.stock <= producto.critico ? 'Reposición' : 'Óptimo' }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="seccionActiva === 'usuarios'" class="table-section">
        <h3>Personal del Sistema</h3>
        <div class="table-wrapper">
          <table class="modern-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Rol de Acceso</th>
                <th>Conexión</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in authStore.usuariosActivos" :key="user.id">
                <td>{{ user.nombre }}</td>
                <td><span class="role-tag">{{ user.rol }}</span></td>
                <td>
                  <div class="status-indicator">
                    <span class="dot pulse"></span> Activo
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <div class="admin-body">
        <div v-if="seccionActiva === 'productos'" class="section-container">
            <div class="section-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
              <h3>Catálogo Maestro de Productos</h3>
              <button 
                class="btn-guardar" 
                @click="mostrarFormulario = true"
              >
                + Nuevo Medicamento1
              </button>
        </div>

        <table class="admin-table">
              <thead>
                <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Stock</th>
                </tr>
              </thead>
                <tbody>
                    <tr v-for="producto in medStore.lista" :key="producto.id">
                    <td>{{ producto.nombre }}</td>
                    <td>{{ producto.categoria }}</td>
                    <td>{{ producto.stock }} uds.</td>
                    </tr>
                </tbody>
            </table>
          </div>
        </div>


  </div>


  <div class="sucursal-panel">
  <h2>Inventario de Sede #{{ idSedeActual }}</h2>
  
  <table class="modern-table">
    <thead>
      <tr>
        <th>Medicamento</th>
        <th>Stock en Sede</th>
        <th>Estado</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in inventarioFiltrado" :key="item.id">
        <td>{{ item.nombre }}</td>
        <td>{{ item.stock }} u.</td>
        <td>
          <span :class="item.stock <= item.critico ? 'pill-danger' : 'pill-success'">
            {{ item.stock <= item.critico ? 'Reabastecer' : 'Disponible' }}
          </span>
        </td>
      </tr>
    </tbody>
  </table>
</div>












  <Transition name="fade">
      <div v-if="mostrarFormulario" class="modal-overlay" @click.self="mostrarFormulario = false">
        <div class="modal-card">
          <div class="modal-header">
            <h3>Nuevo Registro</h3>
            <button class="close-btn" @click="mostrarFormulario = false">&times;</button>
          </div>
                    
          <div class="modal-body">
            <div class="input-group">
              <label>Nombre del Medicamento</label>
              <input v-model="nuevoMed.nombre" type="text" placeholder="Ej: Paracetamol 500mg">
            </div>
            
            <div class="input-row">
              <div class="input-group">
                <label>Stock Inicial</label>
                <input v-model.number="nuevoMed.stock" type="number" min="0">
              </div>
              <div class="input-group">
                <label>Límite Crítico</label>
                <input v-model.number="nuevoMed.critico" type="number" min="0">
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-secondary" @click="mostrarFormulario = false">Cancelar</button>
            <button class="btn-success" @click="confirmarRegistro">Guardar en Inventario</button>
          </div>


          <div class="form-group">
              <label>Asignar a Sucursal</label>
              <select v-model="nuevoMed.sucursalId">
                <option v-for="sede in sedes" :key="sede.id" :value="sede.id">
               {{ sede.nombre }}
              </option>
              </select>
          </div>





        </div>

        









      </div>
    </Transition>
</template>



<style scoped>
/* Colores de marca */
:root {
  --primary: #4f46e5;
  --success: #10b981;
  --danger: #ef4444;
  --bg-app: #f8fafc;
}

.admin-container {
  background-color: #f8fafc;
  min-height: 100vh;
}

/* Header */
.admin-header {
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1.5rem;
}

.subtitle { color: #64748b; font-size: 0.95rem; }

/* Cards de estadísticas */
.stat-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  transition: transform 0.2s, box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.stat-warning { border-left: 4px solid #f59e0b; }

.stat-icon-wrapper {
  background: #eff6ff;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 1.5rem;
}

/* Tablas Modernas */
.modern-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 8px;
}

.modern-table th {
  padding: 12px;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.75rem;
}

.modern-table td {
  background: white;
  padding: 16px;
  border-top: 1px solid #f1f5f9;
  border-bottom: 1px solid #f1f5f9;
}

.modern-table tr td:first-child { border-left: 1px solid #f1f5f9; border-radius: 8px 0 0 8px; }
.modern-table tr td:last-child { border-right: 1px solid #f1f5f9; border-radius: 0 8px 8px 0; }

/* Status Pills */
.status-pill {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}
.pill-success { background: #dcfce7; color: #166534; }
.pill-danger { background: #fee2e2; color: #991b1b; }

/* Indicador Online */
.dot.pulse {
  height: 10px;
  width: 10px;
  background-color: #10b981;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 0 rgba(16, 185, 129, 0.4);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}
/* Añade esto a tu <style scoped> */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7); /* Fondo oscuro */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Asegura que esté por encima de todo */
}

.modal-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 15px 30px rgba(0,0,0,0.3);
}


/* =========================================
   ESTILOS DE LA VENTANA EMERGENTE (MODAL)
   ========================================= */

/* 1. Fondo oscuro que cubre la pantalla */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6); /* Fondo semitransparente oscuro */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Asegura que esté por encima de todo */
  backdrop-filter: blur(4px); /* Efecto de desenfoque moderno */
}

/* 2. Tarjeta del Formulario (Verde claro) */
.modal-card {
  background-color: #f0fff4; /* Verde muy claro y suave */
  border: 1px solid #c3e6cb; /* Borde verde sutil */
  padding: 2.5rem; /* Más espacio interno */
  border-radius: 15px; /* Bordes más redondeados */
  width: 90%;
  max-width: 500px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.2); /* Sombra suave para flotar */
}

/* 3. Título (Grande y Llamativo) */
.modal-header h3 {
  font-size: 2rem; /* Letras más grandes */
  color: #155724; /* Verde oscuro para contraste */
  font-weight: 800; /* Letras más gruesas y llamativas */
  margin-top: 0;
  margin-bottom: 2rem;
  text-align: center;
}

/* 4. Estilos de los Campos (Inputs) */
.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  font-weight: 700;
  font-size: 1.1rem; /* Etiquetas un poco más grandes */
  color: #155724; /* Verde oscuro */
  margin-bottom: 0.6rem;
}

.form-group input {
  width: 100%;
  padding: 0.9rem 1.2rem; /* Más grandes y cómodos */
  border: 2px solid #c3e6cb; /* Borde verde claro */
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s;
}

.form-group input:focus {
  border-color: #28a745; /* Verde más intenso al seleccionar */
  background-color: white;
  outline: none;
  box-shadow: 0 0 0 4px rgba(40, 167, 69, 0.15); /* Efecto de luz suave */
}

/* Row para Stock y Límite */
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

/* 5. Estilos de los Botones (Plomo Claro) */
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2.5rem;
}

/* Botón base */
.modal-footer button {
  padding: 0.8rem 1.8rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

/* Botones color Plomo Claro (ambos iguales como pediste) */
.btn-cancelar,
.btn-guardar {
  background-color: #e2e8f0; /* Plomo claro (Slate 200) */
  color: #475569; /* Color de texto gris oscuro */
  border: 1px solid #cbd5e1; /* Borde sutil */
}

.modal-footer button:hover {
  background-color: #cbd5e1; /* Plomo un poco más oscuro al pasar el mouse */
  transform: translateY(-2px); /* Efecto de flotar un poco */
}

/* Botón de cerrar (X) */
.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #155724;
  cursor: pointer;
  position: absolute;
  top: 1rem;
  right: 1rem;
}

/* Animación de entrada (Fade) */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.grid-sedes {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* Crea una cuadrícula de 2x2 */
  gap: 20px;
  margin-top: 20px;
}

.sede-item-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  height: 250px;
}

.sede-img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Asegura que la imagen llene el espacio sin deformarse */
}

.sede-info-overlay {
  position: absolute;
  bottom: 0;
  background: linear-gradient(transparent, rgba(0,0,0,0.8));
  color: white;
  width: 100%;
  padding: 15px;
}

/* Mejora para las tarjetas de estadísticas */
.clickable-card {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.clickable-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 15px rgba(0,0,0,0.1);
  border-color: var(--primary);
}

/* Diseño de la Galería de Sedes */
.grid-sedes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 1.5rem;
}

.sede-card-visual {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  border: 1px solid #f1f5f9;
}

.sede-image-container {
  position: relative;
  height: 180px;
  width: 100%;
}

.sede-img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Mantiene la proporción de la imagen */
  transition: transform 0.5s;
}

.sede-card-visual:hover .sede-img {
  transform: scale(1.1);
}

.sede-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.9);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--primary-dark);
}

.sede-content {
  padding: 1.2rem;
  text-align: center;
}

.sede-content h4 {
  margin: 0 0 0.5rem 0;
  color: #1e293b;
}

.sede-content p {
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 1rem;
}

/* Animación de entrada */
.fade-in {
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}


</style>