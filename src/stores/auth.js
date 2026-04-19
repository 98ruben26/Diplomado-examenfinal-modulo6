import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null, // Datos del usuario logueado
    token: localStorage.getItem('token') || null,
    rol: null,  // 'admin', 'farmaceutico', 'operador'
    isAuthenticated: false,
    // ... otros estados
    
    usuariosSistema: [
    { id: 1, nombre: 'Admin Farma', rol: 'admin', online: true },
    { id: 2, nombre: 'Juan Pérez', rol: 'farmaceutico', online: true },
    { id: 3, nombre: 'Maria López', rol: 'operador', online: false },
  ], 
  }),
    // GETTERS: Para obtener datos procesados o derivados del estado
 
    getters: {
        usuariosActivos(state) {
            return state.usuariosSistema.filter(u => u.online);
        },
        conteoActivos(state) {
            return this.usuariosActivos.length;
        }
    },
   
    

    // ACCIONES: Funciones que modifican el estado (pueden ser asíncronas)
  actions: {
    // Simulación de inicio de sesión
    async login(credentials) {
      try {
        // Aquí iría la llamada a la API
        // const { data } = await axios.post('/login', credentials);
        
        const mockUser = { id: 1, nombre: 'Admin Farma', rol: 'admin' };
        this.user = mockUser;
        this.rol = mockUser.rol;
        this.token = 'jwt_token_simulado_123';
        this.isAuthenticated = true;
        
        localStorage.setItem('token', this.token);
      } catch (error) {
        console.error("Error de login", error);
        throw error;
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      this.rol = null;
      this.isAuthenticated = false;
      localStorage.removeItem('token');
    }
  }

});