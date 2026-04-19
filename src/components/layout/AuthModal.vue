<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.js';
import { useUiStore } from '@/stores/ui.js';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';

const router = useRouter();
const authStore = useAuthStore();
const uiStore = useUiStore();
const esLogin = ref(true);
const formulario = ref({
  email: '',
  password: '',
  nombre: ''
});

const cerrar = () => {
  uiStore.cerrarAuthModal();
};

const manejarEnvio = async () => {
  try {
    if (esLogin.value) {
      //await authStore.login(formulario.value);
      await authStore.login();
      //uiStore.addNotification("Sesión iniciada como Administrador", "success");
      
      // REDIRECCIÓN AQUÍ:
      await router.push('/admin'); 
     // router.push('/admin');
    } else {
      uiStore.addNotification("Registro completado", "success");
    }
    //cerrar(); // Cierra el modal después de redirigir
    uiStore.isAuthModalOpen = false;
  } catch (error) {
    uiStore.addNotification("Error en las credenciales", "danger");
  }
};



</script>

<template>
  <div class="modal-overlay" @click.self="cerrar">
    <div class="modal-content card">
      <button class="close-btn" @click="cerrar">×</button>
      
      <div class="auth-header">
        <h2>{{ esLogin ? 'Iniciar Sesión' : 'Crear Cuenta' }}</h2>
        <p>{{ esLogin ? 'Accede al panel de administración' : 'Registra una nueva sede' }}</p>
      </div>

      <form @submit.prevent="manejarEnvio" class="auth-form">
        <AppInput 
          v-if="!esLogin" 
          v-model="formulario.nombre" 
          label="Nombre Completo" 
          placeholder="Ej. Juan Pérez" 
        />
        
        <AppInput 
          v-model="formulario.email" 
          label="Correo Electrónico" 
          type="email" 
          placeholder="admin@farmacia.com" 
        />
        
        <AppInput 
          v-model="formulario.password" 
          label="Contraseña" 
          type="password" 
          placeholder="••••••••" 
        />

        <AppButton type="submit" class="w-full">
          {{ esLogin ? 'Entrar al Sistema' : 'Registrarse' }}
        </AppButton>
      </form>

      <div class="auth-footer">
        <button @click="esLogin = !esLogin">
          {{ esLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  backdrop-filter: blur(4px);
}

.modal-content {
  width: 100%;
  max-width: 400px;
  position: relative;
  padding: 2.5rem;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  font-size: 1.5rem;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-light);
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.auth-footer {
  margin-top: 1.5rem;
  text-align: center;
}

.auth-footer button {
  background: none;
  border: none;
  color: var(--primary);
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
}

.w-full { width: 100%; margin-top: 1rem; }
</style>