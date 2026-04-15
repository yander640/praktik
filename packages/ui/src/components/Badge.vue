<template>
  <span :class="['badge', `badge-${variant}`, `badge-${size}`]">
    <slot />
  </span>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
});
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  font-weight: 500;
  border-radius: var(--radius-full);
}

.badge-sm {
  padding: 0.125rem 0.5rem;
  font-size: var(--text-xs);
}

.badge-md {
  padding: 0.25rem 0.75rem;
  font-size: var(--text-sm);
}

.badge-lg {
  padding: 0.375rem 1rem;
  font-size: var(--text-base);
}

.badge-primary {
  background-color: rgba(26, 54, 93, 0.1);
  color: var(--color-primary);
}

.badge-secondary {
  background-color: rgba(113, 128, 150, 0.1);
  color: var(--color-secondary);
}

.badge-success {
  background-color: rgba(56, 161, 105, 0.1);
  color: var(--color-success);
}

.badge-warning {
  background-color: rgba(221, 107, 32, 0.1);
  color: var(--color-warning);
}

.badge-danger {
  background-color: rgba(229, 62, 62, 0.1);
  color: var(--color-error);
}

.badge-info {
  background-color: rgba(49, 130, 206, 0.1);
  color: var(--color-info);
}
</style>