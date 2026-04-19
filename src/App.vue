
<script setup>
import { computed } from 'vue';
import Navbar from '@/components/layout/Navbar.vue';
import Sidebar from '@/components/layout/Sidebar.vue';
import { useUiStore } from '@/stores/ui';
import AuthModal from '@/components/layout/AuthModal.vue';

const uiStore = useUiStore();

// Determinamos si el sidebar debe estar visible o contraído
const sidebarVisible = computed(() => uiStore.isSidebarOpen);

</script>




<template>
  <AuthModal v-if="uiStore.isAuthModalOpen" />
  <div class="app-layout">
    <Navbar />

    <div class="main-container">
      <transition name="slide">
        <Sidebar v-if="sidebarVisible" class="app-sidebar" />
      </transition>

      <main :class="['app-content', { 'full-width': !sidebarVisible }]">
        <div class="content-wrapper">
          <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </div>
      </main>
    </div>

    <div class="notifications-container">
      <div 
        v-for="note in uiStore.notificaciones" 
        :key="note.id" 
        :class="['toast', note.tipo]"
      >
        {{ note.mensaje }}
      </div>
    </div>
  </div>
</template>

<style>
/* Estilos Globales de Layout */
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--bg-app);
}

.main-container {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.app-sidebar {
  flex-shrink: 0;
  z-index: 900;
}

.app-content {
  flex: 1;
  overflow-y: auto;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
}

/* Animaciones de Transición */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.slide-enter-active, .slide-leave-active {
  transition: transform 0.3s ease, margin-left 0.3s ease;
}
.slide-enter-from, .slide-leave-to {
  transform: translateX(-100%);
  margin-left: -260px;
}

/* Estilos para Notificaciones (Toasts) */
.notifications-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 2000;
}

.toast {
  padding: 12px 24px;
  border-radius: var(--radius);
  color: white;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  animation: slideIn 0.3s ease-out;
}

.toast.info { background-color: var(--secondary); }
.toast.success { background-color: var(--success); }
.toast.warning { background-color: var(--warning); color: #333; }

@keyframes slideIn {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

/* Scrollbar personalizada para el contenido principal */
.app-content::-webkit-scrollbar {
  width: 6px;
}
.app-content::-webkit-scrollbar-thumb {
  background-color: #cbd5e0;
  border-radius: 10px;
}
</style>
