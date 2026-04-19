<script setup>
import AppButton from '@/components/common/AppButton.vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const irAlInicio = () => {
  router.push({ name: 'dashboard' });
};
</script>

<template>
  <div class="not-found-container">
    <div class="content-card">
      <div class="icon-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="error-svg">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>

      <h1 class="error-code">404</h1>
      <h2 class="error-title">Página no encontrada</h2>
      <p class="error-text">
        Lo sentimos, la sección que buscas no existe o ha sido movida. 
        Verifica que la URL de la sucursal sea correcta.
      </p>

      <div class="actions">
        <AppButton variant="primary" @click="irAlInicio">
          Volver al Panel Principal
        </AppButton>
        <button class="btn-back" @click="$router.back()">
          ← Regresar
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found-container {
  height: calc(100vh - 70px); /* Ajuste según altura del Navbar */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: var(--bg-app);
}

.content-card {
  text-align: center;
  max-width: 500px;
  background: white;
  padding: 3rem 2rem;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  border-top: 5px solid var(--danger); /* Acento de error */
}

.icon-wrapper {
  color: var(--danger);
  margin-bottom: 1.5rem;
}

.error-svg {
  width: 80px;
  height: 80px;
}

.error-code {
  font-size: 4rem;
  font-weight: 800;
  color: var(--secondary);
  line-height: 1;
  margin-bottom: 0.5rem;
}

.error-title {
  font-size: 1.5rem;
  color: var(--text-main);
  margin-bottom: 1rem;
}

.error-text {
  color: var(--text-light);
  margin-bottom: 2rem;
  line-height: 1.6;
}

.actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.btn-back {
  background: none;
  border: none;
  color: var(--primary);
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  transition: var(--transition);
}

.btn-back:hover {
  color: var(--primary-dark);
}

/* Animación suave al entrar */
.content-card {
  animation: slideUp 0.5s ease-out;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>