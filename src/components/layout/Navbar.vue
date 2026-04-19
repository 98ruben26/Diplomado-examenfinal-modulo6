<script setup>
import { ref } from 'vue';
import AuthModal from './AuthModal.vue';
import { useAuthStore } from '@/stores/auth.js';
import { useUiStore } from '@/stores/ui.js';
import { useRouter } from 'vue-router'; // Importa el router
// ... otros imports



const menuActivo = ref(false);
const router = useRouter(); // Inicializa el router
const authStore = useAuthStore();
const uiStore = useUiStore();

const toggleMenu = () => {
  menuActivo.value = !menuActivo.value;
};

// area de administrador 

const manejarAccionAdmin = () => {
  if (!authStore.isAuthenticated) {
    // Opción A: Abrir el modal que ya tienes configurado
    uiStore.abrirAuthModal();
    
    // Opción B: Redirigir a una ruta específica de login (si existe en tu index.js)
    // router.push('/login'); 
  } else {
    // Si ya está autenticado, lo llevas directamente al panel de administración
    router.push('/admin'); 
    // Entonces en tu componente usas:
    //router.push({ name: 'admin-panel' });
  }
};

const manejarLogout = () => {
  authStore.logout(); // Llama a la acción en auth.js
  router.push('/');   // Redirige al dashboard o inicio
};




</script>

<template>
  <nav class="navbar">
    <div class="navbar-container">
      <div class="navbar-brand">
        <img src="@/assets/logo.svg" alt="FarmaGestión Logo" class="logo-img" />
        <span class="brand-name">FarmaGestión</span>
      </div>

      <button class="menu-toggle" @click="toggleMenu" aria-label="Abrir menú">
        <span :class="['hamburger', { 'is-active': menuActivo }]"></span>
      </button>

      <div :class="['navbar-menu', { 'is-open': menuActivo }]">
        <router-link to="/" class="nav-item" @click="menuActivo = false">
          Dashboard
        </router-link>
        

        <router-link :to="{ name: 'inventario-sucursal', params: { id: 1 } }" class="nav-item">
          Inventario
        </router-link>



        <router-link to="/sucursales" class="nav-item" @click="menuActivo = false">
          Sucursales
        </router-link>
                    



        <button class="nav-item Admin-btn" @click="manejarAccionAdmin">     
            Administrador
        </button>

        <button 
            v-if="authStore.isAuthenticated" 
             class="nav-item logout-btn" 
             @click="manejarLogout"
            >
                 Cerrar Sesión
        </button>
        
        <div class="user-profile">
          <div class="user-avatar">AD</div>                  
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: var(--bg-card);
  height: 70px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: var(--shadow);
}

.navbar-container {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-img {
  height: 35px;
  width: auto;
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--secondary);
  letter-spacing: -0.5px;
}

.navbar-menu {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-item {
  color: var(--text-light);
  font-weight: 500;
  font-size: 0.95rem;
  padding: 0.5rem 0;
  border-bottom: 2px solid transparent;
}

.nav-item:hover, .router-link-active {
  color: var(--primary);
  border-bottom-color: var(--primary);
}

/* Perfil de Usuario */
.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: 1rem;
  padding-left: 1.5rem;
  border-left: 1px solid var(--border-color);
}

.user-avatar {
  width: 32px;
  height: 32px;
  background-color: var(--primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
}

.user-name {
  font-size: 0.9rem;
  color: var(--secondary);
  font-weight: 500;
}

/* Responsive - Menú Móvil */
@media (max-width: 768px) {
  .menu-toggle {
    display: block;
    background: none;
    border: none;
    cursor: pointer;
    padding: 10px;
  }

  .Adminnn {
    display: block;
    background: none;
    border: none;
    cursor: pointer;
    padding: 10px;
  }

.Admin-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit; /* Para que use la fuente del proyecto */
  padding: 0.5rem 0;
  display: flex;
  align-items: center;
}

.logout-btn {
  background: #ff4d4f;
  color: white !important;
  border-radius: var(--radius);
  padding: 0.5rem 1rem;
  margin-left: 10px;
  border: none;
  cursor: pointer;
}

.logout-btn:hover {
  background: #d9363e;
}

.Admin-btn:hover {
  color: var(--primary);
}

  .hamburger {
    display: block;
    width: 24px;
    height: 2px;
    background: var(--secondary);
    position: relative;
    transition: var(--transition);
  }

  .hamburger::before, .hamburger::after {
    content: '';
    position: absolute;
    width: 24px;
    height: 2px;
    background: var(--secondary);
    left: 0;
    transition: var(--transition);
  }

  .hamburger::before { top: -6px; }
  .hamburger::after { bottom: -6px; }

  .hamburger.is-active { background: transparent; }
  .hamburger.is-active::before { transform: rotate(45deg); top: 0; }
  .hamburger.is-active::after { transform: rotate(-45deg); bottom: 0; }

  .navbar-menu {
    position: absolute;
    top: 70px;
    left: 0;
    width: 100%;
    background: white;
    flex-direction: column;
    padding: 2rem;
    gap: 1.5rem;
    box-shadow: 0 10px 15px rgba(0,0,0,0.1);
    display: none;
  }

  .navbar-menu.is-open {
    display: flex;
  }

  .user-profile {
    border-left: none;
    border-top: 1px solid var(--border-color);
    padding: 1.5rem 0 0 0;
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 769px) {
  .menu-toggle {
    display: none;
  }
}
</style>