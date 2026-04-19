import { defineStore } from 'pinia';

export const useUiStore = defineStore('ui', {
  state: () => ({
    isSidebarOpen: true,
    isDarkMode: localStorage.getItem('theme') === 'dark',
    notificaciones: [], // Para alertas globales de stock bajo
        // Añadir al state de ui.js
    isAuthModalOpen: false, 
  }),

  actions: {
    toggleSidebar() {
      this.isSidebarOpen = !this.isSidebarOpen;
    },

    toggleTheme() {
      this.isDarkMode = !this.isDarkMode;
      localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
    },

        // Añadir a las acciones de ui.js
    abrirAuthModal() {
        this.isAuthModalOpen = true;
    },
    cerrarAuthModal() {
        this.isAuthModalOpen = false;
    },

    // Sistema de notificaciones rápidas para la app
    addNotification(mensaje, tipo = 'info') {
      const id = Date.now();
      this.notificaciones.push({ id, mensaje, tipo });
      
      // Auto-eliminar después de 4 segundos
      setTimeout(() => {
        this.notificaciones = this.notificaciones.filter(n => n.id !== id);
      }, 4000);
    }

  }
});