<script setup>
/**
 * Componente de Input Reutilizable
 * Soporta v-model automáticamente en Vue 3
 */
const props = defineProps({
  modelValue: [String, Number],
  label: String,
  type: {
    type: String,
    default: 'text'
  },
  placeholder: String,
  error: String,
  disabled: {
    type: Boolean,
    default: false
  },
  required: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:modelValue']);

const updateValue = (event) => {
  emit('update:modelValue', event.target.value);
};
</script>

<template>
  <div class="app-input-group">
    <label v-if="label" class="input-label">
      {{ label }}
      <span v-if="required" class="required-asterisk">*</span>
    </label>

    <div class="input-wrapper">
      <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="['app-input', { 'input-error': error }]"
        @input="updateValue"
      />
    </div>

    <p v-if="error" class="error-message">{{ error }}</p>
  </div>
</template>

<style scoped>
.app-input-group {
  margin-bottom: 1.2rem;
  display: flex;
  flex-direction: column;
}

.input-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--secondary);
  margin-bottom: 0.5rem;
  display: block;
}

.required-asterisk {
  color: var(--danger);
  margin-left: 2px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.app-input {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  background-color: white;
  transition: var(--transition);
  outline: none;
}

.app-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.app-input:disabled {
  background-color: #f5f5f5;
  cursor: not-allowed;
  color: var(--text-light);
}

/* Estado de Error */
.input-error {
  border-color: var(--danger);
}

.input-error:focus {
  border-color: var(--danger);
  box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
}

.error-message {
  color: var(--danger);
  font-size: 0.8rem;
  margin-top: 0.4rem;
  font-weight: 500;
}
</style>