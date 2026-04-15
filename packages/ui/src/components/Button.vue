<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'v-btn',
      `v-btn-${variant}`,
      `v-btn-${size}`,
      { 'v-btn-loading': loading, 'v-btn-block': block }
    ]"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="v-btn-spinner">
      <svg class="animate-spin" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </span>
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  block?: boolean;
}

withDefaults(defineProps<Props>(), {
  type: 'button',
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  block: false,
});

defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<style scoped>
/* Base button styles */
.v-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;
  font-family: inherit;
  border-radius: 0.5rem;
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  border: 2px solid transparent;
  text-decoration: none;
  line-height: 1.5;
  white-space: nowrap;
}

.v-btn:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

.v-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

/* Sizes */
.v-btn-sm {
  padding: 0.375rem 0.875rem;
  font-size: var(--text-sm);
  height: 2.5rem;
}

.v-btn-md {
  padding: 0.5rem 1.25rem;
  font-size: var(--text-base);
  height: 3rem;
}

.v-btn-lg {
  padding: 0.75rem 1.75rem;
  font-size: var(--text-lg);
  height: 3.5rem;
}

.v-btn-block {
  width: 100%;
}

/* Primary variant */
.v-btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
  border-color: var(--color-primary);
}

.v-btn-primary:hover:not(:disabled) {
  background-color: var(--color-primary-hover);
  border-color: var(--color-primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(26, 54, 93, 0.3);
}

.v-btn-primary:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: none;
}

/* Secondary variant */
.v-btn-secondary {
  background-color: var(--color-gray-200);
  color: var(--color-gray-800);
  border-color: var(--color-gray-200);
}

.v-btn-secondary:hover:not(:disabled) {
  background-color: var(--color-gray-300);
  border-color: var(--color-gray-300);
  transform: translateY(-1px);
}

.v-btn-secondary:active:not(:disabled) {
  transform: translateY(0);
}

/* Outline variant */
.v-btn-outline {
  background-color: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.v-btn-outline:hover:not(:disabled) {
  background-color: var(--color-primary);
  color: var(--color-white);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(26, 54, 93, 0.2);
}

.v-btn-outline:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: none;
}

/* Ghost variant */
.v-btn-ghost {
  background-color: transparent;
  color: var(--color-primary);
  border-color: transparent;
}

.v-btn-ghost:hover:not(:disabled) {
  background-color: var(--color-gray-100);
  transform: translateY(-1px);
}

.v-btn-ghost:active:not(:disabled) {
  transform: translateY(0);
}

/* Danger variant */
.v-btn-danger {
  background-color: var(--color-error);
  color: var(--color-white);
  border-color: var(--color-error);
}

.v-btn-danger:hover:not(:disabled) {
  background-color: #c53030;
  border-color: #c53030;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(229, 62, 62, 0.3);
}

.v-btn-danger:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: none;
}

/* Success variant */
.v-btn-success {
  background-color: var(--color-success);
  color: var(--color-white);
  border-color: var(--color-success);
}

.v-btn-success:hover:not(:disabled) {
  background-color: #2f855a;
  border-color: #2f855a;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(56, 161, 105, 0.3);
}

.v-btn-success:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: none;
}

/* Warning variant */
.v-btn-warning {
  background-color: var(--color-warning);
  color: var(--color-white);
  border-color: var(--color-warning);
}

.v-btn-warning:hover:not(:disabled) {
  background-color: #c05621;
  border-color: #c05621;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(221, 107, 32, 0.3);
}

.v-btn-warning:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: none;
}

/* Loading state */
.v-btn-loading {
  position: relative;
  color: transparent;
}

.v-btn-spinner {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
}

.v-btn-spinner svg {
  width: 1.25em;
  height: 1.25em;
}

.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>