import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth'; // Importa el store de autenticación
//import { useAuthStore } from '@/stores/auth'
// Definición de las rutas
const routes = [
  {
    path: '/',
    name: 'dashboard',
    // Carga perezosa para optimizar el rendimiento
    component: () => import('@/modules/sucursales/views/ListaSucursalView.vue'),
    meta: { title: 'Panel de Sucursales' }
  },
  {
    path: '/sucursales',
    name: 'sucursales',
    component: () => import('@/modules/sucursales/views/ListaSucursalView.vue'),
    meta: { title: 'Gestión de Sedes' }
  },
  {
    /* Ruta dinámica: El ":id" permite que esta misma vista 
      sirva para cualquier sucursal (Sucursal 1, 2, 3, etc.)
    */
    path: '/inventario/:id',
    name: 'inventario-sucursal',
    component: () => import('@/modules/inventario/views/InventarioSucursalView.vue'),
    props: true, // Permite recibir el ID como una prop en el componente
    meta: { title: 'Inventario de Sede' }
  },
  {
    // Ruta para manejar errores 404 (Página no encontrada)
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/components/layout/NotFound.vue'), // Deberías crear este componente simple
  },

  // En tu router/index.js
{
  path: '/admin',
  name: 'admin',
  component: () => import('@/modules/admin/views/AdminView.vue'),
  // Opcional: solo permitir si está logueado
  beforeEnter: (to, from, next) => {
    const authStore = useAuthStore();
    console.log("¿Está autenticado?:", authStore.isAuthenticated); // Revisa esto en la consola (F12)
    if (authStore.isAuthenticated) {
      next();
    } else {
      next({ name: 'dashboard' }); // Te manda al inicio si no detecta el login
    }
  }
}
 






];

const router = createRouter({
  // Usamos el historial web nativo de HTML5
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Comportamiento del scroll al navegar (siempre arriba)
  scrollBehavior() {
    return { top: 0 };
  }
});

// Guardia de navegación para cambiar el título de la pestaña del navegador
router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title || 'FarmaGestión'} - Sistema Farmacéutico`;
  next();
});

export default router;


