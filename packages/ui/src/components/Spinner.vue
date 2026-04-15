<template>
  <div :class="['spinner', `spinner-${size}`]">
    <svg viewBox="0 0 24 24" fill="none">
      <circle class="spinner-track" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
      <circle class="spinner-head" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
  </div>
</template>

<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg';
}

withDefaults(defineProps<Props>(), {
  size: 'md',
});
</script>

<style scoped>
.spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  animation: spin 1s linear infinite;
}

.spinner svg {
  width: 100%;
  height: 100%;
}

.spinner-sm {
  width: 1rem;
  height: 1rem;
}

.spinner-md {
  width: 1.5rem;
  height: 1.5rem;
}

.spinner-lg {
  width: 2rem;
  height: 2rem;
}

.spinner-track {
  opacity: 0.2;
}

.spinner-head {
  stroke-dasharray: 42;
  stroke-dashoffset: 28;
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