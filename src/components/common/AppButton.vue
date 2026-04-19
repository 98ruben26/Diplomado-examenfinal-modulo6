<script setup>
/**
 * Componente de Botón Reutilizable
 * Propiedades:
 * - type: 'button' | 'submit' | 'reset'
 * - variant: 'primary' | 'secondary' | 'danger' | 'outline'
 * - disabled: booleano para deshabilitar
 * - loading: booleano para mostrar estado de carga
 */
const props = defineProps({
  type: {
    type: String,
    default: 'button'
  },
  variant: {
    type: String,
    default: 'primary'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
});

// Emisión de eventos
const emit = defineEmits(['click']);

const handleClick = (event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="['app-btn', `btn-${variant}`, { 'is-loading': loading }]"
    @click="handleClick"
  >
    <span v-if="!loading" class="btn-content">
      <slot />
    </span>
    
    <span v-else class="loader"></span>
  </button>
</template>

<style scoped>
.app-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: var(--radius); /* Usando variable de main.css */
  border: 1px solid transparent;
  cursor: pointer;
  transition: var(--transition);
  min-width: 100px;
  position: relative;
}

/* Variantes */
.btn-primary {
  background-color: var(--primary);
  color: white;
}
.btn-primary:hover:not(:disabled) {
  background-color: var(--primary-dark);
}

.btn-secondary {
  background-color: var(--secondary);
  color: white;
}
.btn-secondary:hover:not(:disabled) {
  opacity: 0.9;
}

.btn-danger {
  background-color: var(--danger);
  color: white;
}
.btn-danger:hover:not(:disabled) {
  filter: brightness(1.1);
}

.btn-outline {
  background-color: transparent;
  border-color: var(--primary);
  color: var(--primary);
}
.btn-outline:hover:not(:disabled) {
  background-color: var(--primary);
  color: white;
}

/* Estados */
.app-btn:disabled {
  background-color: #ccc;
  border-color: #bbb;
  color: #888;
  cursor: not-allowed;
}

/* Animación de carga (Spinner) */
.loader {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Efecto activo al presionar */
.app-btn:active:not(:disabled) {
  transform: translateY(1px);
}
</style>